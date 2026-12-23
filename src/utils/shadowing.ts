import type { ToeicPart } from '../types/toeic';

export interface ShadowingSentence {
  id: string;
  part: ToeicPart;
  accent: 'US' | 'UK' | 'AU';
  text: string;
  meaningVi: string;
  focusNoteVi: string;
}

export interface ShadowingToken {
  word: string;
  status: 'matched' | 'missed' | 'extra';
}

export interface ShadowingResult {
  tokens: ShadowingToken[];
  accuracy: number;
  matchedCount: number;
  totalExpected: number;
  feedbackVi: string;
}

export const SHADOWING_SENTENCES: ShadowingSentence[] = [
  {
    id: 'sh-1',
    part: 1,
    accent: 'US',
    text: 'A worker is holding a clipboard while standing near stacked boxes.',
    meaningVi: 'Một công nhân đang cầm bảng kẹp giấy khi đứng gần các thùng hàng xếp chồng.',
    focusNoteVi: 'Nối âm "holding_a" và bật rõ âm /t/ ở cuối "stacked" trước "boxes".',
  },
  {
    id: 'sh-2',
    part: 1,
    accent: 'UK',
    text: 'A departure board is suspended above the train platform.',
    meaningVi: 'Một bảng giờ tàu khởi hành được treo phía trên sân ga.',
    focusNoteVi: 'Nhấn trọng âm chính ở "de-PAR-ture" và "sus-PEN-ded"; giọng Anh lược nhẹ âm /r/ cuối "departure".',
  },
  {
    id: 'sh-3',
    part: 2,
    accent: 'US',
    text: 'Should we schedule the client call for Monday morning or Tuesday afternoon?',
    meaningVi: 'Chúng ta nên xếp cuộc gọi với khách hàng vào sáng thứ Hai hay chiều thứ Ba?',
    focusNoteVi: 'Ngữ điệu lên ở vế đầu ("Monday morning ↑") và xuống giọng ở vế cuối ("Tuesday afternoon ↓").',
  },
  {
    id: 'sh-4',
    part: 2,
    accent: 'UK',
    text: 'Not at all, I have no calls until one o’clock.',
    meaningVi: 'Không phiền chút nào, tôi không có cuộc gọi nào cho đến 1 giờ.',
    focusNoteVi: 'Nối âm nhanh cụm "Not_at_all" — cực hay xuất hiện trong câu đáp lịch sự Part 2.',
  },
  {
    id: 'sh-5',
    part: 2,
    accent: 'AU',
    text: 'Our server handles data backups automatically every night.',
    meaningVi: 'Máy chủ của chúng tôi tự động xử lý sao lưu dữ liệu mỗi đêm.',
    focusNoteVi: 'Phân biệt tốc độ nói cụm "automatically every" với trọng âm rơi vào âm tiết thứ 3 (-MA-).',
  },
  {
    id: 'sh-6',
    part: 3,
    accent: 'US',
    text: 'Facilities had to close Room B because the projector bulb burned out.',
    meaningVi: 'Bộ phận cơ sở vật chất phải đóng phòng B vì bóng đèn máy chiếu bị cháy.',
    focusNoteVi: 'Chú ý cụm "burned_out" nối âm /d/ sang /aʊ/ — đây là từ khóa paraphrase cho "stopped working".',
  },
  {
    id: 'sh-7',
    part: 3,
    accent: 'UK',
    text: 'Those keyboards were backordered until yesterday so they shipped separately.',
    meaningVi: 'Số bàn phím đó tạm hết hàng đến hôm qua nên đã được giao tách riêng.',
    focusNoteVi: 'Đọc rõ "backordered" (/ˈbækˌɔːrdərd/) và "separately" (3 âm tiết: SEP-rat-ly).',
  },
  {
    id: 'sh-8',
    part: 3,
    accent: 'AU',
    text: 'Our department budget caps the room rental at three hundred dollars.',
    meaningVi: 'Ngân sách phòng ban giới hạn tiền thuê phòng ở mức 300 đô la.',
    focusNoteVi: 'Nghe và nhắc lại chính xác con số + đơn vị ("at three hundred dollars").',
  },
  {
    id: 'sh-9',
    part: 3,
    accent: 'US',
    text: 'Let us route everyone through Station One and Three for morning check-in.',
    meaningVi: 'Hãy điều hướng mọi người đi qua quầy Một và Ba để làm thủ tục buổi sáng.',
    focusNoteVi: 'Phát âm "route" (/ruːt/ hoặc /raʊt/) và nhấn mạnh số quầy One and Three.',
  },
  {
    id: 'sh-10',
    part: 4,
    accent: 'US',
    text: 'Please upload the signed tax return to your secure client folder by Friday.',
    meaningVi: 'Vui lòng tải bản khai thuế đã ký lên thư mục bảo mật trước thứ Sáu.',
    focusNoteVi: 'Bật rõ cụm phụ âm "signed tax" và mốc thời hạn "by Friday".',
  },
  {
    id: 'sh-11',
    part: 4,
    accent: 'UK',
    text: 'Any order exceeding one hundred dollars qualifies for complimentary express shipping.',
    meaningVi: 'Mọi đơn hàng vượt 100 đô la đều đủ điều kiện giao nhanh miễn phí.',
    focusNoteVi: 'Chú ý trọng âm từ dài: "ex-CEE-ding", "QUA-li-fies", "com-pli-MEN-ta-ry".',
  },
  {
    id: 'sh-12',
    part: 4,
    accent: 'AU',
    text: 'One region surged past its quarterly target by the widest percentage margin.',
    meaningVi: 'Một khu vực đã vượt chỉ tiêu quý với biên độ phần trăm lớn nhất.',
    focusNoteVi: 'Từ khóa suy luận biểu đồ: "surged past" và "widest percentage margin".',
  },
];

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^'+|'+$/g, ''))
    .filter(Boolean);
}

