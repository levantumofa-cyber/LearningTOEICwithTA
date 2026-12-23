import type { MockTestDefinition, Question, QuestionGroup, ToeicPart } from '../types/toeic';
import { TEST1_LISTENING_GROUPS, TEST1_LISTENING_QUESTIONS } from './test1Listening';
import { TEST1_READING_GROUPS, TEST1_READING_QUESTIONS } from './test1Reading';
import { TEST2_LISTENING_GROUPS, TEST2_LISTENING_QUESTIONS } from './test2Listening';
import { TEST2_READING_GROUPS, TEST2_READING_QUESTIONS } from './test2Reading';
import { TEST3_LISTENING_GROUPS, TEST3_LISTENING_QUESTIONS } from './test3Listening';
import { TEST3_READING_GROUPS, TEST3_READING_QUESTIONS } from './test3Reading';
import { TEST4_LISTENING_GROUPS, TEST4_LISTENING_QUESTIONS } from './test4Listening';
import { TEST4_READING_GROUPS, TEST4_READING_QUESTIONS } from './test4Reading';
import { TEST5_LISTENING_GROUPS, TEST5_LISTENING_QUESTIONS } from './test5Listening';
import { TEST5_READING_GROUPS, TEST5_READING_QUESTIONS } from './test5Reading';
import { TEST6_LISTENING_GROUPS, TEST6_LISTENING_QUESTIONS } from './test6Listening';
import { TEST6_READING_GROUPS, TEST6_READING_QUESTIONS } from './test6Reading';
import { TEST7_LISTENING_GROUPS, TEST7_LISTENING_QUESTIONS } from './test7Listening';
import { TEST7_READING_GROUPS, TEST7_READING_QUESTIONS } from './test7Reading';
import { TEST8_LISTENING_GROUPS, TEST8_LISTENING_QUESTIONS } from './test8Listening';
import { TEST8_READING_GROUPS, TEST8_READING_QUESTIONS } from './test8Reading';
import { TRIPLE_PASSAGE_GROUPS, TRIPLE_PASSAGE_QUESTIONS } from './part7TriplePassages';
import {
  X1_GROUPS,
  X1_LISTENING_QUESTIONS,
  X1_QUESTIONS,
  X1_READING_QUESTIONS,
} from './trend2026/x1Index';
import {
  X3_GROUPS,
  X3_LISTENING_QUESTIONS,
  X3_QUESTIONS,
  X3_READING_QUESTIONS,
} from './trend2026/x3Index';
import {
  X4_GROUPS,
  X4_LISTENING_QUESTIONS,
  X4_QUESTIONS,
  X4_READING_QUESTIONS,
} from './trend2026/x4Index';
import {
  X2_GROUPS,
  X2_LISTENING_QUESTIONS,
  X2_QUESTIONS,
  X2_READING_QUESTIONS,
} from './trend2026/x2Index';
import { LESSON_GROUPS, LESSON_QUESTIONS } from './lessons';
import { balanceBank } from '../utils/answerBalance';

// Xáo phương án cố định theo id để đáp án đúng chia đều A/B/C/D (xem utils/answerBalance).
export const ALL_QUESTIONS: Question[] = balanceBank([
  ...TEST1_LISTENING_QUESTIONS,
  ...TEST1_READING_QUESTIONS,
  ...TEST2_LISTENING_QUESTIONS,
  ...TEST2_READING_QUESTIONS,
  ...TEST3_LISTENING_QUESTIONS,
  ...TEST3_READING_QUESTIONS,
  ...TEST4_LISTENING_QUESTIONS,
  ...TEST4_READING_QUESTIONS,
  ...TEST5_LISTENING_QUESTIONS,
  ...TEST5_READING_QUESTIONS,
  ...TEST6_LISTENING_QUESTIONS,
  ...TEST6_READING_QUESTIONS,
  ...TEST7_LISTENING_QUESTIONS,
  ...TEST7_READING_QUESTIONS,
  ...TEST8_LISTENING_QUESTIONS,
  ...TEST8_READING_QUESTIONS,
  ...TRIPLE_PASSAGE_QUESTIONS,
  ...X1_QUESTIONS,
  ...X2_QUESTIONS,
  ...X3_QUESTIONS,
  ...X4_QUESTIONS,
  ...LESSON_QUESTIONS,
]);

