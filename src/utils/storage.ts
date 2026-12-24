import type { AiConfig, AppState, SessionDraft, StudyTrack, ThemePreference, UserSettings } from '../types/toeic';
import { EXAM } from '../data/aptis/exam';
import { migrateAttempt, migrateDraft } from './answerBalance';
import { balancedOptionCount } from '../data/balancedQuestions';

const APP_STORAGE_KEY = 'toeic_sprint_14_v1';
const DRAFT_STORAGE_KEY = 'toeic_sprint_14_draft_v1';
const COLOR_SCHEME_KEY = 'color-scheme';

export function getDefaultAiConfig(): AiConfig {
  return {
    provider: 'local',
    geminiApiKey: '',
    geminiModel: 'gemini-helium',
    customBaseUrl: 'https://api.openai.com/v1',
    customApiKey: '',
    customModel: 'gpt-4o-mini',
  };
}

/** Kỳ thi đang ôn; máy mới chưa đăng nhập dùng ngày này. */
const CURRENT_EXAM_DATE = '2027-01-30';

/** Kỳ thi đã dời ngày: bản lưu cũ trên máy và trên tài khoản tự chuyển sang ngày mới. */
const MOVED_EXAM_DATES: Record<string, string> = {
  '2026-12-27': CURRENT_EXAM_DATE,
};

export function getDefaultExamDate(): string {
  if (getDaysUntilExam(CURRENT_EXAM_DATE) > 0) return CURRENT_EXAM_DATE;
  // Đủ cho 28 ngày học và 4 ngày về đích.
  const date = new Date();
  date.setDate(date.getDate() + 32);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getDefaultAptisDate(): string {
  if (getDaysUntilExam(EXAM.defaultDate) >= 0) return EXAM.defaultDate;
  // Đủ cho 18 buổi học và vài ngày dự phòng.
  const date = new Date();
  date.setDate(date.getDate() + 21);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
}

const NO_DATE = '0000-00-00';

/**
 * firestore.rules chỉ cho phép một danh sách khóa cố định trong `settings`, nên lộ trình đang chọn và
 * ngày thi Aptis được gửi kèm trong examDate, dạng "2027-01-30|aptis|2027-01-14".
 */
export function encodeExamDate(settings: UserSettings): string {
  // rules bắt chuỗi khác rỗng phải bắt đầu bằng một ngày, nên ngày TOEIC bỏ trống được ghi bằng NO_DATE.
  return [settings.examDate || NO_DATE, settings.track, settings.aptisExamDate].join('|');
}

export function decodeExamDate(raw: string): { examDate: string; track?: StudyTrack; aptisExamDate?: string } {
  const [examDate, track, aptisExamDate] = raw.split('|');
  return {
    examDate: examDate === NO_DATE ? '' : examDate,
    ...(track === 'aptis' || track === 'toeic' ? { track } : {}),
    ...(aptisExamDate && /^\d{4}-\d{2}-\d{2}$/.test(aptisExamDate) ? { aptisExamDate } : {}),
  };
}

export function getDefaultSettings(): UserSettings {
  let theme: ThemePreference = 'system';
  try {
    const savedTheme = localStorage.getItem(COLOR_SCHEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      theme = savedTheme;
    }
  } catch {
    // Ignore storage read blocks
  }

  return {
    track: 'aptis',
    aptisExamDate: getDefaultAptisDate(),
    targetScore: 850,
    examDate: getDefaultExamDate(),
    defaultSpeed: 1,
    strictAudioInExam: false,
    theme,
    ai: getDefaultAiConfig(),
  };
}

export function createInitialAppState(): AppState {
  return {
    settings: getDefaultSettings(),
    attempts: [],
    mistakes: {},
    completedTaskIds: [],
    masteredVocabIds: [],
    customQuestions: [],
    customGroups: [],
    importedExams: [],
    vocabSrs: {},
    aiChatHistory: [],
  };
}

export function mergeAppState(parsed: Partial<AppState>, fallback: AppState): AppState {
  const decoded = decodeExamDate(parsed.settings?.examDate ?? fallback.settings.examDate);
  return {
    settings: {
      ...fallback.settings,
      ...(parsed.settings ?? {}),
      ...decoded,
      examDate: MOVED_EXAM_DATES[decoded.examDate] ?? decoded.examDate,
      ai: {
        ...fallback.settings.ai,
        ...(parsed.settings?.ai ?? {}),
      },
    },
    // Bài làm cũ lưu chỉ số phương án theo thứ tự trước khi cân bằng đáp án -> chuyển đổi.
    attempts: Array.isArray(parsed.attempts)
      ? parsed.attempts.map((a) => migrateAttempt(a, balancedOptionCount))
      : [],
    mistakes: parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {},
    completedTaskIds: Array.isArray(parsed.completedTaskIds) ? parsed.completedTaskIds : [],
    masteredVocabIds: Array.isArray(parsed.masteredVocabIds) ? parsed.masteredVocabIds : [],
    customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
    customGroups: Array.isArray(parsed.customGroups) ? parsed.customGroups : [],
    importedExams: Array.isArray(parsed.importedExams) ? parsed.importedExams : [],
    vocabSrs: parsed.vocabSrs && typeof parsed.vocabSrs === 'object' ? parsed.vocabSrs : {},
    aiChatHistory: Array.isArray(parsed.aiChatHistory) ? parsed.aiChatHistory : [],
  };
}

export function loadAppState(): AppState {
  const fallback = createInitialAppState();
  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return mergeAppState(parsed, fallback);
  } catch {
    return fallback;
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or private mode — degrade silently
  }
}

