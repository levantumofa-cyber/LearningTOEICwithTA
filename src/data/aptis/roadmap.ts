import type { AptisStudyDay } from '../../types/aptis';
import { EXAM, OFFICIAL_TESTS } from './exam';

export const REGISTER_TASK_ID = 'ap1-reg';

/**
 * 18 buổi học. Ba buổi đầu đo trình độ, rồi dồn sức cho Viết và Nói (hai kỹ năng cần điểm cao nhất để đạt C1),
 * sau đó là đề thứ hai, đề mẫu chính thức và buổi ôn cuối. Mỗi việc có nút mở thẳng phần cần luyện.
 */
export const APTIS_DAYS: AptisStudyDay[] = [
  {
    day: 1,
    title: 'Đo trình độ: Nghe và Ngữ pháp',
    minutes: 70,
    tipVi: 'Làm liền mạch, đeo tai nghe, không tra từ. Điểm hôm nay chỉ để biết bắt đầu từ đâu.',
    tasks: [
      { id: 'ap1-reg', text: 'Đăng ký ngày thi (phải trước ngày thi ít nhất 11 ngày)', action: { type: 'link', url: EXAM.registerUrl }, actionLabel: 'Mở trang đăng ký' },
      { id: 'ap1-lis', text: 'Làm bài Nghe Đề 1 (30 phút)', action: { type: 'tests', skill: 'listening', setId: 'a1' }, actionLabel: 'Làm bài Nghe' },
      { id: 'ap1-core', text: 'Làm Ngữ pháp và từ vựng Đề 1 (25 phút)', action: { type: 'tests', skill: 'core', setId: 'a1' }, actionLabel: 'Làm Ngữ pháp' },
    ],
  },
  {
    day: 2,
    title: 'Đo trình độ: Đọc',
    minutes: 90,
    tipVi: 'Phần 2 và phần 4 tốn giờ nhất. Dành khoảng 10, 20, 10 và 20 phút cho bốn phần.',
    tasks: [
      { id: 'ap2-read', text: 'Làm bài Đọc Đề 1 (60 phút)', action: { type: 'tests', skill: 'reading', setId: 'a1' }, actionLabel: 'Làm bài Đọc' },
      { id: 'ap2-voc', text: 'Học nhóm từ “Nêu ý kiến”', action: { type: 'vocab', category: 'C1: Nêu ý kiến' }, actionLabel: 'Học từ' },
    ],
  },
  {
    day: 3,
    title: 'Đo trình độ: Viết và Nói',
    minutes: 80,
    tipVi: 'Bài đầu tiên thường ngắn hơn yêu cầu. Cứ viết và nói cho đủ, sai cũng được.',
    tasks: [
      { id: 'ap3-wri', text: 'Viết trọn Đề 1 (45 phút)', action: { type: 'writing', full: true, setNo: 1 }, actionLabel: 'Viết trọn bài' },
      { id: 'ap3-spe', text: 'Nói trọn Đề 1 (khoảng 12 phút)', action: { type: 'speaking', full: true, setNo: 1 }, actionLabel: 'Nói trọn bài' },
    ],
  },
  {
    day: 4,
    title: 'Viết phần 2: email trang trọng',
    minutes: 70,
    tipVi: 'Chép tay năm cụm mở thư và đề nghị. Đây là phần dễ lên điểm nhanh nhất.',
    tasks: [
      { id: 'ap4-w2', text: 'Đọc cách làm, viết hai email', action: { type: 'writing', part: 2 }, actionLabel: 'Luyện email' },
      { id: 'ap4-rev', text: 'Viết lại email kém hơn sau khi xem bài mẫu' },
      { id: 'ap4-voc', text: 'Học nhóm từ “Nguyên nhân, kết quả”', action: { type: 'vocab', category: 'C1: Nguyên nhân, kết quả' }, actionLabel: 'Học từ' },
    ],
  },
  {
    day: 5,
    title: 'Nói phần 2: chủ đề trừu tượng',
    minutes: 60,
    tipVi: 'Chuẩn bị sẵn ba câu chuyện của mình (một lần khó khăn, một lần thay đổi, một lần thành công). Hầu hết đề đều dùng lại được.',
    tasks: [
      { id: 'ap5-s2', text: 'Đọc cách làm, nói hai đề, mỗi đề hai lần', action: { type: 'speaking', part: 2 }, actionLabel: 'Luyện nói' },
      { id: 'ap5-story', text: 'Viết từ khóa cho ba câu chuyện của mình' },
    ],
  },
  {
    day: 6,
    title: 'Viết phần 3: bài báo cho website',
    minutes: 80,
    tipVi: 'Tiêu đề và câu mở quyết định giọng bài. Viết ba phương án mở bài rồi chọn một.',
    tasks: [
      { id: 'ap6-w3', text: 'Đọc cách làm, viết hai bài báo', action: { type: 'writing', part: 3 }, actionLabel: 'Luyện bài báo' },
      { id: 'ap6-voc', text: 'Học nhóm từ “Xã hội, môi trường”', action: { type: 'vocab', category: 'C1: Xã hội, môi trường' }, actionLabel: 'Học từ' },
    ],
  },
  {
    day: 7,
    title: 'Nói phần 3 và 4: trình bày hai phía',
    minutes: 60,
    tipVi: 'Thuộc bốn câu khung: mở đầu, sang phía phản đối, cân nhắc, kết. Phần còn lại là ví dụ của mình.',
    tasks: [
      { id: 'ap7-s3', text: 'Đọc cách làm, trình bày hai chủ đề', action: { type: 'speaking', part: 3 }, actionLabel: 'Luyện trình bày' },
      { id: 'ap7-model', text: 'Nghe và nhại lại một bài mẫu' },
    ],
  },
  {
    day: 8,
    title: 'Phần 1 của Viết và Nói',
    minutes: 60,
    tipVi: 'Hai phần này chỉ chấm tới mức B2 trở lên, nên mục tiêu là trọn điểm, sạch lỗi, đủ ý.',
    tasks: [
      { id: 'ap8-w1', text: 'Trả lời hai nhóm trò chuyện', action: { type: 'writing', part: 1 }, actionLabel: 'Luyện trò chuyện' },
      { id: 'ap8-s1', text: 'So sánh hai cặp ảnh', action: { type: 'speaking', part: 1 }, actionLabel: 'Luyện tả ảnh' },
      { id: 'ap8-voc', text: 'Học nhóm từ “Con người, cảm xúc”', action: { type: 'vocab', category: 'C1: Con người, cảm xúc' }, actionLabel: 'Học từ' },
    ],
  },
  {
    day: 9,
    title: 'Đọc Đề 2',
    minutes: 90,
    tipVi: 'So với Đề 1: phần nào vẫn dưới 80% là phần cần luyện thêm.',
    tasks: [
      { id: 'ap9-read', text: 'Làm bài Đọc Đề 2 (60 phút)', action: { type: 'tests', skill: 'reading', setId: 'a2' }, actionLabel: 'Làm bài Đọc' },
      { id: 'ap9-fix', text: 'Ghi lại vì sao sai ở từng câu: chưa hiểu từ, đọc vội hay suy diễn' },
    ],
  },
  {
    day: 10,
    title: 'Nghe và Ngữ pháp Đề 2',
    minutes: 80,
    tipVi: 'Sau khi chấm, nghe lại các đoạn sai và đọc lời thoại theo.',
    tasks: [
      { id: 'ap10-lis', text: 'Làm bài Nghe Đề 2 (30 phút)', action: { type: 'tests', skill: 'listening', setId: 'a2' }, actionLabel: 'Làm bài Nghe' },
      { id: 'ap10-core', text: 'Làm Ngữ pháp và từ vựng Đề 2 (25 phút)', action: { type: 'tests', skill: 'core', setId: 'a2' }, actionLabel: 'Làm Ngữ pháp' },
      { id: 'ap10-voc', text: 'Học nhóm từ “Công việc, tổ chức”', action: { type: 'vocab', category: 'C1: Công việc, tổ chức' }, actionLabel: 'Học từ' },
    ],
  },
  {
    day: 11,
    title: 'Viết trọn bài lần hai',
    minutes: 75,
    tipVi: 'Chia giờ 10, 15 và 20 phút. Phần 1 xong sớm thì chuyển ngay, đừng ngồi sửa.',
    tasks: [
      { id: 'ap11-wri', text: 'Viết trọn Đề 2 (45 phút)', action: { type: 'writing', full: true, setNo: 2 }, actionLabel: 'Viết trọn bài' },
      { id: 'ap11-fix', text: 'Chép lại các lỗi được chỉ ra thành danh sách riêng' },
    ],
  },
  {
    day: 12,
    title: 'Nói trọn bài lần hai',
    minutes: 60,
    tipVi: 'Nghe lại bản ghi của mình: đếm số lần ngắt giữa câu và số lần nói “and”.',
    tasks: [
      { id: 'ap12-spe', text: 'Nói trọn Đề 2', action: { type: 'speaking', full: true, setNo: 2 }, actionLabel: 'Nói trọn bài' },
      { id: 'ap12-again', text: 'Nói lại ngay phần điểm thấp nhất' },
    ],
  },
  {
    day: 13,
    title: 'Đề mẫu chính thức: Ngữ pháp, Đọc, Nghe',
    minutes: 130,
    tipVi: 'Đề của Hội đồng Anh chạy đúng giao diện phòng thi. Làm trên máy tính, đừng làm trên điện thoại.',
    tasks: [
      { id: 'ap13-core', text: 'Ngữ pháp và từ vựng (25 phút)', action: { type: 'link', url: OFFICIAL_TESTS.core.testUrl }, actionLabel: 'Mở đề mẫu' },
      { id: 'ap13-read', text: 'Đọc (60 phút)', action: { type: 'link', url: OFFICIAL_TESTS.reading.testUrl }, actionLabel: 'Mở đề mẫu' },
      { id: 'ap13-lis', text: 'Nghe (30 phút)', action: { type: 'link', url: OFFICIAL_TESTS.listening.testUrl }, actionLabel: 'Mở đề mẫu' },
    ],
  },
  {
    day: 14,
    title: 'Đề mẫu chính thức: Viết và Nói',
    minutes: 90,
    tipVi: 'Đáp án chính thức có bài mẫu kèm nhận xét của giám khảo: đọc kỹ bài được mức C1.',
    tasks: [
      { id: 'ap14-wri', text: 'Viết (45 phút), rồi so với bài mẫu', action: { type: 'link', url: OFFICIAL_TESTS.writing.testUrl }, actionLabel: 'Mở đề mẫu' },
      { id: 'ap14-spe', text: 'Nói (12 phút), rồi so với bài mẫu', action: { type: 'link', url: OFFICIAL_TESTS.speaking.testUrl }, actionLabel: 'Mở đề mẫu' },
    ],
  },
  {
    day: 15,
    title: 'Vá kỹ năng yếu nhất',
    minutes: 75,
    tipVi: 'Nhìn bảng bốn kỹ năng ở trang chính, chọn kỹ năng cách vạch C1 xa nhất.',
    tasks: [
      { id: 'ap15-weak', text: 'Làm lại các phần điểm thấp nhất của kỹ năng đó' },
      { id: 'ap15-voc', text: 'Ôn các thẻ từ đến hạn', action: { type: 'vocab' }, actionLabel: 'Ôn từ' },
    ],
  },
  {
    day: 16,
    title: 'Đề mới: Viết phần 2, 3 và Nói phần 2, 3',
    minutes: 90,
    tipVi: 'Dùng ít nhất năm từ trong thẻ từ C1. Từ chưa từng viết ra thì vào phòng thi sẽ không nhớ.',
    tasks: [
      { id: 'ap16-w', text: 'Một email và một bài báo chưa làm', action: { type: 'writing', part: 2 }, actionLabel: 'Luyện viết' },
      { id: 'ap16-s', text: 'Một chủ đề phần 2 và một bài trình bày chưa làm', action: { type: 'speaking', part: 2 }, actionLabel: 'Luyện nói' },
    ],
  },
  {
    day: 17,
    title: 'Tổng duyệt: Viết và Nói trọn bài',
    minutes: 80,
    tipVi: 'Làm đúng giờ mình sẽ thi. Sau hôm nay không học thêm mẫu câu mới.',
    tasks: [
      { id: 'ap17-wri', text: 'Viết trọn Đề 3', action: { type: 'writing', full: true, setNo: 3 }, actionLabel: 'Viết trọn bài' },
      { id: 'ap17-spe', text: 'Nói trọn Đề 3', action: { type: 'speaking', full: true, setNo: 3 }, actionLabel: 'Nói trọn bài' },
    ],
  },
  {
    day: 18,
    title: 'Ôn nhẹ và chuẩn bị giấy tờ',
    minutes: 30,
    tipVi: 'Ngủ đủ quan trọng hơn làm thêm một đề. Bài thi kéo dài khoảng ba tiếng, không có giờ nghỉ.',
    tasks: [
      { id: 'ap18-phr', text: 'Đọc lại các cụm từ khung của Viết và Nói' },
      { id: 'ap18-id', text: 'Chuẩn bị bản gốc CCCD hoặc hộ chiếu đã dùng khi đăng ký' },
      { id: 'ap18-way', text: 'Xem lại giờ thi và đường tới điểm thi' },
    ],
  },
];
