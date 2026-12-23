/**
 * Nguồn đề TOEIC chính thức / hợp pháp để làm trên trang gốc.
 * App không chép đề ETS hay đề của trang khác (có bản quyền); chỉ dẫn liên kết.
 * Kiểm tra lại liên kết: 19/12/2026.
 */
export interface OfficialSource {
  id: string;
  name: string;
  url: string;
  badge: string;
  badgeTone: 'brand' | 'amber' | 'neutral';
  descriptionVi: string;
  howToVi: string;
}

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    id: 'ets-sample-test',
    name: 'ETS — Đề mẫu TOEIC Listening & Reading',
    url: 'https://www.ets.org/toeic/test-takers/listening-reading/prepare/sample-test.html',
    badge: 'ETS chính thức • Miễn phí',
    badgeTone: 'brand',
    descriptionVi:
      'Trang tài liệu ôn thi của chính ETS (đơn vị ra đề TOEIC): tải miễn phí file PDF "TOEIC Listening and Reading Sample Tests" và cẩm nang thí sinh (Examinee Handbook).',
    howToVi: 'Tải PDF đề mẫu, làm thử để quen cách trình bày đề thật; đối chiếu đáp án ở cuối file.',
  },
  {
    id: 'iig-vietnam',
    name: 'IIG Việt Nam — Thông tin kỳ thi TOEIC',
    url: 'https://iigvietnam.com/toeic-test/',
    badge: 'Tổ chức thi tại Việt Nam',
    badgeTone: 'brand',
    descriptionVi:
      'Đơn vị tổ chức thi TOEIC tại Việt Nam: cấu trúc đề, cách tính điểm, đăng ký thi, cẩm nang thí sinh và khóa học chính thức (TOEIC Official Learning and Preparation Course).',
    howToVi: 'Xem lại quy định phòng thi, giấy tờ cần mang và địa điểm trước ngày thi.',
  },
  {
    id: 'tieng-anh-moi-ngay',
    name: 'Tiếng Anh Mỗi Ngày — Thi thử TOEIC online',
    url: 'https://tienganhmoingay.com/de-thi-toeic/thi-thu-toeic-online/',
    badge: 'Đề online • Cần tài khoản',
    badgeTone: 'amber',
    descriptionVi:
      'Kho đề thi thử TOEIC online của Tiếng Anh Mỗi Ngày, tách riêng phần Nghe và Đọc, có chấm điểm. Đây là đề do trang biên soạn, không phải đề ETS.',
    howToVi: 'Tạo tài khoản miễn phí bằng e-mail rồi làm trực tiếp trên trang của họ.',
  },
];

/** Tóm tắt xu hướng ra đề gần đây đã đưa vào Đề Xu Hướng 2026 #1 (tổng hợp từ các bài review công khai, không chính thức). */
export const TREND_2026_POINTS: string[] = [
  'Part 1: bẫy "is/are being + V3" với tranh không có người, phân biệt với "have been + V3".',
  'Part 2: khoảng 40% câu trả lời gián tiếp hoặc hỏi ngược; phương án lặp từ, đồng âm là bẫy.',
  'Part 3–4: hội thoại 3 người, giọng Anh – Úc nhiều hơn, câu hỏi hàm ý và câu hỏi bảng biểu.',
  'Part 5: ít ngữ pháp thuần, tăng câu collocation (economical / economic, take effect, meet a deadline…).',
  'Part 6: câu điền câu dựa vào đại từ (it, them) và từ nối (However, Therefore).',
  'Part 7: paraphrase dày đặc, chat nhóm nhiều người, đoạn ba đối chiếu phiếu đặt hàng – e-mail – hóa đơn điều chỉnh.',
  'Review tháng 11–12/2026 (đề #2, #3): Part 1 có kho hàng, thiết bị bày trên bàn, ghế "occupied"; Part 2 câu khó đặt sớm (khoảng câu 10–11); Part 5 có đảo ngữ Should/Had và although/despite; chủ đề đánh giá hiệu suất, ngân sách cuối năm, hoàn tiền công tác phí.',
];
