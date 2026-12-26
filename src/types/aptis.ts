import type { AudioLine, LessonBlock } from './toeic';

/** Các bài thi: `core` là Ngữ pháp và từ vựng, bốn bài còn lại là bốn kỹ năng. */
export type AptisSkill = 'core' | 'reading' | 'listening' | 'writing' | 'speaking';
export type AptisObjectiveSkill = Extract<AptisSkill, 'core' | 'reading' | 'listening'>;

/** Kết quả gọn của một lần luyện, lưu kèm trong TestAttempt để đồng bộ giữa các máy. */
export interface AptisRecord {
  skill: AptisSkill;
  setId: string;
  /** Điểm từng phần, khóa là `p1`, `p2`… Phần Nói 3 và 4 chấm chung nên chỉ có `p3`. */
  parts: Record<string, { got: number; max: number }>;
  /** Viết và Nói: có phải AI chấm theo thang chính thức không. */
  ai?: boolean;
}

/* ---------- Ngữ pháp, Đọc, Nghe ---------- */

/** Một câu có đáp án cố định. Phương án đã được xáo sẵn, luôn giống nhau ở mọi lần mở. */
export interface ObjectiveItem {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  whyVi: string;
}

export interface ObjectivePage {
  id: string;
  part: number;
  kind: 'choice' | 'match' | 'people' | 'headings' | 'gaps' | 'listen-choice' | 'listen-match' | 'listen-table';
  titleVi: string;
  instructionVi: string;
  items: ObjectiveItem[];
  /** Đọc phần 1: ý kiến của bốn người. */
  people?: { name: string; text: string }[];
  /** Đọc phần 2: các đoạn cần chọn tiêu đề, đoạn thứ i ứng với câu thứ i. */
  paragraphs?: string[];
  /** Đọc phần 3, 4: bài có chỗ trống, đánh dấu bằng [[1]], [[2]]… */
  passages?: { title: string; text: string }[];
  /** Nghe: lời thoại, số lần được nghe và bối cảnh. */
  audio?: { lines: AudioLine[]; plays: 1 | 2; contextVi: string };
}

export interface ObjectiveSet {
  id: string;
  title: string;
  core: ObjectivePage[];
  reading: ObjectivePage[];
  listening: ObjectivePage[];
}

/* ---------- Viết ---------- */

export type WritingPart = 1 | 2 | 3;

export interface WritingPrompt {
  id: string;
  part: WritingPart;
  title: string;
  /** Tình huống bằng tiếng Anh, đúng như đề thật. */
  situation: string;
  /** Phần 1: ba tin nhắn cần trả lời. */
  chats?: { name: string; text: string }[];
  /** Phần 2: email nhận được, và ghi chú cho từng ý cần trả lời. */
  email?: { from: string; subject: string; body: string[] };
  notes?: { about: string; note: string }[];
  /** Phần 3: ghi chú để viết bài. */
  outline?: { heading: string; points: string[] }[];
  /** Phần 1 có ba bài mẫu, phần 2 và 3 có một. */
  models: string[];
  /** Điều đáng học ở bài mẫu. */
  modelNotesVi: string[];
}

/* ---------- Nói ---------- */

export type SpeakingPart = 1 | 2 | 3;

export interface SpeakingPrompt {
  id: string;
  part: SpeakingPart;
  title: string;
  /** Phần 1: hai ảnh cần so sánh. */
  photos?: [string, string];
  questions: string[];
  /** Phần 3: các ý ủng hộ và phản đối, chọn hai ý mỗi bên. */
  topic?: string;
  forPoints?: string[];
  againstPoints?: string[];
  /** Phần 4: câu hỏi thêm sau bài trình bày. */
  followUp?: string;
  models: string[];
  modelNotesVi: string[];
}

export interface AptisCorrection {
  original: string;
  better: string;
  whyVi: string;
}

export interface AptisFeedback {
  /** Không có khi chưa bật AI: máy chỉ kiểm tra được hình thức. */
  score?: number;
  max: number;
  summaryVi: string;
  criteria: { nameVi: string; commentVi: string }[];
  corrections: AptisCorrection[];
  improved: string;
  nextStepsVi: string[];
  /** Kiểm tra máy móc: số từ, từ nối, văn phong. */
  checks: { ok: boolean; textVi: string }[];
  /** Bản chép lời do AI nghe được. */
  transcripts?: string[];
  providerLabel: string;
  fromCloud: boolean;
}

/** Bài học cách làm cho từng phần Viết, Nói. */
export interface AptisGuide {
  id: string;
  title: string;
  /** Yêu cầu của phần thi, một dòng. */
  specVi: string;
  stepsVi: string[];
  /** Bốn điều giám khảo cần thấy ở mức C1. */
  c1Vi: string[];
  phrases: { labelVi: string; items: string[] }[];
  avoidVi: string[];
}

/** Câu tập viết hoặc nói: tự làm trước rồi mới mở câu mẫu. */
export interface AptisDrill {
  /** Việc cần làm. */
  taskVi: string;
  /** Câu, ghi chú hoặc câu hỏi cho trước. */
  given: string;
  model: string;
  /** Điều đáng học ở câu mẫu; ở bài nhại lại là âm cần chú ý. */
  whyVi: string;
}

/** Bài học ngắn cho một dạng câu: đọc khoảng 5 phút rồi luyện câu mới cùng dạng. */
export interface AptisLesson {
  id: string;
  no: number;
  skill: AptisSkill;
  partLabel: string;
  title: string;
  goalVi: string;
  blocks: LessonBlock[];
  /** Các bước làm trong phòng thi. */
  stepsVi: string[];
  /** Đọc, Nghe, Ngữ pháp: câu luyện có đáp án. */
  practice?: ObjectiveSet;
  /** Viết, Nói: câu tự làm. `repeat` là nghe rồi nhại lại nên câu mẫu hiện sẵn. */
  drills?: { kind: 'write' | 'speak' | 'repeat'; items: AptisDrill[] };
}

export type AptisAction =
  | { type: 'lessons'; lessonId?: string }
  | { type: 'tests'; skill?: AptisObjectiveSkill; setId?: string }
  | { type: 'writing'; part?: WritingPart; full?: boolean; setNo?: number }
  | { type: 'speaking'; part?: SpeakingPart; full?: boolean; setNo?: number }
  | { type: 'vocab'; category?: string }
  | { type: 'link'; url: string };

export interface AptisStudyDay {
  day: number;
  title: string;
  minutes: number;
  tipVi: string;
  tasks: { id: string; text: string; action?: AptisAction; actionLabel?: string }[];
}
