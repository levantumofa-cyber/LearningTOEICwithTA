import type { AptisRecord } from './aptis';

export type ToeicPart = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type TrapType =
  | 'Similar Sound'
  | 'Indirect Answer'
  | 'Distractor Detail'
  | 'Inference'
  | 'Paraphrase'
  | 'Word Form'
  | 'Grammar & Tense'
  | 'Connector / Preposition'
  | 'Collocation'
  | 'Sentence Insertion'
  | 'Cross-Reference'
  | 'NOT / Detail';

export type SpeakerRole = 'Narrator' | 'Man' | 'Woman' | 'Man 2' | 'Woman 2';

export interface AudioLine {
  speaker: SpeakerRole;
  accent?: 'US' | 'UK' | 'AU';
  text: string;
}

export interface GraphicTable {
  kind: 'table' | 'schedule' | 'coupon' | 'chart' | 'floorplan';
  title: string;
  subtitle?: string;
  headers?: string[];
  rows?: string[][];
  notes?: string[];
}

export interface ReadingDocument {
  id: string;
  docType:
    | 'Email'
    | 'Memo'
    | 'Notice'
    | 'Article'
    | 'Text Chain'
    | 'Invoice'
    | 'Schedule'
    | 'Webpage'
    | 'Advertisement';
  title: string;
  meta?: string[];
  paragraphs: string[];
}

export interface KeyVocabItem {
  term: string;
  meaningVi: string;
}

export type MockTestId =
  | 'mock-1'
  | 'mock-2'
  | 'mock-3'
  | 'mock-4'
  | 'mock-5'
  | 'mock-6'
  | 'mock-7'
  | 'mock-8'
  | 'mock-triple'
  | 'mock-full'
  | 'mock-full-2'
  | 'mock-200'
  | 'mock-200-b'
  | 'trend-1-full'
  | 'trend-1-listening'
  | 'trend-1-reading'
  | 'trend-2-full'
  | 'trend-2-listening'
  | 'trend-2-reading'
  | 'trend-3-full'
  | 'trend-3-listening'
  | 'trend-3-reading'
  | 'trend-4-full'
  | 'trend-4-listening'
  | 'trend-4-reading';

export type QuestionTestId =
  | 'test-1'
  | 'test-2'
  | 'test-3'
  | 'test-4'
  | 'test-5'
  | 'test-6'
  | 'test-7'
  | 'test-8'
  | 'triple-pack'
  | 'trend-1'
  | 'trend-2'
  | 'trend-3'
  | 'trend-4'
  | 'lesson-pack'
  | 'ai-generated'
  | 'imported-ets';

export interface Question {
  id: string;
  testId: QuestionTestId;
  part: ToeicPart;
  number: number;
  groupId?: string;
  sceneId?: string;
  audioLines?: AudioLine[];
  audioStartSec?: number;
  audioEndSec?: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  trapType: TrapType;
  trapNoteVi: string;
  keyVocab?: KeyVocabItem[];
}

export interface QuestionGroup {
  id: string;
  testId: QuestionTestId;
  part: 3 | 4 | 6 | 7;
  title: string;
  contextVi?: string;
  audioLines?: AudioLine[];
  audioStartSec?: number;
  audioEndSec?: number;
  graphic?: GraphicTable;
  documents?: ReadingDocument[];
  questionIds: string[];
}

export interface MockTestDefinition {
  id: MockTestId;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  durationMinutes: number;
  questionIds: string[];
}

export type RunnerMode = 'exam' | 'practice';

export interface TestAttempt {
  id: string;
  label: string;
  sourceType: 'mock' | 'part' | 'mistakes';
  sourceId: string;
  mode: RunnerMode;
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  questionIds: string[];
  answers: Record<string, number>;
  flaggedIds: string[];
  listeningCorrect: number;
  listeningTotal: number;
  readingCorrect: number;
  readingTotal: number;
  listeningScore: number;
  readingScore: number;
  totalScore: number;
  /** Thứ tự phương án mà `answers` dùng (xem utils/answerBalance). Thiếu = 1 (thứ tự cũ). */
  answerOrderVersion?: number;
  /** Chỉ có ở bài luyện Aptis; các trường điểm TOEIC ở trên khi đó bằng 0. */
  aptis?: AptisRecord;
}

export interface MistakeRecord {
  questionId: string;
  wrongCount: number;
  lastWrongAt: string;
  flagged: boolean;
  mastered: boolean;
  /** Phương án đã chọn ở lần sai gần nhất (để AI giải thích đúng lựa chọn đó). */
  lastChoice?: number;
}

export type RoadmapAction =
  | { type: 'mock'; testId: MockTestId }
  | { type: 'part'; part: ToeicPart }
  | { type: 'mistakes' }
  | { type: 'vocab'; category?: string; newCardGoal?: number }
  | { type: 'lesson'; lessonId: string };

