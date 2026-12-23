import type { AudioLine, SpeakerRole } from '../types/toeic';

interface PlayCallbacks {
  rate?: number;
  onLineChange?: (index: number) => void;
  onStateChange?: (state: 'idle' | 'playing' | 'paused') => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

const FEMALE_VOICE =
  /\b(female|woman|samantha|victoria|karen|zira|hazel|susan|aria|jenny|libby|sonia|natasha|ava|allison|nicky|kate|serena|martha|catherine|moira|tessa|fiona|michelle|emma|ana|olivia|maisie|shelley|sandy|flo)\b/i;
const MALE_VOICE =
  /\b(male|man|david|mark|daniel|george|ryan|guy|alex|christopher|william|aaron|arthur|gordon|nathan|evan|tom|fred|oliver|lee|reed|rocko|eddy|andrew|brian|eric|roger|steffan|thomas|james)\b/i;

const MAX_CHUNK_CHARS = 200;

/**
 * Chia lời thoại dài thành nhiều đoạn ngắn theo câu: Chrome có thể tự ngắt giữa chừng
 * khi đọc một đoạn quá dài (bài nói Part 4 có dòng dài hơn 700 ký tự).
 */
export function splitForSpeech(text: string): string[] {
  if (text.length <= MAX_CHUNK_CHARS) return [text];
  const sentences = text
    .replace(/([.!?]["'”’)]?)\s+(?=["'“‘(]?[A-Z0-9])/g, '$1\u0000')
    .replace(/\b(Mr|Ms|Mrs|Dr|St|No|Inc|Ltd|Co|Corp|vs|a\.m|p\.m)\.\u0000/g, '$1. ')
    .split('\u0000');
  const chunks: string[] = [];
  for (const sentence of sentences) {
    const last = chunks[chunks.length - 1];
    if (last !== undefined && last.length + sentence.length + 1 <= MAX_CHUNK_CHARS) {
      chunks[chunks.length - 1] = `${last} ${sentence}`;
    } else {
      chunks.push(sentence);
    }
  }
  return chunks;
}

class ToeicSpeechController {
  private sessionId = 0;
  private pauseTimer: number | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private currentLines: AudioLine[] = [];
  private currentIndex = 0;
  /** Phần đọc tiếp theo khi bị tạm dừng đúng lúc nghỉ giữa hai câu. */
  private pendingNext: (() => void) | null = null;
  /** Giữ tham chiếu để trình duyệt không dọn mất utterance trước khi đọc xong. */
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private currentCallbacks: PlayCallbacks = {};
  private state: 'idle' | 'playing' | 'paused' = 'idle';

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        this.refreshVoices();
      });
    }
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public refreshVoices(): SpeechSynthesisVoice[] {
    if (!this.isSupported()) return [];
    const all = window.speechSynthesis.getVoices();
    const en = all.filter((v) => v.lang.toLowerCase().startsWith('en'));
    this.voices = en.length > 0 ? en : all;
    return this.voices;
  }

  public hasVoices(): boolean {
    if (!this.isSupported()) return false;
    if (this.voices.length === 0) this.refreshVoices();
    return this.voices.length > 0;
  }

  private pickVoice(speaker: SpeakerRole, accent?: 'US' | 'UK' | 'AU'): {
    voice: SpeechSynthesisVoice | null;
    pitch: number;
  } {
    const allVoices = this.voices.length > 0 ? this.voices : this.refreshVoices();
    // Giọng "Google ..." của Chrome đọc qua mạng; khi mất mạng chỉ dùng giọng có sẵn trên máy.
    const offlineVoices = navigator.onLine ? [] : allVoices.filter((v) => v.localService);
    const voices = offlineVoices.length > 0 ? offlineVoices : allVoices;
    if (voices.length === 0) {
      return { voice: null, pitch: 1 };
    }

    const localePrefix =
      accent === 'UK' ? 'en-gb' : accent === 'AU' ? 'en-au' : 'en-us';
    const preferredPool = voices.filter((v) => v.lang.toLowerCase().startsWith(localePrefix));
    const pool = preferredPool.length > 0 ? preferredPool : voices;

    const isFemaleSpeaker = speaker === 'Woman' || speaker === 'Woman 2';
    const isMaleSpeaker = speaker === 'Man' || speaker === 'Man 2';

    // Ưu tiên đúng giới tính trong đúng giọng vùng, rồi mới tới giọng vùng khác:
    // câu hỏi "What does the man…" cần phân biệt được người nói.
    const pickGender = (wanted: RegExp, opposite: RegExp) => {
      const second = speaker.endsWith('2') ? 1 : 0;
      for (const list of [pool, voices]) {
        const matches = list.filter((v) => wanted.test(v.name));
        if (matches.length > 0) return matches[second] ?? matches[0];
      }
      return pool.find((v) => !opposite.test(v.name)) ?? pool[0];
    };

    let chosen: SpeechSynthesisVoice | undefined;
    if (isFemaleSpeaker) {
      chosen = pickGender(FEMALE_VOICE, MALE_VOICE);
    } else if (isMaleSpeaker) {
      chosen = pickGender(MALE_VOICE, FEMALE_VOICE);
    } else {
      chosen = pool[0];
    }

    const pitchMap: Record<SpeakerRole, number> = {
      Narrator: 1.0,
      Man: 0.9,
      Woman: 1.08,
      'Man 2': 0.84,
      'Woman 2': 1.16,
    };

    return {
      voice: chosen ?? null,
      pitch: pitchMap[speaker] ?? 1.0,
    };
  }

  private clearTimer() {
    if (this.pauseTimer !== null) {
      window.clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
  }

  public stop(): void {
    this.sessionId += 1;
    this.clearTimer();
    this.pendingNext = null;
    this.currentUtterance = null;
    this.state = 'idle';
    this.currentIndex = 0;
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
      // Đang tạm dừng mà dừng hẳn thì phải bỏ trạng thái "paused", nếu không lần phát sau sẽ im lặng.
      window.speechSynthesis.resume();
    }
    this.currentCallbacks.onStateChange?.('idle');
    this.currentCallbacks.onLineChange?.(-1);
  }

  public pause(): void {
    if (!this.isSupported() || this.state !== 'playing') return;
    // Đang nghỉ giữa hai câu: chỉ dừng đồng hồ, câu sau (pendingNext) sẽ đọc khi bấm tiếp tục.
    if (this.pauseTimer !== null) this.clearTimer();
    else window.speechSynthesis.pause();
    this.state = 'paused';
    this.currentCallbacks.onStateChange?.('paused');
  }

  public resume(): void {
    if (!this.isSupported() || this.state !== 'paused') return;
    this.state = 'playing';
    this.currentCallbacks.onStateChange?.('playing');
    const next = this.pendingNext;
    if (next) next();
    else window.speechSynthesis.resume();
  }

  public playLines(lines: AudioLine[], callbacks: PlayCallbacks = {}): void {
    this.stop();
    if (!this.isSupported()) {
      callbacks.onError?.('Trình duyệt hiện tại không hỗ trợ Web Speech API. Vui lòng bật Transcript để đọc nội dung.');
      return;
    }
    if (lines.length === 0) return;

    this.currentLines = lines;
    this.currentCallbacks = callbacks;
    this.currentIndex = 0;
    this.state = 'playing';
    const activeSession = this.sessionId;
    callbacks.onStateChange?.('playing');

    this.speakIndex(0, activeSession);
  }

  private speakIndex(index: number, activeSession: number): void {
    if (activeSession !== this.sessionId) return;
    if (index >= this.currentLines.length) {
      this.state = 'idle';
      this.currentCallbacks.onStateChange?.('idle');
      this.currentCallbacks.onLineChange?.(-1);
      this.currentCallbacks.onEnd?.();
      return;
    }

    const line = this.currentLines[index];
    this.currentIndex = index;
    this.currentCallbacks.onLineChange?.(index);
    this.speakChunk(line, splitForSpeech(line.text), 0, activeSession, () => {
      const delayMs = line.speaker === 'Narrator' ? 360 : 420;
      this.pendingNext = () => {
        this.pendingNext = null;
        this.pauseTimer = null;
        this.speakIndex(index + 1, activeSession);
      };
      this.pauseTimer = window.setTimeout(this.pendingNext, delayMs);
    });
  }

  private speakChunk(
    line: AudioLine,
    chunks: string[],
    chunkIndex: number,
    activeSession: number,
    onLineEnd: () => void
  ): void {
    const utterance = new SpeechSynthesisUtterance(chunks[chunkIndex]);
    this.currentUtterance = utterance;
    const { voice, pitch } = this.pickVoice(line.speaker, line.accent);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = line.accent === 'UK' ? 'en-GB' : line.accent === 'AU' ? 'en-AU' : 'en-US';
    }
    utterance.pitch = pitch;
    utterance.rate = this.currentCallbacks.rate ?? 1.0;

    utterance.onend = () => {
      if (activeSession !== this.sessionId || this.currentUtterance !== utterance) return;
      if (chunkIndex + 1 < chunks.length) {
        this.speakChunk(line, chunks, chunkIndex + 1, activeSession, onLineEnd);
      } else {
        onLineEnd();
      }
    };

    utterance.onerror = (event) => {
      if (activeSession !== this.sessionId) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      this.state = 'idle';
      this.currentCallbacks.onStateChange?.('idle');
      this.currentCallbacks.onError?.('Không thể phát giọng nói trên thiết bị này. Hãy mở Transcript để xem lời thoại.');
    };

    window.speechSynthesis.speak(utterance);
  }

  public setRate(newRate: number): void {
    this.currentCallbacks.rate = newRate;
    if (this.state === 'playing' && this.currentLines.length > 0) {
      const resumeFrom = this.currentIndex;
      const lines = this.currentLines;
      const cbs = { ...this.currentCallbacks, rate: newRate };
      this.stop();
      this.currentLines = lines;
      this.currentCallbacks = cbs;
      this.state = 'playing';
      const activeSession = this.sessionId;
      cbs.onStateChange?.('playing');
      this.speakIndex(resumeFrom, activeSession);
    }
  }

  public speakWord(text: string, accent: 'US' | 'UK' = 'US', rate = 0.95): void {
    if (!this.isSupported()) return;
    this.stop();
    const utterance = new SpeechSynthesisUtterance(text);
    const { voice } = this.pickVoice('Narrator', accent);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = accent === 'UK' ? 'en-GB' : 'en-US';
    }
    utterance.rate = rate;
    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }
}

export const toeicSpeech = new ToeicSpeechController();
