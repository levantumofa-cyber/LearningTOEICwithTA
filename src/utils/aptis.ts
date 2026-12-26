import type { AptisRecord, AptisSkill, AptisStudyDay } from '../types/aptis';
import type { TestAttempt } from '../types/toeic';
import { CUT_SCORES, EXAM, SKILL_LABEL, SKILL_PARTS } from '../data/aptis/exam';
import { isLessonSet } from '../data/aptis/lessons';
import { APTIS_DAYS, REGISTER_TASK_ID } from '../data/aptis/roadmap';

export type ScoredSkill = Exclude<AptisSkill, 'core'>;

export interface PartResult {
  key: string;
  titleVi: string;
  /** Kết quả lần gần nhất; không có khi chưa luyện. */
  got?: number;
  max?: number;
}

export interface SkillStatus {
  skill: AptisSkill;
  label: string;
  parts: PartResult[];
  donePartCount: number;
  /** Ước lượng trên thang 0–50, chỉ có khi đã luyện đủ các phần. */
  estimate?: number;
  /** Mức ước lượng; Ngữ pháp và từ vựng không xếp mức. */
  level?: 'C2' | 'C1' | 'B2' | 'Dưới B2';
}

export function isAptisAttempt(a: TestAttempt): a is TestAttempt & { aptis: AptisRecord } {
  return Boolean(a.aptis);
}

/** Phần Viết và Nói chỉ tính điểm do AI chấm. Câu luyện của bài học quá ít để ước lượng nên không tính. */
export function getSkillStatus(attempts: TestAttempt[], skill: AptisSkill): SkillStatus {
  const own = attempts
    .filter(isAptisAttempt)
    .filter((a) => a.aptis.skill === skill && !isLessonSet(a.aptis.setId))
    .sort((a, b) => (b.completedAt || '').localeCompare(a.completedAt || ''));
  const parts: PartResult[] = SKILL_PARTS[skill].map(({ key, titleVi }) => {
    const latest = own.find((a) => a.aptis.parts[key])?.aptis.parts[key];
    return { key, titleVi, got: latest?.got, max: latest?.max };
  });
  const done = parts.filter((p) => p.max);
  const status: SkillStatus = { skill, label: SKILL_LABEL[skill], parts, donePartCount: done.length };
  if (done.length < parts.length) return status;

  const got = done.reduce((s, p) => s + (p.got ?? 0), 0);
  const max = done.reduce((s, p) => s + (p.max ?? 0), 0);
  // Hội đồng Anh không công bố cách đổi điểm thô sang thang 50, nên đây là đổi theo tỉ lệ.
  status.estimate = Math.round((got / max) * 50);
  if (skill !== 'core') {
    const cut = CUT_SCORES[skill];
    status.level =
      status.estimate >= cut.c2 ? 'C2' : status.estimate >= cut.c1 ? 'C1' : status.estimate >= cut.b2 ? 'B2' : 'Dưới B2';
  }
  return status;
}

export function sumParts(parts: AptisRecord['parts']): { got: number; max: number } {
  return Object.values(parts).reduce((s, p) => ({ got: s.got + p.got, max: s.max + p.max }), { got: 0, max: 0 });
}

