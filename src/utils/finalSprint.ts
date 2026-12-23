import type { AppState, MockTestId, Question, RoadmapAction, TestAttempt, ToeicPart } from '../types/toeic';
import { computePartStats } from './scoring';

/** Kế hoạch về đích hiện khi còn từng này ngày trở xuống. */
export const FINAL_SPRINT_DAYS = 4;

export interface FinalSprintTask {
  id: string;
  text: string;
  action?: RoadmapAction;
  actionLabel?: string;
  /** Đã xong theo lịch sử làm bài, không cần tự đánh dấu. */
  autoDone?: boolean;
}

export interface FinalSprintDay {
  /** YYYY-MM-DD */
  date: string;
  /** Ví dụ "23/12". */
  dateLabel: string;
  daysLeft: number;
  title: string;
  minutes: number;
  tasks: FinalSprintTask[];
  tipVi: string;
}

export function isTaskDone(task: FinalSprintTask, completedTaskIds: string[]): boolean {
  return Boolean(task.autoDone) || completedTaskIds.includes(task.id);
}

export function isFinalSprint(daysLeft: number): boolean {
  return daysLeft >= 0 && daysLeft <= FINAL_SPRINT_DAYS;
}

/**
 * Theo thứ tự ưu tiên. Lộ trình 28 ngày dùng Đề Xu Hướng #1 và #2, để dành #3 và #4 cho hai buổi cuối.
 * Hai bộ 200 câu xếp sau vì gồm câu của Đề #1–#8, vốn đã gặp khi thi thử ngắn và khi luyện Part.
 */
const FULL_TESTS: { id: MockTestId; name: string }[] = [
  { id: 'trend-1-full', name: 'Đề Xu Hướng 2026 #1' },
  { id: 'trend-2-full', name: 'Đề Xu Hướng 2026 #2' },
  { id: 'trend-3-full', name: 'Đề Xu Hướng 2026 #3' },
  { id: 'trend-4-full', name: 'Đề Xu Hướng 2026 #4' },
  { id: 'mock-200-b', name: 'Đề 200 câu bộ #2' },
  { id: 'mock-200', name: 'Đề 200 câu bộ #1' },
];

function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Hai Part có tỷ lệ đúng thấp nhất; chưa đủ dữ liệu thì dùng Part 2 và Part 5. */
function findWeakestParts(attempts: TestAttempt[], questionMap: Map<string, Question>): [ToeicPart, ToeicPart] {
  const ranked = computePartStats(attempts, questionMap)
    .filter((s) => s.accuracy !== null && s.answered >= 5)
    .sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100))
    .map((s) => s.part);
  const [a, b] = [...new Set<ToeicPart>([...ranked, 2, 5])];
  return [a, b];
}

/**
 * Năm ngày cuối tính ngược từ ngày thi: hai ngày thi thử trọn đề, một ngày vá Part yếu,
 * một ngày ôn nhẹ và ngày thi.
 */