/**
 * Word-level LCS alignment between target sentence and user's spoken/typed text.
 */
export function alignShadowingText(expected: string, spoken: string): ShadowingResult {
  const expOriginal = expected
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);
  const expNorm = expOriginal.map((w) => tokenize(w)[0] ?? w.toLowerCase());
  const spkNorm = tokenize(spoken);

  if (spkNorm.length === 0) {
    return {
      tokens: expOriginal.map((word) => ({ word, status: 'missed' })),
      accuracy: 0,
      matchedCount: 0,
      totalExpected: expOriginal.length,
      feedbackVi: 'Chưa nhận được nội dung nói/gõ. Hãy nhấn Micro để đọc hoặc nhập lại câu bạn nghe được.',
    };
  }

  const n = expNorm.length;
  const m = spkNorm.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      if (expNorm[i] === spkNorm[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens: ShadowingToken[] = [];
  const missedWords: string[] = [];
  let i = 0;
  let j = 0;
  let matchedCount = 0;

  while (i < n && j < m) {
    if (expNorm[i] === spkNorm[j]) {
      tokens.push({ word: expOriginal[i], status: 'matched' });
      matchedCount += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ word: expOriginal[i], status: 'missed' });
      missedWords.push(expOriginal[i]);
      i += 1;
    } else {
      tokens.push({ word: spkNorm[j], status: 'extra' });
      j += 1;
    }
  }
  while (i < n) {
    tokens.push({ word: expOriginal[i], status: 'missed' });
    missedWords.push(expOriginal[i]);
    i += 1;
  }
  while (j < m) {
    tokens.push({ word: spkNorm[j], status: 'extra' });
    j += 1;
  }

  const accuracy = Math.round((matchedCount / Math.max(1, n)) * 100);
  let feedbackVi = '';
  if (accuracy >= 90) {
    feedbackVi = `Phát âm và độ bám câu rất tốt (${accuracy}%)! Hãy thử nâng tốc độ mẫu lên 1.15x để tăng phản xạ.`;
  } else if (accuracy >= 65) {
    feedbackVi = `Khá tốt (${accuracy}%). Bạn bỏ lỡ hoặc đọc nhầm: ${missedWords.slice(0, 5).join(', ')}. Nghe lại nhịp nối âm và đọc chậm 1 lượt rồi tăng tốc.`;
  } else {
    feedbackVi = `Độ khớp mới đạt ${accuracy}%. Tập trung nghe rõ các từ khóa bị sót (${missedWords.slice(0, 6).join(', ')}) ở tốc độ 0.85x trước khi đọc đuổi theo.`;
  }

  return {
    tokens,
    accuracy,
    matchedCount,
    totalExpected: n,
    feedbackVi,
  };
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: Event & { error?: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function startShadowingRecognition(callbacks: {
  accent?: 'US' | 'UK' | 'AU';
  /** Nghe liên tục cho tới khi gọi hàm dừng (dùng cho bài nói dài). */
  continuous?: boolean;
  onTranscript: (text: string, isFinal: boolean) => void;
  /** code: mã lỗi của trình duyệt ("not-allowed", "no-speech", "network"…). */
  onError: (message: string, code?: string) => void;
  onEnd: () => void;
}): (() => void) | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    callbacks.onError('Trình duyệt không hỗ trợ nhận diện giọng nói trực tiếp. Bạn có thể gõ câu nghe được vào ô bên dưới để AI chấm khớp.');
    return null;
  }

  const recognition = new Ctor();
  recognition.lang =
    callbacks.accent === 'UK' ? 'en-GB' : callbacks.accent === 'AU' ? 'en-AU' : 'en-US';
  recognition.interimResults = true;
  recognition.continuous = callbacks.continuous ?? false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    let combined = '';
    let hasFinal = false;
    for (let i = 0; i < event.results.length; i += 1) {
      const res = event.results[i];
      combined += `${res[0].transcript} `;
      if (res.isFinal) hasFinal = true;
    }
    callbacks.onTranscript(combined.trim(), hasFinal);
  };

  recognition.onerror = (event) => {
    const err = event.error ?? 'unknown';
    if (err === 'not-allowed' || err === 'service-not-allowed') {
      callbacks.onError('Quyền micro bị từ chối. Hãy cấp quyền micro hoặc nhập câu nghe được vào ô văn bản để chấm khớp.', err);
    } else if (err === 'no-speech') {
      callbacks.onError('Chưa thu được giọng nói. Hãy thử lại gần micro hơn hoặc gõ nội dung nghe được.', err);
    } else if (err !== 'aborted') {
      callbacks.onError(`Không thể nhận diện giọng nói (${err}). Hãy dùng ô nhập văn bản bên dưới.`, err);
    }
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  try {
    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors
      }
    };
  } catch {
    callbacks.onError('Không khởi động được micro. Hãy nhập câu vào ô bên dưới để chấm khớp.');
    return null;
  }
}