export interface StudyDay {
  day: number;
  phase: 1 | 2 | 3 | 4 | 5 | 6;
  phaseLabel: string;
  title: string;
  focusParts: string;
  estimatedMinutes: number;
  tasks: { id: string; text: string }[];
  tipVi: string;
  action: RoadmapAction;
  actionLabel: string;
  /** Bài học ngắn nên đọc trước khi luyện trong ngày này. */
  lessonId?: string;
  /** Nhóm thẻ từ mới của ngày này và số thẻ nên học. */
  vocab?: { category: VocabCard['category']; count: number };
}

export interface LessonExample {
  en: string;
  vi: string;
}

export interface LessonBlock {
  heading: string;
  /** Đoạn văn hoặc gạch đầu dòng, viết theo cú pháp của RichText. */
  bodyVi?: string;
  /** Ô bảng dùng được **in đậm**. */
  table?: { headers: string[]; rows: string[][] };
  /** Lưu ý ngắn đặt ngay dưới bảng. */
  noteVi?: string;
  examples?: LessonExample[];
}

/** Bài học ngắn: đọc khoảng 5 phút, rồi làm vài câu cùng dạng. */
export interface Lesson {
  id: string;
  no: number;
  section: 'listening' | 'reading';
  partLabel: string;
  title: string;
  goalVi: string;
  blocks: LessonBlock[];
  /** Các bước làm trong phòng thi. */
  stepsVi: string[];
  questionIds: string[];
}

export interface VocabCard {
  id: string;
  category:
    | 'Tài chính & Kế toán'
    | 'Hợp đồng & Pháp lý'
    | 'Vận hành & Logistics'
    | 'Nhân sự & Quản trị'
    | 'Marketing & Sự kiện'
    | 'Cặp từ dễ nhầm & Collocations'
    | 'Văn phòng & Công nghệ'
    | 'Đi lại & Nhà hàng'
    | 'Nhà đất & Xây dựng'
    | 'Mua sắm & Chăm sóc khách hàng'
    | 'C1: Nêu ý kiến'
    | 'C1: Nguyên nhân, kết quả'
    | 'C1: Công việc, tổ chức'
    | 'C1: Con người, cảm xúc'
    | 'C1: Xã hội, môi trường'
    | 'Từ câu làm sai';
  term: string;
  ipa: string;
  pos: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
  toeicTipVi: string;
}

export type ThemePreference = 'system' | 'light' | 'dark';

export type AiProviderMode = 'local' | 'gemini' | 'openai-compatible';

export interface AiConfig {
  provider: AiProviderMode;
  geminiApiKey: string;
  geminiModel: 'gemini-helium' | 'gemini-4-neon' | 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite';
  customBaseUrl: string;
  customApiKey: string;
  customModel: string;
}

export interface SrsCardState {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  reps: number;
  dueAt: string;
  lastQuality: 1 | 2 | 3 | 4;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  providerLabel?: string;
  contextQuestionId?: string;
}

/** Lộ trình đang hiện trên app. Tiến độ của lộ trình kia vẫn giữ nguyên. */
export type StudyTrack = 'aptis' | 'toeic';

export interface UserSettings {
  track: StudyTrack;
  /** Ngày thi của lộ trình Aptis; `examDate` là ngày thi TOEIC. */
  aptisExamDate: string;
  targetScore: number;
  examDate: string;
  defaultSpeed: 0.85 | 1 | 1.15;
  strictAudioInExam: boolean;
  theme: ThemePreference;
  ai: AiConfig;
}

export interface ImportedExam {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
  durationMinutes: number;
  questionIds: string[];
  audioMediaId?: string;
  audioFileName?: string;
  pdfMediaId?: string;
  pdfFileName?: string;
  kind: 'answer-sheet' | 'json-full';
}

export interface SessionDraft {
  session: {
    label: string;
    sourceType: 'mock' | 'part' | 'mistakes';
    sourceId: string;
    mode: RunnerMode;
    durationMinutes: number;
    questionIds: string[];
    importedExamId?: string;
    audioMediaId?: string;
    audioFileName?: string;
    pdfMediaId?: string;
    pdfFileName?: string;
  };
  currentIndex: number;
  answers: Record<string, number>;
  flaggedIds: string[];
  eliminated: Record<string, number[]>;
  remainingSeconds: number;
  elapsedSeconds: number;
  startedAt: string;
  savedAt: string;
  answerOrderVersion?: number;
}

export interface AppState {
  settings: UserSettings;
  attempts: TestAttempt[];
  mistakes: Record<string, MistakeRecord>;
  completedTaskIds: string[];
  masteredVocabIds: string[];
  customQuestions: Question[];
  customGroups: QuestionGroup[];
  importedExams: ImportedExam[];
  vocabSrs: Record<string, SrsCardState>;
  aiChatHistory: AiChatMessage[];
}