export function buildFinalSprint(
  appState: AppState,
  questionMap: Map<string, Question>
): FinalSprintDay[] {
  const { attempts } = appState;
  const { examDate } = appState.settings;
  const exam = new Date(`${examDate}T00:00:00`);
  if (Number.isNaN(exam.getTime())) return [];

  const dayInfo = (daysLeft: number) => {
    const d = new Date(exam);
    d.setDate(d.getDate() - daysLeft);
    return { date: toIsoDate(d), dateLabel: `${d.getDate()}/${d.getMonth() + 1}`, daysLeft };
  };

  const examDatesOf = (sourceId: string) =>
    attempts
      .filter((a) => a.sourceId === sourceId && a.mode === 'exam')
      .map((a) => toIsoDate(new Date(a.completedAt)))
      .sort();
  // Đề Xu Hướng làm riêng phần Nghe rồi phần Đọc cũng tính là đã làm trọn đề.
  const doneDates = (id: MockTestId): string[] => {
    const dates = examDatesOf(id);
    if (id.endsWith('-full')) {
      const listening = examDatesOf(id.replace('-full', '-listening')).pop();
      const reading = examDatesOf(id.replace('-full', '-reading')).pop();
      if (listening && reading) dates.push(listening > reading ? listening : reading);
    }
    return dates;
  };

  // Mỗi ngày thi thử dùng một đề chưa làm trước đó. Buổi đầu tính tới trước buổi hai; nếu bỏ lỡ
  // buổi đầu thì buổi hai làm luôn đề đó.
  const today = toIsoDate(new Date());
  const used = new Set<MockTestId>();
  const testTask = (from: string, until?: string): FinalSprintTask => {
    const id = `final-${from}-test`;
    const doneInWindow = (t: { id: MockTestId }) =>
      doneDates(t.id).some((d) => d >= from && (!until || d < until));
    const free = FULL_TESTS.filter((t) => !used.has(t.id));
    const test =
      free.find(doneInWindow) ?? free.find((t) => !doneDates(t.id).some((d) => d < from)) ?? free[0];
    const autoDone = doneInWindow(test);
    const missed = Boolean(until) && today >= until! && !autoDone && !appState.completedTaskIds.includes(id);
    if (!missed) used.add(test.id);
    return {
      id,
      text: `Làm ${test.name} ở chế độ Thi thật: 200 câu, 2 giờ liền, không mở transcript.`,
      action: { type: 'mock', testId: test.id },
      actionLabel: `Làm ${test.name}`,
      autoDone,
    };
  };

  const d4 = dayInfo(4);
  const d3 = dayInfo(3);
  // Chỉ xét bài làm trước ngày này, để hai Part không đổi giữa chừng khi đang luyện.
  const [weakA, weakB] = findWeakestParts(
    attempts.filter((a) => toIsoDate(new Date(a.completedAt)) < d3.date),
    questionMap
  );
  const d2 = dayInfo(2);
  const d1 = dayInfo(1);
  const d0 = dayInfo(0);

  return [
    {
      ...d4,
      title: 'Thi thử trọn đề để biết còn yếu ở đâu',
      minutes: 165,
      tasks: [
        testTask(d4.date, d2.date),
        {
          id: `final-${d4.date}-review`,
          text: 'Xem lại các câu sai ngay khi còn nhớ mình đã nghĩ gì. Câu nào chưa hiểu thì hỏi Gia sư AI.',
          action: { type: 'mistakes' },
          actionLabel: 'Mở sổ lỗi sai',
        },
      ],
      tipVi: 'Nếu không có 2 giờ liền, làm riêng phần Nghe (45 phút) rồi phần Đọc (75 phút) của cùng đề trong Phòng thi thử.',
    },
    {
      ...d3,
      title: `Vá hai phần yếu nhất: Part ${weakA} và Part ${weakB}`,
      minutes: 90,
      tasks: [
        {
          id: `final-${d3.date}-part-a`,
          text: `Luyện hai lượt Part ${weakA}, mỗi lượt khoảng 20 câu, đọc giải thích ngay sau từng câu.`,
          action: { type: 'part', part: weakA },
          actionLabel: `Luyện Part ${weakA}`,
        },
        {
          id: `final-${d3.date}-part-b`,
          text: `Luyện hai lượt Part ${weakB}.`,
          action: { type: 'part', part: weakB },
          actionLabel: `Luyện Part ${weakB}`,
        },
        {
          id: `final-${d3.date}-vocab`,
          text: 'Ôn 20 thẻ từ vựng.',
          action: { type: 'vocab' },
          actionLabel: 'Ôn thẻ từ',
        },
      ],
      tipVi: 'Hai Part này lấy theo tỷ lệ đúng trong các bài bạn đã làm trước hôm đó.',
    },
    {
      ...d2,
      title: 'Thi thử trọn đề lần cuối',
      minutes: 165,
      tasks: [
        testTask(d2.date),
        {
          id: `final-${d2.date}-review`,
          text: 'Chữa câu sai, ghi lại 3 lỗi hay lặp lại nhất để nhớ khi vào phòng thi.',
          action: { type: 'mistakes' },
          actionLabel: 'Mở sổ lỗi sai',
        },
      ],
      tipVi: 'Nên làm đúng khung giờ thi thật của bạn. Câu nào quá 1 phút chưa ra thì chọn một đáp án rồi đi tiếp.',
    },
    {
      ...d1,
      title: 'Ôn nhẹ, không làm đề mới',
      minutes: 45,
      tasks: [
        {
          id: `final-${d1.date}-mistakes`,
          text: 'Làm lại các câu còn trong sổ lỗi sai.',
          action: { type: 'mistakes' },
          actionLabel: 'Mở sổ lỗi sai',
        },
        {
          id: `final-${d1.date}-part2`,
          text: 'Làm một lượt Part 2 để giữ tai quen tiếng Anh.',
          action: { type: 'part', part: 2 },
          actionLabel: 'Luyện Part 2',
        },
        {
          id: `final-${d1.date}-prepare`,
          text: 'Chuẩn bị bản gốc CCCD hoặc hộ chiếu còn hạn và phiếu đăng ký, xem lại giờ thi và đường đi, rồi ngủ sớm.',
        },
      ],
      tipVi: 'Quy định của IIG: không nhận bản chụp hay căn cước điện tử, và không mặc quần đùi, áo ba lỗ hay áo không tay.',
    },
    {
      ...d0,
      title: 'Ngày thi',
      minutes: 15,
      tasks: [
        {
          id: `final-${d0.date}-warmup`,
          text: 'Trước khi đi, nghe vài câu Part 2 cho quen tai. Không xem thêm kiến thức mới.',
          action: { type: 'part', part: 2 },
          actionLabel: 'Nghe Part 2',
        },
        {
          id: `final-${d0.date}-go`,
          text: 'Mang CCCD hoặc hộ chiếu bản gốc và phiếu đăng ký, đến sớm để kịp gửi đồ vào tủ.',
        },
      ],
      tipVi: 'Lỡ một câu nghe thì bỏ qua ngay và nhìn sang câu kế tiếp. Trước khi hết giờ phần Đọc, chọn đáp án cho mọi câu còn trống vì TOEIC không trừ điểm câu sai.',
    },
  ];
}