/** Một lần luyện Aptis lưu dưới dạng TestAttempt để đi chung đường đồng bộ với lịch sử TOEIC. */
export function createAptisAttempt(input: {
  label: string;
  record: AptisRecord;
  startedAt: string;
  durationSeconds: number;
  mode?: TestAttempt['mode'];
  /** Đáp án đã chọn ở bài Ngữ pháp, Đọc, Nghe, để mở lại xem sau. */
  answers?: TestAttempt['answers'];
}): TestAttempt {
  const now = new Date().toISOString();
  return {
    id: `aptis-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    label: input.label,
    sourceType: 'part',
    sourceId: `aptis-${input.record.setId}-${input.record.skill}`,
    mode: input.mode ?? 'practice',
    startedAt: input.startedAt,
    completedAt: now,
    durationSeconds: Math.max(0, Math.round(input.durationSeconds)),
    questionIds: [],
    answers: input.answers ?? {},
    flaggedIds: [],
    listeningCorrect: 0,
    listeningTotal: 0,
    readingCorrect: 0,
    readingTotal: 0,
    listeningScore: 0,
    readingScore: 0,
    totalScore: 0,
    aptis: input.record,
  };
}

/* ---------- Ngày tháng và nhịp học ---------- */

export function dateBefore(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() - days);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

/** Số ngày còn lại để đăng ký; âm là đã quá hạn. */
export function daysToRegister(daysLeft: number): number {
  return daysLeft - EXAM.registrationLeadDays;
}

/** Nhiệm vụ trong lộ trình được đánh dấu xong khi nộp đúng bài đó. */
export function tasksFinishedBy(attempt: TestAttempt): string[] {
  const record = attempt.aptis;
  if (!record) return [];
  // Việc "bài học" trong lộ trình có id trùng id bài học.
  if (isLessonSet(record.setId)) return [record.setId];
  if (attempt.mode !== 'exam') return [];
  return APTIS_DAYS.flatMap((d) => d.tasks)
    .filter(({ action }) => {
      if (action?.type === 'tests') return action.skill === record.skill && action.setId === record.setId;
      if (action?.type === 'writing' || action?.type === 'speaking') {
        return Boolean(action.full) && action.type === record.skill && record.setId === `full-${action.setNo}`;
      }
      return false;
    })
    .map((t) => t.id);
}

/** Chưa đăng ký thi thì vẫn học tiếp được; trang chính có khung nhắc đăng ký riêng. */
export function isDayDone(day: AptisStudyDay, completedTaskIds: string[]): boolean {
  return day.tasks.every((t) => t.id === REGISTER_TASK_ID || completedTaskIds.includes(t.id));
}

export interface AptisPace {
  textVi: string;
  /** Ngày dự kiến của các buổi chưa xong, ví dụ 4 -> "28/12". */
  dateLabels: Map<number, string>;
}

/** Rải các buổi chưa xong từ hôm nay tới hôm trước ngày thi; buổi cuối luôn là hôm trước ngày thi. */
export function buildAptisPace(examDate: string, daysLeft: number, completedTaskIds: string[]): AptisPace {
  const dateLabels = new Map<number, string>();
  const remaining = APTIS_DAYS.filter((d) => !isDayDone(d, completedTaskIds));
  if (daysLeft < 0) return { textVi: 'Ngày thi đã qua. Đặt ngày thi tiếp theo trong Cài đặt.', dateLabels };
  if (daysLeft === 0) return { textVi: 'Hôm nay thi. Chúc bạn làm bài thật tốt.', dateLabels };
  if (remaining.length === 0) {
    return { textVi: 'Bạn đã học hết lộ trình. Luyện thêm phần yếu nhất cho tới ngày thi.', dateLabels };
  }
  remaining.forEach((d, i) => {
    const offset = remaining.length === 1 ? 0 : Math.round((i * (daysLeft - 1)) / (remaining.length - 1));
    dateLabels.set(d.day, dateBefore(examDate, daysLeft - offset));
  });
  const spare = daysLeft - remaining.length;
  return {
    textVi:
      spare >= 0
        ? `Còn ${remaining.length} buổi trong ${daysLeft} ngày, ${spare > 0 ? `dư ${spare} ngày để nghỉ hoặc học bù` : 'mỗi ngày một buổi'}.`
        : `Còn ${remaining.length} buổi nhưng chỉ còn ${daysLeft} ngày: ghép hai buổi vào những ngày rảnh, ưu tiên Viết và Nói.`,
    dateLabels,
  };
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function countWords(text: string): number {
  return (text.match(/\S+/g) ?? []).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
