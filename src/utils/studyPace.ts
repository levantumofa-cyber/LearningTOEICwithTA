import { ROADMAP_DAYS } from '../data/roadmap';
import { FINAL_SPRINT_DAYS } from './finalSprint';

export interface StudyPace {
  /** Câu nhắc nhịp học, hiện ở trang chính và trang lộ trình. */
  textVi: string;
  /** Ngày dự kiến cho từng ngày học chưa xong, ví dụ 15 -> "9/1". Trống khi không đủ ngày để xếp. */
  dateLabels: Map<number, string>;
}

/**
 * Rải các ngày học chưa xong đều từ hôm nay tới trước kế hoạch về đích.
 * Trả về null khi đã vào kế hoạch về đích hoặc kỳ thi đã qua.
 */
export function buildStudyPace(
  examDate: string,
  daysLeft: number,
  completedTaskIds: string[]
): StudyPace | null {
  const exam = new Date(`${examDate}T00:00:00`);
  if (daysLeft <= FINAL_SPRINT_DAYS || Number.isNaN(exam.getTime())) return null;

  const labelAt = (left: number) => {
    const d = new Date(exam);
    d.setDate(d.getDate() - left);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  };
  const finalStart = labelAt(FINAL_SPRINT_DAYS);
  const available = daysLeft - FINAL_SPRINT_DAYS;
  const remaining = ROADMAP_DAYS.filter((d) => d.tasks.some((t) => !completedTaskIds.includes(t.id)));
  const dateLabels = new Map<number, string>();

  if (remaining.length === 0) {
    return {
      textVi: `Bạn đã học hết lộ trình. Từ giờ tới kế hoạch về đích (${finalStart}), luyện Part yếu và ôn sổ lỗi sai.`,
      dateLabels,
    };
  }
  if (remaining.length > available) {
    return {
      textVi: `Còn ${remaining.length} ngày học nhưng chỉ còn ${available} ngày trước kế hoạch về đích (${finalStart}). Ưu tiên các ngày thi thử và chữa lỗi.`,
      dateLabels,
    };
  }

  remaining.forEach((d, i) => {
    dateLabels.set(d.day, labelAt(daysLeft - Math.floor((i * available) / remaining.length)));
  });
  const spare = available - remaining.length;
  const spareText = spare > 0 ? `dư ${spare} ngày để nghỉ hoặc học bù` : 'vừa đủ, không dư ngày nào';
  return {
    textVi: `Còn ${remaining.length} ngày học trong ${available} ngày tới, ${spareText}. Kế hoạch về đích bắt đầu ngày ${finalStart}.`,
    dateLabels,
  };
}