export function applyColorScheme(theme: ThemePreference): void {
  try {
    if (theme === 'system') {
      localStorage.removeItem(COLOR_SCHEME_KEY);
    } else {
      localStorage.setItem(COLOR_SCHEME_KEY, theme);
    }
  } catch {
    // Ignore storage blocks while still applying DOM hint
  }

  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = theme === 'system' ? 'light dark' : theme;
  }
}

/** Số ngày còn lại tới ngày thi: 0 = hôm nay thi, số âm = kỳ thi đã qua. */
export function getDaysUntilExam(examDateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const parsed = new Date(`${examDateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return 14;
  const diffMs = parsed.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function exportProgressJson(state: AppState): string {
  // Never export secret API keys in backup JSON files
  const sanitizedState: AppState = {
    ...state,
    settings: {
      ...state.settings,
      ai: {
        ...state.settings.ai,
        geminiApiKey: '',
        customApiKey: '',
      },
    },
  };

  return JSON.stringify(
    {
      app: 'TOEIC Sprint 14',
      version: 2,
      exportedAt: new Date().toISOString(),
      state: sanitizedState,
    },
    null,
    2
  );
}

export function parseImportedProgress(rawJson: string): AppState | null {
  try {
    const parsed = JSON.parse(rawJson) as { state?: Partial<AppState> } & Partial<AppState>;
    const candidate = parsed.state ?? parsed;
    if (!candidate || typeof candidate !== 'object') return null;
    const base = createInitialAppState();
    return mergeAppState(candidate, base);
  } catch {
    return null;
  }
}

export function saveSessionDraft(draft: SessionDraft): void {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSessionDraft(): SessionDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SessionDraft>;
    if (
      !parsed ||
      !parsed.session ||
      !Array.isArray(parsed.session.questionIds) ||
      parsed.session.questionIds.length === 0
    ) {
      return null;
    }
    const draft: SessionDraft = {
      session: parsed.session,
      currentIndex: typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      eliminated: parsed.eliminated && typeof parsed.eliminated === 'object' ? parsed.eliminated : {},
      remainingSeconds: typeof parsed.remainingSeconds === 'number' ? parsed.remainingSeconds : parsed.session.durationMinutes * 60,
      elapsedSeconds: typeof parsed.elapsedSeconds === 'number' ? parsed.elapsedSeconds : 0,
      startedAt: parsed.startedAt || new Date().toISOString(),
      savedAt: parsed.savedAt || new Date().toISOString(),
      answerOrderVersion: parsed.answerOrderVersion,
    };
    return migrateDraft(draft, balancedOptionCount);
  } catch {
    return null;
  }
}

export function clearSessionDraft(): void {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
