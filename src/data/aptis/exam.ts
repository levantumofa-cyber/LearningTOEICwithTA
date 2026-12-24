import type { AptisSkill } from '../../types/aptis';

/**
 * Mọi thông tin về kỳ thi đang nhắm tới nằm ở đây: đổi tên, mức cần đạt hay ngày thi thì sửa file này.
 * Nguồn: tài liệu của Hội đồng Anh (candidate guide bản Advanced 2023, Aptis scoring system v2.0)
 * và lịch thi trên aptistests.vn, tra ngày 24/12/2026.
 */
export const EXAM = {
  name: 'Aptis Advanced',
  shortName: 'Aptis',
  goal: 'C1',
  /** Ngày thi tạm đặt, người học đổi được trong Cài đặt. */
  defaultDate: '2027-01-14',
  /** Phải đăng ký trước ngày thi ít nhất số ngày này. */
  registrationLeadDays: 11,
  registerUrl: 'https://aptistests.vn/',
  officialPracticeUrl: 'https://www.britishcouncil.org/exam/english/aptis/prepare-advanced',
  guideUrl: 'https://www.britishcouncil.vn/sites/default/files/aptis_esol_advanced_candidate_guide_2023_a4.pdf',
} as const;

export const SKILL_LABEL: Record<AptisSkill, string> = {
  core: 'Ngữ pháp và từ vựng',
  reading: 'Đọc',
  listening: 'Nghe',
  writing: 'Viết',
  speaking: 'Nói',
};

/** Điểm tối thiểu (thang 0–50) của từng mức ở bản Advanced. */
export const CUT_SCORES: Record<Exclude<AptisSkill, 'core'>, { b2: number; c1: number; c2: number }> = {
  listening: { b2: 24, c1: 38, c2: 50 },
  reading: { b2: 28, c1: 40, c2: 50 },
  writing: { b2: 37, c1: 44, c2: 50 },
  speaking: { b2: 37, c1: 44, c2: 50 },
};

/** Thời gian làm trọn bài, tính bằng phút. */
export const SECTION_MINUTES: Record<AptisSkill, number> = {
  core: 25,
  reading: 60,
  listening: 30,
  writing: 45,
  speaking: 12,
};

/** Số phần của mỗi bài, dùng để biết đã luyện đủ phần hay chưa. */
export const SKILL_PARTS: Record<AptisSkill, { key: string; titleVi: string }[]> = {
  core: [
    { key: 'p1', titleVi: 'Ngữ pháp' },
    { key: 'p2', titleVi: 'Từ vựng' },
  ],
  reading: [
    { key: 'p1', titleVi: 'Ý kiến bốn người' },
    { key: 'p2', titleVi: 'Chọn tiêu đề đoạn' },
    { key: 'p3', titleVi: 'Điền từ vào bài' },
    { key: 'p4', titleVi: 'Hai bài cùng chủ đề' },
  ],
  listening: [
    { key: 'p1', titleVi: 'Năm đoạn ngắn' },
    { key: 'p2', titleVi: 'Ba bài nói' },
    { key: 'p3', titleVi: 'Ai nói ý này' },
    { key: 'p4', titleVi: 'Hoàn thành bảng' },
  ],
  writing: [
    { key: 'p1', titleVi: 'Trò chuyện nhóm' },
    { key: 'p2', titleVi: 'Email trang trọng' },
    { key: 'p3', titleVi: 'Bài báo cho website' },
  ],
  speaking: [
    { key: 'p1', titleVi: 'So sánh hai ảnh' },
    { key: 'p2', titleVi: 'Chủ đề trừu tượng' },
    { key: 'p3', titleVi: 'Trình bày hai phía' },
  ],
};

/** Đề mẫu miễn phí của Hội đồng Anh cho bản Advanced, kèm đáp án và bài mẫu. */
const PRACTICE = 'https://admin.testreach.com/rest/auth-service/v1/deeplinks/';
const KEYS = 'https://www.britishcouncil.org/sites/default/files/aptis_advanced_-_practice_test_answer_key_';
export const OFFICIAL_TESTS: Record<AptisSkill, { testUrl: string; keyUrl: string }> = {
  core: { testUrl: `${PRACTICE}987654789520/practice`, keyUrl: `${KEYS}grammar_and_vocabulary_0.pdf` },
  listening: { testUrl: `${PRACTICE}987654789519/practice`, keyUrl: `${KEYS}listening.pdf` },
  reading: { testUrl: `${PRACTICE}987654789521/practice`, keyUrl: `${KEYS}reading.pdf` },
  speaking: { testUrl: `${PRACTICE}987654789518/practice`, keyUrl: `${KEYS}speaking.pdf` },
  writing: { testUrl: `${PRACTICE}987654789522/practice`, keyUrl: `${KEYS}writing.pdf` },
};