export const ALL_GROUPS: QuestionGroup[] = [
  ...TEST1_LISTENING_GROUPS,
  ...TEST1_READING_GROUPS,
  ...TEST2_LISTENING_GROUPS,
  ...TEST2_READING_GROUPS,
  ...TEST3_LISTENING_GROUPS,
  ...TEST3_READING_GROUPS,
  ...TEST4_LISTENING_GROUPS,
  ...TEST4_READING_GROUPS,
  ...TEST5_LISTENING_GROUPS,
  ...TEST5_READING_GROUPS,
  ...TEST6_LISTENING_GROUPS,
  ...TEST6_READING_GROUPS,
  ...TEST7_LISTENING_GROUPS,
  ...TEST7_READING_GROUPS,
  ...TEST8_LISTENING_GROUPS,
  ...TEST8_READING_GROUPS,
  ...TRIPLE_PASSAGE_GROUPS,
  ...X1_GROUPS,
  ...X2_GROUPS,
  ...X3_GROUPS,
  ...X4_GROUPS,
  ...LESSON_GROUPS,
];

export const QUESTION_MAP: Map<string, Question> = new Map(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function buildQuestionMap(customQuestions: Question[] = []): Map<string, Question> {
  const map = new Map<string, Question>(ALL_QUESTIONS.map((q) => [q.id, q]));
  for (const q of customQuestions) {
    map.set(q.id, q);
  }
  return map;
}

export const GROUP_MAP: Map<string, QuestionGroup> = new Map(
  ALL_GROUPS.map((g) => [g.id, g])
);

export function buildGroupMap(customGroups: QuestionGroup[] = []): Map<string, QuestionGroup> {
  const map = new Map<string, QuestionGroup>(ALL_GROUPS.map((g) => [g.id, g]));
  for (const g of customGroups) {
    map.set(g.id, g);
  }
  return map;
}

const TEST1_IDS = [
  ...TEST1_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST1_READING_QUESTIONS.map((q) => q.id),
];

const TEST2_IDS = [
  ...TEST2_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST2_READING_QUESTIONS.map((q) => q.id),
];

const TEST3_IDS = [
  ...TEST3_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST3_READING_QUESTIONS.map((q) => q.id),
];

const TEST4_IDS = [
  ...TEST4_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST4_READING_QUESTIONS.map((q) => q.id),
];

const TEST5_IDS = [
  ...TEST5_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST5_READING_QUESTIONS.map((q) => q.id),
];

const TEST6_IDS = [
  ...TEST6_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST6_READING_QUESTIONS.map((q) => q.id),
];

const TEST7_IDS = [
  ...TEST7_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST7_READING_QUESTIONS.map((q) => q.id),
];

const TEST8_IDS = [
  ...TEST8_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST8_READING_QUESTIONS.map((q) => q.id),
];

const FULL_200_SET_A_IDS = [
  ...TEST1_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST2_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST3_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST4_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST1_READING_QUESTIONS.map((q) => q.id),
  ...TEST2_READING_QUESTIONS.map((q) => q.id),
  ...TEST3_READING_QUESTIONS.map((q) => q.id),
  ...TEST4_READING_QUESTIONS.map((q) => q.id),
];

const FULL_200_SET_B_IDS = [
  ...TEST5_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST6_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST7_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST8_LISTENING_QUESTIONS.map((q) => q.id),
  ...TEST5_READING_QUESTIONS.map((q) => q.id),
  ...TEST6_READING_QUESTIONS.map((q) => q.id),
  ...TEST7_READING_QUESTIONS.map((q) => q.id),
  ...TEST8_READING_QUESTIONS.map((q) => q.id),
];

/** Ghép nhiều đề nhỏ thành một đề theo đúng thứ tự Part 1 → 7 như phòng thi (sắp xếp ổn định, giữ nguyên cụm câu). */
function inExamOrder(ids: string[]): string[] {
  const partOf = (id: string) => QUESTION_MAP.get(id)?.part ?? 7;
  return [...ids].sort((a, b) => partOf(a) - partOf(b));
}

export const MOCK_TESTS: MockTestDefinition[] = [
  // Đề Xu Hướng 2026: nội dung nguyên bản, đúng cấu trúc & thời gian đề thật, xếp đầu danh sách.
  {
    id: 'trend-1-full',
    title: 'Đề Xu Hướng 2026 #1 — Full 200 câu như đề thật',
    subtitle:
      'Đề mới hoàn toàn, đúng cấu trúc đề thi hiện hành: Part 1–7 = 6/25/39/30/30/16/54 câu, 120 phút. Bám xu hướng đề gần đây: Part 2 nhiều câu trả lời gián tiếp, Part 3 hội thoại 3 người + bảng biểu, Part 5 nhiều collocation, Part 7 có 3 chùm đoạn ba.',
    difficultyLabel: 'Xu hướng 2026 • Full',
    durationMinutes: 120,
    questionIds: X1_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-1-listening',
    title: 'Đề Xu Hướng 2026 #1 — Riêng phần Nghe (100 câu)',
    subtitle: 'Câu 1–100 của đề Xu Hướng 2026 #1 (Part 1–4), canh giờ 45 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Nghe',
    durationMinutes: 45,
    questionIds: X1_LISTENING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-1-reading',
    title: 'Đề Xu Hướng 2026 #1 — Riêng phần Đọc (100 câu)',
    subtitle: 'Câu 101–200 của đề Xu Hướng 2026 #1 (Part 5–7), canh giờ 75 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Đọc',
    durationMinutes: 75,
    questionIds: X1_READING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-2-full',
    title: 'Đề Xu Hướng 2026 #2 — Full 200 câu như đề thật',
    subtitle:
      'Đề mới hoàn toàn theo review đề thi tháng 11–12/2026: Part 2 khoảng 40% câu trả lời gián tiếp, Part 3–4 về dời lịch họp cuối năm, đánh giá hiệu suất, công tác phí; Part 5 có đảo ngữ Should/Had; Part 7 có chuỗi đơn hàng – khiếu nại giao hàng. 120 phút.',
    difficultyLabel: 'Xu hướng 2026 • Full',
    durationMinutes: 120,
    questionIds: X2_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-2-listening',
    title: 'Đề Xu Hướng 2026 #2 — Riêng phần Nghe (100 câu)',
    subtitle: 'Câu 1–100 của đề Xu Hướng 2026 #2 (Part 1–4), canh giờ 45 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Nghe',
    durationMinutes: 45,
    questionIds: X2_LISTENING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-2-reading',
    title: 'Đề Xu Hướng 2026 #2 — Riêng phần Đọc (100 câu)',
    subtitle: 'Câu 101–200 của đề Xu Hướng 2026 #2 (Part 5–7), canh giờ 75 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Đọc',
    durationMinutes: 75,
    questionIds: X2_READING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-3-full',
    title: 'Đề Xu Hướng 2026 #3 — Full 200 câu như đề thật',
    subtitle:
      'Đề mới hoàn toàn theo review đề thi tháng 11–12/2026: Part 1 nhiều tranh đồ vật với bẫy bị động, Part 2 câu khó đặt sớm, Part 3–4 giọng Anh/Úc, bản đồ và biểu đồ; Part 6 câu chèn dài; Part 7 nhiều câu suy luận nối 3 văn bản. 120 phút.',
    difficultyLabel: 'Xu hướng 2026 • Full',
    durationMinutes: 120,
    questionIds: X3_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-3-listening',
    title: 'Đề Xu Hướng 2026 #3 — Riêng phần Nghe (100 câu)',
    subtitle: 'Câu 1–100 của đề Xu Hướng 2026 #3 (Part 1–4), canh giờ 45 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Nghe',
    durationMinutes: 45,
    questionIds: X3_LISTENING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-3-reading',
    title: 'Đề Xu Hướng 2026 #3 — Riêng phần Đọc (100 câu)',
    subtitle: 'Câu 101–200 của đề Xu Hướng 2026 #3 (Part 5–7), canh giờ 75 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Đọc',
    durationMinutes: 75,
    questionIds: X3_READING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-4-full',
    title: 'Đề Xu Hướng 2026 #4 — Full 200 câu như đề thật',
    subtitle:
      'Đề mới hoàn toàn, chủ đề không trùng ba đề trước: nhà hát, tiệm kính, kho hàng, bảo tàng, bãi đỗ xe. Part 2 nhiều câu đáp gián tiếp, Part 3–4 có câu hàm ý và bảng phải đối chiếu, Part 7 nhiều câu ghép dữ kiện từ hai, ba văn bản. 120 phút.',
    difficultyLabel: 'Xu hướng 2026 • Full',
    durationMinutes: 120,
    questionIds: X4_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-4-listening',
    title: 'Đề Xu Hướng 2026 #4 — Riêng phần Nghe (100 câu)',
    subtitle: 'Câu 1–100 của đề Xu Hướng 2026 #4 (Part 1–4), canh giờ 45 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Nghe',
    durationMinutes: 45,
    questionIds: X4_LISTENING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'trend-4-reading',
    title: 'Đề Xu Hướng 2026 #4 — Riêng phần Đọc (100 câu)',
    subtitle: 'Câu 101–200 của đề Xu Hướng 2026 #4 (Part 5–7), canh giờ 75 phút như đề thật.',
    difficultyLabel: 'Xu hướng 2026 • Đọc',
    durationMinutes: 75,
    questionIds: X4_READING_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'mock-1',
    title: 'Đề Thi Thử #1 — Chuẩn Mục Tiêu 800–850',
    subtitle: '50 câu chuẩn ETS (26 Nghe + 24 Đọc) kèm bảng biểu, chat chuỗi & đoạn kép.',
    difficultyLabel: 'Band 750–850',
    durationMinutes: 35,
    questionIds: TEST1_IDS,
  },
  {
    id: 'mock-2',
    title: 'Đề Thi Thử #2 — Nâng Cao Bứt Phá 900+',
    subtitle: '50 câu bẫy tinh vi (hội thoại 3 người, giả định thức, đảo ngữ, đối chiếu chéo).',
    difficultyLabel: 'Band 850–950',
    durationMinutes: 35,
    questionIds: TEST2_IDS,
  },
  {
    id: 'mock-3',
    title: 'Đề Thi Thử #3 — Vận Hành, Công Nghệ & Du Lịch',
    subtitle: '50 câu thực chiến chủ đề sân bay, phòng lab, QA kiểm thử & chính sách công tác.',
    difficultyLabel: 'Band 800–900',
    durationMinutes: 35,
    questionIds: TEST3_IDS,
  },
  {
    id: 'mock-4',
    title: 'Đề Thi Thử #4 — Tài Chính, Pháp Lý & Chiến Lược 900+',
    subtitle: '50 câu chuyên sâu đảo ngữ khó (Seldom/Not until/Were/Lest), ngân sách & hợp đồng.',
    difficultyLabel: 'Band 850–950+',
    durationMinutes: 35,
    questionIds: TEST4_IDS,
  },
  {
    id: 'mock-5',
    title: 'Đề Thi Thử #5 — Kiến Trúc, Sản Xuất & Triển Lãm',
    subtitle: '50 câu mới hoàn toàn về bản vẽ kỹ thuật, dây chuyền nhà máy & gian hàng thương mại.',
    difficultyLabel: 'Band 800–900',
    durationMinutes: 35,
    questionIds: TEST5_IDS,
  },
  {
    id: 'mock-6',
    title: 'Đề Thi Thử #6 — Y Tế, Dược Phẩm & Khách Sạn',
    subtitle: '50 câu mới hoàn toàn về bệnh viện, phòng lab, nhà thuốc & quản trị dịch vụ khách sạn.',
    difficultyLabel: 'Band 800–900',
    durationMinutes: 35,
    questionIds: TEST6_IDS,
  },
  {
    id: 'mock-7',
    title: 'Đề Thi Thử #7 — Cảng Biển, Năng Lượng Xanh & Hạ Tầng',
    subtitle: '50 câu mới hoàn toàn về logistics cảng biển, điện mặt trời & dự án hạ tầng đô thị.',
    difficultyLabel: 'Band 850–950',
    durationMinutes: 35,
    questionIds: TEST7_IDS,
  },
  {
    id: 'mock-8',
    title: 'Đề Thi Thử #8 — Truyền Thông, Luật Doanh Nghiệp & 900+',
    subtitle: '50 câu Band 900+ về phòng thu, đàm phán M&A, hợp đồng pháp lý & hội nghị thượng đỉnh.',
    difficultyLabel: 'Band 900+',
    durationMinutes: 35,
    questionIds: TEST8_IDS,
  },
  {
    id: 'mock-triple',
    title: 'Chuyên Đề Đoạn Ba Part 7 — Triple Passages ETS',
    subtitle: '3 cụm Đoạn ba chuẩn ETS (9 văn bản • 15 câu 186–200) luyện đối chiếu chéo 3 tài liệu.',
    difficultyLabel: 'ETS Triple Passages',
    durationMinutes: 20,
    questionIds: TRIPLE_PASSAGE_QUESTIONS.map((q) => q.id),
  },
  {
    id: 'mock-full',
    title: 'Thi Thử Marathon 100 Câu #1 (Đề #1 + #2)',
    subtitle: '100 câu (52 Nghe + 48 Đọc) rèn sức bền chuyển nhịp Nghe sang Đọc liên tục.',
    difficultyLabel: 'Marathon 100 câu',
    durationMinutes: 65,
    questionIds: inExamOrder([...TEST1_IDS, ...TEST2_IDS]),
  },
  {
    id: 'mock-full-2',
    title: 'Thi Thử Marathon 100 Câu #2 (Đề #5 + #6)',
    subtitle: '100 câu mới hoàn toàn (52 Nghe + 48 Đọc) không trùng câu với Marathon #1.',
    difficultyLabel: 'Marathon 100 câu',
    durationMinutes: 65,
    questionIds: inExamOrder([...TEST5_IDS, ...TEST6_IDS]),
  },
  {
    id: 'mock-200',
    title: 'Thi Thử Full Chuẩn Quốc Tế 200 Câu — Bộ #1',
    subtitle: 'Đề Full 200 câu (Đề #1–#4: 104 Nghe + 96 Đọc • 120 phút) mô phỏng kỳ thi thật đầu tuần.',
    difficultyLabel: 'Full 200 câu #1',
    durationMinutes: 120,
    questionIds: inExamOrder(FULL_200_SET_A_IDS),
  },
  {
    id: 'mock-200-b',
    title: 'Thi Thử Full Chuẩn Quốc Tế 200 Câu — Bộ #2',
    subtitle: 'Đề Full 200 câu độc lập (Đề #5–#8: 104 Nghe + 96 Đọc • 120 phút) — 0% trùng câu với Bộ #1.',
    difficultyLabel: 'Full 200 câu #2',
    durationMinutes: 120,
    questionIds: inExamOrder(FULL_200_SET_B_IDS),
  },
];

export function getQuestionsByPart(part: ToeicPart): Question[] {
  return ALL_QUESTIONS.filter((q) => q.part === part);
}

export function getMockTestById(id: string): MockTestDefinition | undefined {
  return MOCK_TESTS.find((t) => t.id === id);
}
