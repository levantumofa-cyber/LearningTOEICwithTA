import type { AudioLine, SpeakerRole } from '../types/toeic';

interface PlayCallbacks {
  rate?: number;
  onLineChange?: (index: number) => void;
  onStateChange?: (state: 'idle' | 'playing' | 'paused') => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

class ToeicSpeechController {
  private sessionId = 0;
  private pauseTimer: number | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private currentLines: AudioLine[] = [];
  private currentIndex = 0;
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
    const voices = this.voices.length > 0 ? this.voices : this.refreshVoices();
    if (voices.length === 0) {
      return { voice: null, pitch: 1 };
    }

    const localePrefix =
      accent === 'UK' ? 'en-gb' : accent === 'AU' ? 'en-au' : 'en-us';
    const preferredPool = voices.filter((v) => v.lang.toLowerCase().startsWith(localePrefix));
    const pool = preferredPool.length > 0 ? preferredPool : voices;

    const femaleHints = ['female', 'samantha', 'victoria', 'karen', 'zira', 'hazel', 'susan', 'aria', 'jenny', 'libby', 'sonia', 'natasha'];
    const maleHints = ['male', 'david', 'mark', 'daniel', 'george', 'ryan', 'guy', 'alex', 'christopher', 'william'];

    const isFemaleSpeaker = speaker === 'Woman' || speaker === 'Woman 2';
    const isMaleSpeaker = speaker === 'Man' || speaker === 'Man 2';

    const matchByHint = (hints: string[]) =>
      pool.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)));

    let chosen: SpeechSynthesisVoice | undefined;
    if (isFemaleSpeaker) {
      chosen = matchByHint(femaleHints) ?? pool[0];
    } else if (isMaleSpeaker) {
      chosen = matchByHint(maleHints) ?? pool[Math.min(1, pool.length - 1)];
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
    this.state = 'idle';
    this.currentIndex = 0;
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    this.currentCallbacks.onStateChange?.('idle');
    this.currentCallbacks.onLineChange?.(-1);
  }

  public pause(): void {
    if (!this.isSupported() || this.state !== 'playing') return;
    this.clearTimer();
    window.speechSynthesis.pause();
    this.state = 'paused';
    this.currentCallbacks.onStateChange?.('paused');
  }

  public resume(): void {
    if (!this.isSupported() || this.state !== 'paused') return;
    window.speechSynthesis.resume();
    this.state = 'playing';
    this.currentCallbacks.onStateChange?.('playing');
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

    const utterance = new SpeechSynthesisUtterance(line.text);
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
      if (activeSession !== this.sessionId) return;
      const delayMs = line.speaker === 'Narrator' ? 360 : 420;
      this.pauseTimer = window.setTimeout(() => {
        this.speakIndex(index + 1, activeSession);
      }, delayMs);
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
    window.speechSynthesis.speak(utterance);
  }
}

export const toeicSpeech = new ToeicSpeechController();
