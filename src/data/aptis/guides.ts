import type { AptisGuide } from '../../types/aptis';

/** Cách làm từng phần Viết và Nói để đạt C1. Mô tả mức điểm diễn đạt lại từ thang chấm của Hội đồng Anh. */
export const GUIDES: Record<string, AptisGuide> = {
  'writing-1': {
    id: 'writing-1',
    title: 'Trò chuyện nhóm: ba câu trả lời, mỗi câu 30–40 từ',
    specVi: 'Khoảng 10 phút. Chấm 0–5; mức cao nhất là 5, tương ứng B2 trở lên, nên phần này cần đủ và sạch lỗi.',
    stepsVi: [
      'Trả lời thẳng câu hỏi ngay trong câu đầu tiên.',
      'Thêm một lý do hoặc một chi tiết cụ thể của riêng mình.',
      'Thêm một ý trái chiều hoặc một ví dụ cho đủ 30 từ.',
      'Đọc lại lỗi thì và lỗi số ít, số nhiều trước khi sang tin nhắn sau.',
    ],
    c1Vi: [
      'Cả ba câu đều đúng chủ đề. Bỏ trống một câu là mất hơn một bậc điểm.',
      'Viết thành câu hoàn chỉnh, giọng thân mật, được viết tắt.',
    ],
    phrases: [
      { labelVi: 'Nêu sở thích', items: ['I have a weakness for…', 'What draws me to it is…', 'I would much rather…'] },
      { labelVi: 'Thêm ý trái chiều', items: ['That said,…', 'to be honest', 'on the whole', 'It depends on…'] },
      { labelVi: 'Gợi ý', items: ['How about…?', 'Perhaps we could…', 'It might be worth…'] },
    ],
    avoidVi: ['Trả lời bằng một cụm từ.', 'Viết quá 45 từ rồi thiếu giờ cho phần 2 và 3.', 'Lặp lại nguyên câu hỏi.'],
  },
  'writing-2': {
    id: 'writing-2',
    title: 'Email trang trọng: 120–150 từ, dùng hết các ghi chú',
    specVi: 'Khoảng 15 phút. Chấm 0–6; C1 là 5. Đây là phần duy nhất chấm cả văn phong.',
    stepsVi: [
      'Đánh số các ghi chú, mỗi ghi chú sẽ là một đoạn.',
      'Đoạn mở: cảm ơn email và nói mục đích viết thư trong một, hai câu.',
      'Mỗi đoạn thân: nêu ý theo ghi chú, một lý do, một chi tiết tự nghĩ ra.',
      'Kết: câu chờ phản hồi, rồi "Yours sincerely" nếu biết tên, "Yours faithfully" nếu không.',
      'Ba phút cuối: đếm từ, bỏ viết tắt, tìm chữ "and" và "so" bị lặp.',
    ],
    c1Vi: [
      'Trả lời đủ mọi ghi chú và văn phong trang trọng từ đầu tới cuối.',
      'Nhiều cấu trúc phức tạp dùng đúng, chỉ còn lỗi nhỏ.',
      'Vốn từ rộng, đôi chỗ chưa tự nhiên vẫn được chấp nhận.',
      'Nhiều kiểu liên kết câu khác nhau, không chỉ "and", "but", "so".',
    ],
    phrases: [
      { labelVi: 'Mở thư', items: ['I am writing in response to your recent email regarding…', 'Thank you for informing me about…', 'While I appreciate that…, I…'] },
      { labelVi: 'Phàn nàn, từ chối', items: ['I was disappointed to learn that…', '…strikes me as…', 'I am afraid that… is not acceptable.', 'I am not in a position to…'] },
      { labelVi: 'Đề nghị, hỏi', items: ['I would be grateful if you could…', 'I wonder whether it would be possible to…', 'Might I suggest + V-ing', 'Could you please clarify…'] },
      { labelVi: 'Cấu trúc nâng điểm', items: ['Should you require…', 'Were the council to consider…', 'Having followed your work…', '…, many of whom…', 'It was… that persuaded us…'] },
      { labelVi: 'Kết thư', items: ['I look forward to hearing from you.', 'Please do not hesitate to contact me should you require any further details.'] },
    ],
    avoidVi: ['I’m, don’t, can’t và dấu chấm than.', '"I want you to…", "Hi", "Thanks a lot".', 'Quên một ghi chú: mất điểm nhiều hơn mọi lỗi ngữ pháp.'],
  },
  'writing-3': {
    id: 'writing-3',
    title: 'Bài báo cho website: 180–220 từ, đủ thông tin và cuốn hút',
    specVi: 'Khoảng 20 phút. Chấm 0–6; C1 là 5 (đủ thông tin, phần lớn là chữ của mình), C2 thêm yêu cầu cuốn hút.',
    stepsVi: [
      'Hai phút lập dàn ý: mỗi nhóm ghi chú một đoạn, thường là bốn đoạn.',
      'Đặt tiêu đề là câu hỏi hoặc hình ảnh gây tò mò.',
      'Câu đầu nói thẳng với người đọc hoặc vẽ một cảnh cụ thể.',
      'Với mỗi ghi chú: diễn đạt lại bằng từ khác, rồi thêm một chi tiết hoặc hệ quả.',
      'Kết bằng một hình ảnh hoặc lời nhắn, không tóm tắt lại các ý.',
    ],
    c1Vi: [
      'Bài đúng thể loại: có tiêu đề, có giọng người viết, chia đoạn rõ.',
      'Không chép ghi chú. Chữ của đề còn nguyên quá ba từ liền là nên sửa.',
      'Ngữ pháp phức tạp đa dạng: mệnh đề quan hệ, phân từ, đảo ngữ, câu chẻ.',
      'Câu chuyển đoạn dẫn ý, không chỉ là "Firstly, Secondly".',
    ],
    phrases: [
      { labelVi: 'Mở bài', items: ['When was the last time you…?', 'Imagine stepping into…', 'Walk into almost any…, and you will…'] },
      { labelVi: 'Chuyển ý', items: ['It is not difficult to see why.', 'Yet the picture is not entirely rosy.', 'That is not to say that…', 'None of this comes easily, of course.'] },
      { labelVi: 'Nhấn mạnh', items: ['Not only… but also…', 'Nor is it only… that…', 'Only once… do/does/did…', 'What matters most is…'] },
      { labelVi: 'Lời khuyên, kết bài', items: ['Those who succeed tend to…', '…goes a long way towards…', 'After all,…', 'You may discover that…'] },
    ],
    avoidVi: ['Viết như bài luận ("In this essay I will…").', 'Nối bốn ý bằng "Moreover" liên tiếp.', 'Dưới 180 từ: giám khảo khó cho mức cao dù câu chữ tốt.'],
  },
  'speaking-1': {
    id: 'speaking-1',
    title: 'So sánh hai ảnh: ba câu, mỗi câu 45 giây',
    specVi: 'Không có thời gian chuẩn bị. Chấm 0–5; mức cao nhất là 5, tương ứng B2 trở lên.',
    stepsVi: [
      'Câu 1: nêu điểm chung của hai ảnh, tả ảnh một, rồi "by contrast" sang ảnh hai.',
      'Thêm một suy đoán cho mỗi ảnh: họ là ai, đang cảm thấy gì.',
      'Câu 2 và 3: trả lời ngay, một lý do, một ví dụ, một ý trái chiều.',
      'Nói tới khi hết giờ. Còn giây trống thì thêm "Another thing is that…".',
    ],
    c1Vi: ['Trả lời đúng câu hỏi ở cả ba câu.', 'Nói đủ 40 giây trở lên, ngắt ở cuối ý chứ không giữa cụm từ.'],
    phrases: [
      { labelVi: 'So sánh', items: ['Both pictures show…, although…', 'What these pictures have in common is…', 'In the first one…, whereas in the second…', 'by contrast'] },
      { labelVi: 'Suy đoán', items: ['They seem to be…', 'Judging by…, it must be…', 'I imagine…', 'They might well be…'] },
      { labelVi: 'Câu giờ tự nhiên', items: ['That’s an interesting question.', 'Let me think about that for a second.', 'It’s harder to tell, because…'] },
    ],
    avoidVi: ['Liệt kê "I can see… I can see… I can see…".', 'Tả ảnh mà quên so sánh.', 'Im lặng khi bí từ: hãy diễn đạt vòng.'],
  },
  'speaking-2': {
    id: 'speaking-2',
    title: 'Chủ đề trừu tượng: ba câu hỏi, một bài nói 2 phút',
    specVi: 'Chuẩn bị 1 phút, được ghi chú. Chấm 0–6; C1 là 5.',
    stepsVi: [
      'Một phút chuẩn bị: chọn MỘT câu chuyện, ghi 3 từ khóa cho mỗi câu hỏi.',
      'Câu 1 (khoảng 40 giây): khi nào, với ai, chuyện gì. Dùng quá khứ hoàn thành và "would".',
      'Câu 2 (khoảng 35 giây): cảm xúc lúc đầu, bước ngoặt, cảm xúc sau.',
      'Câu 3 (khoảng 45 giây): khái quát ra xã hội, một ví dụ, một câu kết.',
      'Trả lời cả ba câu theo thứ tự, không cần đọc lại câu hỏi.',
    ],
    c1Vi: [
      'Đủ cả ba câu hỏi, đúng chủ đề.',
      'Nhiều cấu trúc phức tạp dùng đúng; lỗi nhỏ không làm người nghe hiểu sai.',
      'Phát âm rõ ràng, dễ hiểu; giọng Việt không bị trừ điểm nếu người nghe không phải cố.',
      'Có nói lại, sửa lại một chút nhưng mạch nói không bị đứt.',
    ],
    phrases: [
      { labelVi: 'Vào chuyện', items: ['The occasion that comes to mind is…', 'A few years ago, I was asked to…', 'Until then, I had…'] },
      { labelVi: 'Cảm xúc và bước ngoặt', items: ['I have to admit that…', 'To begin with… Gradually, though,…', 'The turning point came when…', 'It dawned on me that…'] },
      { labelVi: 'Khái quát', items: ['As for why…, I think…', 'We tend to…', 'not so much A as B', 'The irony is that…', 'Having said that,…'] },
    ],
    avoidVi: ['Chỉ kể chuyện, quên câu hỏi 3.', 'Dừng ở giây 80.', 'Học thuộc cả bài: giám khảo nhận ra ngay khi đề hơi khác.'],
  },
  'speaking-3': {
    id: 'speaking-3',
    title: 'Trình bày hai phía 1 phút 30, rồi trả lời thêm 45 giây',
    specVi: 'Chuẩn bị 1 phút, chọn ít nhất hai ý mỗi bên. Phần 3 và 4 chấm chung 0–6; C1 là 5.',
    stepsVi: [
      'Khoanh hai ý mỗi bên mà mình có sẵn ví dụ, đừng chọn ý hay mà bí lời.',
      'Mở: chào người nghe, nêu chủ đề (10 giây).',
      'Phía ủng hộ: hai ý, mỗi ý một lý do (30 giây).',
      'Phía phản đối: "There are, however…", hai ý (30 giây).',
      'Kết: cân nhắc hai bên, nêu ý kiến có điều kiện, cảm ơn (20 giây).',
      'Câu hỏi thêm: nêu ý chính ngay câu đầu rồi mới giải thích.',
    ],
    c1Vi: [
      'Hai phía cân bằng, mỗi ý đều có lý do chứ không chỉ đọc lại gạch đầu dòng.',
      'Nói với một nhóm người: có chào, có dẫn dắt, có kết.',
      'Ngữ pháp, từ vựng và liên kết đa dạng như phần 2.',
    ],
    phrases: [
      { labelVi: 'Mở đầu', items: ['Good morning, everyone. Today I would like to look at whether…', 'I will start with the case in favour.'] },
      { labelVi: 'Phát triển ý', items: ['First and foremost,…', 'Closely linked to that is…', 'Those in favour point out that…', 'Beyond that,…'] },
      { labelVi: 'Sang phía kia', items: ['There are, however, some serious objections.', 'On the other side of the argument,…', 'The opposing arguments deserve to be heard as well.'] },
      { labelVi: 'Kết luận', items: ['Weighing up both sides,…', 'On balance,…', '…is justified provided that…', 'I would be happy to take any questions.'] },
    ],
    avoidVi: ['Chỉ nói một phía.', 'Nhồi cả tám ý.', 'Đọc nguyên văn các ý trong đề.'],
  },
};

/** Bảng mức điểm phần 0–6 (Viết 2, 3 và Nói 2, 3+4). Phần 1 chỉ chấm tới 5. */
export function bandLabel(score: number, max: number): string {
  const s = Math.round(score);
  if (max === 5) return s >= 5 ? 'B2 trở lên' : 'Dưới B2';
  return ['Dưới B1', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1', 'C2'][Math.max(0, Math.min(6, s))];
}
