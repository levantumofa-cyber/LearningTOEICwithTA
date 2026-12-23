import type { AppState, Question, QuestionGroup, ToeicPart, TrapType, VocabCard } from '../types/toeic';
import { computePartStats } from './scoring';
import { isReservedForMock } from './reservedTests';
import { balanceBank } from './answerBalance';

export type AiGeneratorPart = 'auto' | 2 | 3 | 4 | 5 | 6 | 7 | '7-double' | '7-triple';

export interface TrapSummary {
  trapType: TrapType;
  count: number;
  adviceVi: string;
}

export interface LearnerAiProfile {
  latestScore: number | null;
  unmasteredCount: number;
  recommendedFocusPart: ToeicPart;
  topTraps: TrapSummary[];
  dailyRecommendationVi: string;
}

const TRAP_ADVICE_MAP: Record<TrapType, string> = {
  'Similar Sound': 'Gặp từ phát âm giống câu hỏi ở Part 2 thì cảnh giác cao độ — 80% là bẫy đánh lạc hướng.',
  'Indirect Answer': 'Đừng tìm Yes/No máy móc ở Part 2; hãy ưu tiên câu nêu lý do, hành động thay thế hoặc "chưa kiểm tra".',
  'Distractor Detail': 'Chi tiết có thật trong bài nhưng sai đối tượng, sai thời điểm hoặc sai câu hỏi — luôn bám sát từ để hỏi.',
  Inference: 'Tập suy luận ngữ cảnh ngầm (người nói là ai, hàm ý câu chat) dựa vào 2 câu đầu và mạch tình huống.',
  Paraphrase: 'Tăng vốn từ đồng nghĩa (ví dụ: backordered = out of stock, eliminate = remove) để bắt kịp cách diễn đạt lại.',
  'Word Form': 'Nhìn 4 đáp án cùng gốc từ: chỉ soi danh/tính/trạng/động quanh chỗ trống trong dưới 5 giây.',
  'Grammar & Tense': 'Ôn chắc mốc thời gian (By the time + Hiện tại đơn -> Tương lai hoàn thành), đảo ngữ điều kiện và giả định thức.',
  'Connector / Preposition': 'Phân biệt rạch ròi Giới từ (+ cụm N: despite, notwithstanding, due to) vs Liên từ (+ S + V: although, provided that).',
  Collocation: 'Học nguyên cụm cố định (comply with, subject to, accountable for, at your earliest convenience).',
  'Sentence Insertion': 'Luôn đọc cả câu TRƯỚC và câu NGAY SAU chỗ trống ở Part 6 để khớp đại từ và mạch logic.',
  'Cross-Reference': 'Khi thấy bảng biểu Part 3/4 hoặc đoạn kép Part 7, bắt buộc đối chiếu chéo ít nhất 2 dữ kiện (ngày, giá, điều kiện).',
  'NOT / Detail': 'Với câu hỏi NOT, gạch loại trừ từng ý đúng xuất hiện trong bài thay vì đoán theo trí nhớ.',
};

export const LOCAL_ADAPTIVE_BANK: Question[] = balanceBank([
  {
    id: 'ai-local-p2-1',
    testId: 'ai-generated',
    part: 2,
    number: 101,
    audioLines: [
      { speaker: 'Man', accent: 'US', text: 'Has the IT department migrated the payroll records to the new cloud server yet?' },
      { speaker: 'Woman', accent: 'US', text: 'A: They’re running the final transfer tonight after six.' },
      { speaker: 'Woman', accent: 'US', text: 'B: Yes, the payroll is paid on the last Friday of every month.' },
      { speaker: 'Woman', accent: 'US', text: 'C: In the server room down the hall.' },
    ],
    prompt: 'Has the IT department migrated the payroll records to the new cloud server yet?',
    options: [
      'They’re running the final transfer tonight after six.',
      'Yes, the payroll is paid on the last Friday of every month.',
      'In the server room down the hall.',
    ],
    correctIndex: 0,
    trapType: 'Indirect Answer',
    trapNoteVi: 'Câu B lặp từ "payroll", câu C lặp từ "server" để bẫy địa điểm. Câu A trả lời gián tiếp: tối nay sau 6 giờ mới chuyển xong.',
    explanationVi: 'Thay vì trả lời Yes/No trực tiếp, người nói cho biết thời điểm quá trình chuyển dữ liệu sẽ diễn ra ("tối nay sau 6 giờ").',
    keyVocab: [{ term: 'migrate records', meaningVi: 'chuyển dữ liệu sang hệ thống mới' }],
  },
  {
    id: 'ai-local-p2-2',
    testId: 'ai-generated',
    part: 2,
    number: 102,
    audioLines: [
      { speaker: 'Woman', accent: 'UK', text: 'Why are we switching courier services for our international shipments?' },
      { speaker: 'Man', accent: 'US', text: 'A: By air freight next Tuesday.' },
      { speaker: 'Man', accent: 'US', text: 'B: Our previous vendor missed three customs deadlines last month.' },
      { speaker: 'Man', accent: 'US', text: 'C: Yes, the switch is near the entrance.' },
    ],
    prompt: 'Why are we switching courier services for our international shipments?',
    options: [
      'By air freight next Tuesday.',
      'Our previous vendor missed three customs deadlines last month.',
      'Yes, the switch is near the entrance.',
    ],
    correctIndex: 1,
    trapType: 'Similar Sound',
    trapNoteVi: 'Câu C bẫy đa nghĩa "switch" (đổi nhà cung cấp vs công tắc đèn). Câu B nêu lý do không cần dùng "Because".',
    explanationVi: 'Lý do đổi đơn vị chuyển phát: nhà cung cấp cũ bị trễ hạn thông quan tới ba lần trong tháng trước.',
    keyVocab: [{ term: 'customs deadline', meaningVi: 'hạn chót thông quan' }],
  },
  {
    id: 'ai-local-p2-3',
    testId: 'ai-generated',
    part: 2,
    number: 103,
    audioLines: [
      { speaker: 'Man', accent: 'AU', text: 'Would you like me to reserve a larger conference room for the vendor briefing?' },
      { speaker: 'Woman', accent: 'US', text: 'A: Only four representatives confirmed they’re coming.' },
      { speaker: 'Woman', accent: 'US', text: 'B: The conference was very informative.' },
      { speaker: 'Woman', accent: 'US', text: 'C: Yes, I reserved a hotel room yesterday.' },
    ],
    prompt: 'Would you like me to reserve a larger conference room for the vendor briefing?',
    options: [
      'Only four representatives confirmed they’re coming.',
      'The conference was very informative.',
      'Yes, I reserved a hotel room yesterday.',
    ],
    correctIndex: 0,
    trapType: 'Indirect Answer',
    trapNoteVi: 'Từ chối khéo bằng dữ kiện thực tế: chỉ có 4 người xác nhận tham dự nên không cần phòng lớn hơn.',
    explanationVi: 'Câu A hàm ý "Không cần đâu, chỉ có 4 đại diện xác nhận tham gia thôi." Câu B và C lặp từ "conference / reserved".',
    keyVocab: [{ term: 'vendor briefing', meaningVi: 'buổi họp phổ biến thông tin cho nhà cung cấp' }],
  },
  {
    id: 'ai-local-p2-4',
    testId: 'ai-generated',
    part: 2,
    number: 104,
    audioLines: [
      { speaker: 'Woman', accent: 'US', text: 'Who has the passcode for the downstairs storage vault?' },
      { speaker: 'Man', accent: 'UK', text: 'A: Let me ask the building supervisor.' },
      { speaker: 'Man', accent: 'UK', text: 'B: We stored the winter brochures inside.' },
      { speaker: 'Man', accent: 'UK', text: 'C: You passed the certification exam.' },
    ],
    prompt: 'Who has the passcode for the downstairs storage vault?',
    options: [
      'Let me ask the building supervisor.',
      'We stored the winter brochures inside.',
      'You passed the certification exam.',
    ],
    correctIndex: 0,
    trapType: 'Similar Sound',
    trapNoteVi: 'Câu B lặp "store/stored", câu C bẫy âm "passcode – passed". Câu A là dạng phản hồi "Tôi không rõ, để tôi hỏi người phụ trách".',
    explanationVi: 'Phản hồi gián tiếp rất hay gặp với câu hỏi Who: người nghe không giữ mật khẩu nên đề nghị hỏi quản lý tòa nhà.',
    keyVocab: [{ term: 'storage vault', meaningVi: 'kho lưu trữ bảo mật' }],
  },
  {
    id: 'ai-local-p5-1',
    testId: 'ai-generated',
    part: 5,
    number: 105,
    prompt: '_______ the unexpected surge in raw aluminum prices, our manufacturing division maintained its quarterly profit target.',
    options: ['Notwithstanding', 'Although', 'Whereas', 'Even if'],
    correctIndex: 0,
    trapType: 'Connector / Preposition',
    trapNoteVi: 'Sau chỗ trống chỉ là cụm danh từ ("the unexpected surge...") -> bắt buộc dùng giới từ nhượng bộ "Notwithstanding" (= Despite).',
    explanationVi: 'Notwithstanding + cụm danh từ mang nghĩa "Mặc dù / Bất chấp"; các từ còn lại là liên từ cần mệnh đề S + V.',
    keyVocab: [{ term: 'notwithstanding', meaningVi: 'bất chấp, mặc dù' }],
  },
  {
    id: 'ai-local-p5-2',
    testId: 'ai-generated',
    part: 5,
    number: 106,
    prompt: 'The compliance committee recommended that every branch auditor _______ a refresher course on data privacy.',
    options: ['complete', 'completes', 'completed', 'completing'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: 'Giả định thức (Subjunctive): "recommend that + S + V(nguyên thể không to)", bất chấp chủ ngữ số ít "every branch auditor".',
    explanationVi: 'Sau động từ "recommended that", động từ chia nguyên thể bỏ "to" -> complete.',
    keyVocab: [{ term: 'refresher course', meaningVi: 'khóa ôn tập cập nhật kiến thức' }],
  },
  {
    id: 'ai-local-p5-3',
    testId: 'ai-generated',
    part: 5,
    number: 107,
    prompt: 'All software reimbursements are _______ to receipts being uploaded within ten calendar days of purchase.',
    options: ['subject', 'eligible', 'reliable', 'dedicated'],
    correctIndex: 0,
    trapType: 'Collocation',
    trapNoteVi: 'Cụm cố định: "be subject to + V-ing/N" (phụ thuộc vào / chịu điều kiện là). "eligible" đi với "for".',
    explanationVi: 'Khoản hoàn tiền phần mềm phụ thuộc vào điều kiện hóa đơn được tải lên trong 10 ngày -> subject to.',
    keyVocab: [{ term: 'be subject to', meaningVi: 'phụ thuộc vào điều kiện' }],
  },
  {
    id: 'ai-local-p5-4',
    testId: 'ai-generated',
    part: 5,
    number: 108,
    prompt: '_______ had the updated train timetable been posted online than commuters began booking holiday seats.',
    options: ['No sooner', 'Hardly', 'Scarcely', 'Not only'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: 'Quan sát từ nối ở vế sau là "THAN commuters began..." -> chỉ có "No sooner ... than" mới đi với "than" (Hardly/Scarcely đi với when).',
    explanationVi: 'Đảo ngữ "No sooner + had + S + V3 + than + S + V2" = vừa mới... thì đã...',
    keyVocab: [{ term: 'commuter', meaningVi: 'người đi lại hằng ngày bằng tàu/xe' }],
  },
  {
    id: 'ai-local-p5-5',
    testId: 'ai-generated',
    part: 5,
    number: 109,
    prompt: 'Installing automated packaging sensors led to _______ reductions in material waste across all three plants.',
    options: ['considerable', 'considerate', 'considerably', 'consideration'],
    correctIndex: 0,
    trapType: 'Word Form',
    trapNoteVi: 'Bẫy nghĩa đôi tính từ: "considerable" = đáng kể (dùng cho số lượng/mức độ); "considerate" = ân cần, chu đáo (dùng cho người).',
    explanationVi: 'Trước danh từ "reductions" (sự cắt giảm) cần tính từ chỉ mức độ lớn -> considerable.',
    keyVocab: [{ term: 'considerable', meaningVi: 'đáng kể, lớn' }],
  },
  {
    id: 'ai-local-p5-6',
    testId: 'ai-generated',
    part: 5,
    number: 110,
    prompt: '_______ in downtown Vancouver for over two decades, Pacific Maritime Law serves logistics clients nationwide.',
    options: ['Based', 'Basing', 'To base', 'Having base'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: 'Rút gọn mệnh đề bị động đồng chủ ngữ: công ty ĐƯỢC ĐẶT trụ sở tại Vancouver ("is based in...") -> dùng V3 "Based".',
    explanationVi: 'Cụm phân từ quá khứ "Based in..." mô tả nơi đặt trụ sở của chủ ngữ Pacific Maritime Law.',
    keyVocab: [{ term: 'based in', meaningVi: 'đặt trụ sở tại' }],
  },
  {
    id: 'ai-local-p5-7',
    testId: 'ai-generated',
    part: 5,
    number: 111,
    prompt: 'Our customer care team strives to resolve warranty inquiries _______ forty-eight hours of ticket submission.',
    options: ['within', 'throughout', 'beyond', 'despite'],
    correctIndex: 0,
    trapType: 'Connector / Preposition',
    trapNoteVi: 'Chỉ hạn mức thời gian ("trong vòng 48 giờ kể từ khi gửi yêu cầu") -> dùng "within".',
    explanationVi: 'within + khoảng thời gian thể hiện mốc thời hạn tối đa cần hoàn tất.',
    keyVocab: [{ term: 'warranty inquiry', meaningVi: 'yêu cầu hỗ trợ bảo hành' }],
  },
  {
    id: 'ai-local-p5-8',
    testId: 'ai-generated',
    part: 5,
    number: 112,
    prompt: '_______ the regional warehouse supervisor require additional forklifts during peak season, please contact Procurement.',
    options: ['Should', 'Were', 'Had', 'If'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: 'Nhìn động từ chính "require" đang ở dạng NGUYÊN THỂ (không chia "requires" dù chủ ngữ là số ít "supervisor") -> dấu hiệu đảo ngữ điều kiện loại 1 "Should + S + V".',
    explanationVi: 'Nếu dùng "If" thì phải là "requires"; động từ nguyên thể "require" khẳng định đầu câu là đảo ngữ "Should".',
    keyVocab: [{ term: 'peak season', meaningVi: 'mùa cao điểm' }],
  },
  {
    id: 'ai-local-p2-5',
    testId: 'ai-generated',
    part: 2,
    number: 113,
    audioLines: [
      { speaker: 'Man', accent: 'US', text: 'Did the vendor include installation costs in their revised quotation?' },
      { speaker: 'Woman', accent: 'US', text: 'A: Let me double-check the itemized breakdown.' },
      { speaker: 'Woman', accent: 'US', text: 'B: Yes, the store is located on the corner of Fifth Avenue.' },
      { speaker: 'Woman', accent: 'US', text: 'C: Every Tuesday at nine o’clock.' },
    ],
    prompt: 'Did the vendor include installation costs in their revised quotation?',
    options: [
      'Let me double-check the itemized breakdown.',
      'Yes, the store is located on the corner of Fifth Avenue.',
      'Every Tuesday at nine o’clock.',
    ],
    correctIndex: 0,
    trapType: 'Indirect Answer',
    trapNoteVi: 'Câu hỏi Yes/No không cần Yes/No mà trả lời tự nhiên: "Để tôi kiểm tra lại bảng kê chi tiết đã."',
    explanationVi: 'Người nghe chưa khẳng định ngay mà nói sẽ kiểm tra lại chi tiết từng mục trong báo giá (A).',
    keyVocab: [{ term: 'itemized breakdown', meaningVi: 'bảng kê chi tiết từng hạng mục' }],
  },
  {
    id: 'ai-local-p2-6',
    testId: 'ai-generated',
    part: 2,
    number: 114,
    audioLines: [
      { speaker: 'Woman', accent: 'UK', text: 'How are the sales trainees adjusting to the new CRM dashboard?' },
      { speaker: 'Man', accent: 'UK', text: 'A: Most of them picked it up within a day or two.' },
      { speaker: 'Man', accent: 'UK', text: 'B: The train arrives at Platform Three in about ten minutes.' },
      { speaker: 'Man', accent: 'UK', text: 'C: Yes, I adjusted the height of my chair this morning.' },
    ],
    prompt: 'How are the sales trainees adjusting to the new CRM dashboard?',
    options: [
      'Most of them picked it up within a day or two.',
      'The train arrives at Platform Three in about ten minutes.',
      'Yes, I adjusted the height of my chair this morning.',
    ],
    correctIndex: 0,
    trapType: 'Similar Sound',
    trapNoteVi: 'Bẫy âm "trainees – train" (B) và lặp từ "adjusting – adjusted" (C).',
    explanationVi: '"pick it up" = học/làm quen rất nhanh -> Phần lớn thực tập sinh đã nắm bắt được chỉ sau một hai ngày (A).',
    keyVocab: [{ term: 'pick up (a skill)', meaningVi: 'học nhanh, nắm bắt nhanh' }],
  },
  {
    id: 'ai-local-p2-7',
    testId: 'ai-generated',
    part: 2,
    number: 115,
    audioLines: [
      { speaker: 'Man', accent: 'AU', text: 'Shouldn’t we notify the building manager before moving the heavy copiers?' },
      { speaker: 'Woman', accent: 'US', text: 'A: Actually, I already sent him an email this morning.' },
      { speaker: 'Woman', accent: 'US', text: 'B: Two copies on colored paper for each of the managers, please.' },
      { speaker: 'Woman', accent: 'US', text: 'C: That suitcase is too heavy for one person to lift alone.' },
    ],
    prompt: 'Shouldn’t we notify the building manager before moving the heavy copiers?',
    options: [
      'Actually, I already sent him an email this morning.',
      'Two copies on colored paper for each of the managers, please.',
      'That suitcase is too heavy for one person to lift alone.',
    ],
    correctIndex: 0,
    trapType: 'Similar Sound',
    trapNoteVi: 'Câu B bẫy từ gốc "copiers – copies"; câu C lặp từ "heavy".',
    explanationVi: 'Người nghe phản hồi rằng mình đã chủ động gửi email báo cho quản lý tòa nhà từ sáng rồi (A).',
    keyVocab: [{ term: 'notify', meaningVi: 'thông báo chính thức cho ai' }],
  },
  {
    id: 'ai-local-p2-8',
    testId: 'ai-generated',
    part: 2,
    number: 116,
    audioLines: [
      { speaker: 'Woman', accent: 'US', text: 'When is the deadline to submit receipts for last week’s trade conference?' },
      { speaker: 'Man', accent: 'UK', text: 'A: Accounting needs everything by Friday noon.' },
      { speaker: 'Man', accent: 'UK', text: 'B: At the Grand Convention Center.' },
      { speaker: 'Man', accent: 'UK', text: 'C: Yes, I received the package.' },
    ],
    prompt: 'When is the deadline to submit receipts for last week’s trade conference?',
    options: [
      'Accounting needs everything by Friday noon.',
      'At the Grand Convention Center.',
      'Yes, I received the package.',
    ],
    correctIndex: 0,
    trapType: 'Similar Sound',
    trapNoteVi: 'Câu C bẫy âm "receipts – received"; câu B trả lời cho "Where".',
    explanationVi: 'Hạn nộp chứng từ: phòng kế toán cần nhận toàn bộ trước 12 giờ trưa thứ Sáu (A).',
    keyVocab: [{ term: 'trade conference', meaningVi: 'hội nghị thương mại' }],
  },
  {
    id: 'ai-local-p5-9',
    testId: 'ai-generated',
    part: 5,
    number: 117,
    prompt: 'Rarely _______ such strong pre-order demand for an industrial water-filtration product before its official trade show debut.',
    options: ['have engineers witnessed', 'engineers have witnessed', 'witnessed engineers', 'did engineers witnessed'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: '"Rarely" đứng đầu câu kích hoạt đảo ngữ -> "have + S + V3". Câu D sai vì sau "did" động từ phải nguyên thể ("witness").',
    explanationVi: 'Cấu trúc đảo ngữ trạng từ phủ định đầu câu: Rarely + have + engineers + witnessed.',
    keyVocab: [{ term: 'debut', meaningVi: 'lần ra mắt chính thức đầu tiên' }],
  },
  {
    id: 'ai-local-p5-10',
    testId: 'ai-generated',
    part: 5,
    number: 118,
    prompt: 'All visiting contractors must sign the digital safety register _______ entering the automated assembly wing.',
    options: ['prior to', 'provided that', 'even though', 'as soon'],
    correctIndex: 0,
    trapType: 'Connector / Preposition',
    trapNoteVi: 'Theo sau chỗ trống là danh động từ "entering" -> cần giới từ "prior to" (= before + V-ing).',
    explanationVi: 'prior to + V-ing mang nghĩa "trước khi bước vào khu lắp ráp tự động".',
    keyVocab: [{ term: 'safety register', meaningVi: 'sổ đăng ký an toàn lao động' }],
  },
  {
    id: 'ai-local-p5-11',
    testId: 'ai-generated',
    part: 5,
    number: 119,
    prompt: 'The executive board requested that the revised quarterly forecast _______ finalized prior to tomorrow’s press call.',
    options: ['be', 'is', 'was', 'being'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: 'Giả định thức: "request that + S + (should) + V(nguyên thể)" -> dùng "be finalized".',
    explanationVi: 'Sau "requested that", động từ luôn để nguyên thể không "to" bất kể thì quá khứ -> be.',
    keyVocab: [{ term: 'press call', meaningVi: 'cuộc họp báo qua điện thoại/trực tuyến' }],
  },
  {
    id: 'ai-local-p5-12',
    testId: 'ai-generated',
    part: 5,
    number: 120,
    prompt: 'Applicants with bilingual customer-support experience are highly _______ for the Tokyo branch coordinator position.',
    options: ['desirable', 'desire', 'desirably', 'desired to'],
    correctIndex: 0,
    trapType: 'Word Form',
    trapNoteVi: 'Sau "are" và trạng từ "highly" cần tính từ bổ nghĩa cho chủ ngữ "Applicants" -> desirable (được đánh giá cao/săn đón).',
    explanationVi: 'Tính từ "desirable" phù hợp sau động từ nối "are" và trạng từ mức độ "highly".',
    keyVocab: [{ term: 'bilingual', meaningVi: 'song ngữ' }],
  },
  {
    id: 'ai-local-p5-13',
    testId: 'ai-generated',
    part: 5,
    number: 121,
    prompt: 'Because the delivery dock was blocked by construction equipment, freight drivers had to _______ unload crates at the north gate.',
    options: ['temporarily', 'temporary', 'temporariness', 'more temporary'],
    correctIndex: 0,
    trapType: 'Word Form',
    trapNoteVi: 'Giữa "had to" và động từ nguyên thể "unload" là vị trí của trạng từ -> temporarily.',
    explanationVi: 'Trạng từ "temporarily" bổ nghĩa cho hành động dỡ hàng tạm thời ở cổng bắc.',
    keyVocab: [{ term: 'freight driver', meaningVi: 'tài xế xe chở hàng' }],
  },
  {
    id: 'ai-local-p5-14',
    testId: 'ai-generated',
    part: 5,
    number: 122,
    prompt: 'Our new cloud backup appliance differs from legacy hardware _______ it encrypts data before leaving the local network.',
    options: ['in that', 'despite', 'unless', 'on behalf of'],
    correctIndex: 0,
    trapType: 'Connector / Preposition',
    trapNoteVi: '"differ from X in that + S + V" = khác với X ở điểm là...',
    explanationVi: 'Cụm "in that" giải thích điểm khác biệt cụ thể giữa thiết bị mới và phần cứng cũ.',
    keyVocab: [{ term: 'encrypt', meaningVi: 'mã hóa dữ liệu' }],
  },
  {
    id: 'ai-local-p5-15',
    testId: 'ai-generated',
    part: 5,
    number: 123,
    prompt: 'Customers who submit feedback cards before Friday will become _______ for a complimentary one-year warranty extension.',
    options: ['eligible', 'accountable', 'subject', 'accustomed'],
    correctIndex: 0,
    trapType: 'Collocation',
    trapNoteVi: '"become/be eligible FOR + quyền lợi/ưu đãi" = đủ điều kiện nhận phần thưởng/gia hạn bảo hành miễn phí.',
    explanationVi: 'Tính từ "eligible" đi với giới từ "for" mang nghĩa tích cực "đủ điều kiện hưởng".',
    keyVocab: [{ term: 'eligible for', meaningVi: 'đủ điều kiện để hưởng' }],
  },
  {
    id: 'ai-local-p5-16',
    testId: 'ai-generated',
    part: 5,
    number: 124,
    prompt: '_______ any urgent technical questions arise during the weekend rollout, please reach out to our on-call engineering team.',
    options: ['Should', 'Were', 'Had', 'Unless'],
    correctIndex: 0,
    trapType: 'Grammar & Tense',
    trapNoteVi: 'Đảo ngữ câu điều kiện loại 1 ("Should + S + V(arise)"): chủ ngữ "questions" hoặc câu điều kiện mở dùng "Should ... arise, please...".',
    explanationVi: 'Đầu câu đảo ngữ thay cho "If any urgent technical questions arise" -> Should.',
    keyVocab: [{ term: 'on-call', meaningVi: 'trực ứng cứu ngoài giờ' }],
  },
]);

export function analyzeLearnerProfile(
  appState: AppState,
  questionMap: Map<string, Question>
): LearnerAiProfile {
  const mockAttempts = appState.attempts.filter(
    (a) => a.sourceType === 'mock' && a.listeningTotal > 0 && a.readingTotal > 0
  );
  const latestScore = mockAttempts[0]?.totalScore ?? null;

  const trapCounts = new Map<TrapType, number>();
  let unmasteredCount = 0;

  for (const rec of Object.values(appState.mistakes)) {
    if (!rec.mastered) {
      unmasteredCount += 1;
      const q = questionMap.get(rec.questionId);
      if (q) {
        trapCounts.set(q.trapType, (trapCounts.get(q.trapType) ?? 0) + Math.max(1, rec.wrongCount));
      }
    }
  }

  const topTraps: TrapSummary[] = [...trapCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([trapType, count]) => ({
      trapType,
      count,
      adviceVi: TRAP_ADVICE_MAP[trapType],
    }));

  const stats = computePartStats(appState.attempts, questionMap);
  const attemptedParts = stats.filter((s) => s.accuracy !== null);
  const weakestPart =
    attemptedParts.length > 0
      ? [...attemptedParts].sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100))[0]
      : null;

  const recommendedFocusPart: ToeicPart = weakestPart?.part ?? 5;

  let dailyRecommendationVi = '';
  if (!latestScore) {
    dailyRecommendationVi =
      'Bạn chưa có bài thi thử chẩn đoán. Hãy làm Đề Thi Thử #1 để AI xác định chính xác nhóm bẫy bạn hay vướng nhất, hoặc luyện ngay bộ câu hỏi thích ứng Part 2 & Part 5.';
  } else if (weakestPart && (weakestPart.accuracy ?? 100) < 75) {
    dailyRecommendationVi = `Phần kéo điểm mạnh nhất hiện tại là ${weakestPart.label} (${weakestPart.accuracy}%). Hôm nay hãy ưu tiên 15 phút sinh bài luyện riêng Part ${weakestPart.part} và xử lý ${unmasteredCount} câu trong Sổ tay lỗi sai.`;
  } else {
    dailyRecommendationVi = `Nền tảng của bạn đang khá đều! Hãy luyện tốc độ Part 5 và tăng âm thanh lên 1.15x khi luyện Shadowing để giữ phong độ vượt mốc ${appState.settings.targetScore}.`;
  }

  return {
    latestScore,
    unmasteredCount,
    recommendedFocusPart,
    topTraps,
    dailyRecommendationVi,
  };
}

export function generateLocalAdaptiveSet(
  part: AiGeneratorPart,
  count: number,
  profile: LearnerAiProfile,
  appState: AppState,
  questionMap: Map<string, Question>,
  groupMap: Map<string, QuestionGroup>
): { questions: Question[]; groups: QuestionGroup[]; noteVi: string } {
  const isGroupedPart =
    part === 3 || part === 4 || part === 6 || part === 7 || part === '7-double' || part === '7-triple';

  if (isGroupedPart) {
    const candidateGroups = [...groupMap.values()].filter((g) => {
      if (part === 3 || part === 4 || part === 6) return g.part === part;
      if (part === 7) return g.part === 7 && (g.documents?.length ?? 1) === 1;
      if (part === '7-double') return g.part === 7 && (g.documents?.length ?? 0) === 2;
      if (part === '7-triple') return g.part === 7 && (g.documents?.length ?? 0) >= 3;
      return false;
    });

    // Prioritize groups with unmastered mistakes or random rotation for fresh drills
    const scored = candidateGroups
      .map((g) => {
        const mistakeScore = g.questionIds.reduce(
          (sum, qId) => sum + (appState.mistakes[qId] && !appState.mistakes[qId].mastered ? 1 : 0),
          0
        );
        return { g, mistakeScore, jitter: Math.random() };
      })
      .sort((a, b) => b.mistakeScore - a.mistakeScore || b.jitter - a.jitter);

    const chosenGroup = scored[0]?.g;
    if (chosenGroup) {
      const qs = chosenGroup.questionIds
        .map((id) => questionMap.get(id))
        .filter((q): q is Question => Boolean(q));
      const labelMap: Record<string, string> = {
        '3': 'Part 3 (Hội thoại 3 câu + Audio)',
        '4': 'Part 4 (Bài nói 3 câu + Audio)',
        '6': 'Part 6 (Điền đoạn văn 4 câu)',
        '7': 'Part 7 (Đoạn đơn 3 câu)',
        '7-double': 'Part 7 (Đoạn kép 2 văn bản • 4 câu)',
        '7-triple': 'Part 7 (Đoạn ba chuẩn ETS • 3 văn bản • 5 câu)',
      };
      return {
        questions: qs,
        groups: [chosenGroup],
        noteVi: `AI Cục Bộ đã chọn cụm ${labelMap[String(part)] ?? `Part ${part}`} sát điểm yếu nhất cho bạn (${qs.length} câu). Nhập khóa Gemini 4 Neon trong Cài đặt để AI tự sáng tác cụm bài mới hoàn toàn theo chủ đề bất kỳ.`,
      };
    }
  }

  const targetPart =
    part === 'auto'
      ? profile.recommendedFocusPart <= 4
        ? 2
        : 5
      : part === 2 || part === 5
        ? part
        : 5;

  // Prefer unseen questions from LOCAL_ADAPTIVE_BANK matching target part
  const alreadySavedIds = new Set(appState.customQuestions.map((q) => q.id));
  const unseenBank = LOCAL_ADAPTIVE_BANK.filter(
    (q) => !alreadySavedIds.has(q.id) && (part === 'auto' ? true : q.part === targetPart)
  );

  let picked = unseenBank.slice(0, count);

  if (picked.length < count) {
    const fallbackPool = [...questionMap.values()].filter((q) => {
      if (picked.some((p) => p.id === q.id)) return false;
      if (part !== 'auto' && q.part !== targetPart) return false;
      // Câu để dành cho thi thử chỉ lấy khi đã làm sai, tức là đã gặp.
      return !isReservedForMock(q) || Boolean(appState.mistakes[q.id]);
    });
    fallbackPool.sort((a, b) => {
      const aErr = appState.mistakes[a.id] && !appState.mistakes[a.id].mastered ? 1 : 0;
      const bErr = appState.mistakes[b.id] && !appState.mistakes[b.id].mastered ? 1 : 0;
      return bErr - aErr;
    });
    picked = [...picked, ...fallbackPool.slice(0, count - picked.length)];
  }

  return {
    questions: picked,
    groups: [],
    noteVi:
      unseenBank.length > 0
        ? `AI Cục Bộ đã tổng hợp ${picked.length} câu hỏi luyện bẫy trọng tâm (ưu tiên dạng câu chưa từng làm và điểm yếu Part ${profile.recommendedFocusPart}).`
        : `AI Cục Bộ đã tổng hợp ${picked.length} câu củng cố sát các bẫy bạn dễ nhầm nhất. Muốn sinh đề mới vô hạn theo chủ đề tùy chọn, bạn có thể nhập khóa Gemini 4 Neon trong Cài đặt.`,
  };
}

export function answerLocalTutor(
  userPrompt: string,
  appState: AppState,
  questionMap: Map<string, Question>,
  contextQuestion?: Question
): string {
  const qLower = userPrompt.toLowerCase();
  const profile = analyzeLearnerProfile(appState, questionMap);
  const letters = ['A', 'B', 'C', 'D'];

  if (contextQuestion) {
    const correctLetter = letters[contextQuestion.correctIndex] ?? 'A';
    const correctText = contextQuestion.options[contextQuestion.correctIndex];
    const distractors = contextQuestion.options
      .map((opt, idx) => (idx === contextQuestion.correctIndex ? null : `- **(${letters[idx]})** ${opt} -> Không khớp ngữ cảnh/ngữ pháp câu hỏi.`))
      .filter(Boolean)
      .join('\n');

    return [
      `### Phân tích chi tiết Câu ${contextQuestion.number} (Part ${contextQuestion.part})`,
      `**Đáp án đúng:** (${correctLetter}) *${correctText}*`,
      `**Giải thích:** ${contextQuestion.explanationVi}`,
      `**Bẫy cần né (${contextQuestion.trapType}):** ${contextQuestion.trapNoteVi}`,
      `**Loại trừ các phương án nhiễu:**\n${distractors}`,
      contextQuestion.keyVocab?.length
        ? `**Từ vựng cần nhớ:** ${contextQuestion.keyVocab.map((v) => `${v.term} (${v.meaningVi})`).join(', ')}.`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  if (qLower.includes('yếu') || qLower.includes('lỗi') || qLower.includes('điểm') || qLower.includes('phân tích')) {
    const trapsLine =
      profile.topTraps.length > 0
        ? profile.topTraps.map((t) => `- **${t.trapType}** (${t.count} lỗi): ${t.adviceVi}`).join('\n')
        : '- Chưa ghi nhận bẫy sai nào. Hãy làm Đề Thi Thử #1 để tôi quét lỗi chính xác hơn!';
    return [
      `### Chẩn đoán AI cá nhân hóa`,
      `- **Điểm hiện tại:** ${profile.latestScore ? `${profile.latestScore}/990` : 'Chưa làm đề'} • **Mục tiêu:** ${appState.settings.targetScore}${profile.latestScore && profile.latestScore < appState.settings.targetScore ? ` (còn thiếu ${appState.settings.targetScore - profile.latestScore} điểm)` : ''}.`,
      `- **Phần ưu tiên số 1:** Part ${profile.recommendedFocusPart}.`,
      `**Top bẫy bạn hay vướng:**\n${trapsLine}`,
      `**Hành động ngay hôm nay:** ${profile.dailyRecommendationVi}`,
    ].join('\n\n');
  }

  if (qLower.includes('despite') || qLower.includes('although') || qLower.includes('notwithstanding') || qLower.includes('giới từ')) {
    return [
      `### Mẹo phân biệt nhanh Despite / Notwithstanding vs Although (Part 5)`,
      `1. **Despite / In spite of / Notwithstanding** là **GIỚI TỪ** -> sau nó chỉ đi với **Cụm danh từ hoặc V-ing** (không có động từ chia thì).`,
      `2. **Although / Even though / Though / Whereas** là **LIÊN TỪ** -> sau nó bắt buộc phải có **Chủ ngữ + Động từ chia thì (S + V)**.`,
      `**Mẹo 3 giây phòng thi:** Nhìn ngay cụm từ phía sau chỗ trống. Thấy có động từ chia thì -> chọn Although; chỉ thấy danh từ/cụm danh từ -> chọn Despite hoặc Notwithstanding!`,
    ].join('\n\n');
  }

  if (qLower.includes('part 2') || qLower.includes('nghe') || qLower.includes('bẫy')) {
    return [
      `### Chiến thuật xử lý bẫy Part 2 mức 800–950`,
      `1. **Bẫy đồng âm / lặp từ (Similar Sound):** Nếu câu hỏi có *audit* và đáp án có *auditorium*, hoặc *train* đi với *training* -> 80% là nhiễu.`,
      `2. **Câu hỏi Wh- KHÔNG có từ trả lời thẳng:** Với đề 850+, các câu trả lời kiểu *"I haven't checked my email yet"*, *"Ask Helen at the front desk"*, *"Wait until Monday"* thường là đáp án đúng.`,
      `3. **Câu hỏi lựa chọn (A or B) & Phủ định (Didn't...):** Tuyệt đối loại phương án mở đầu bằng *Yes / No* ở câu lựa chọn.`,
    ].join('\n\n');
  }

  if (qLower.includes('part 5') || qLower.includes('part 6') || qLower.includes('part 7') || qLower.includes('tốc độ') || qLower.includes('đọc')) {
    return [
      `### Chiến lược phân bổ thời gian Reading 75 phút (Mục tiêu 850+)`,
      `- **Part 5 (30 câu):** Tối đa **9–10 phút** (~18s/câu). Câu Word Form chỉ nhìn trước/sau chỗ trống; chỉ đọc cả câu khi gặp câu Từ vựng/Ngữ nghĩa.`,
      `- **Part 6 (16 câu):** **7–8 phút**. Với câu điền cả câu (Sentence Insertion), luôn đọc câu ngay trước và câu ngay sau chỗ trống.`,
      `- **Part 7 (54 câu):** **55 phút** (~1 phút/câu). Ở đoạn kép/ba, đọc lướt câu hỏi trước để định vị xem cần ghép thông tin giữa Email và Bảng biểu hay không.`,
    ].join('\n\n');
  }

  return [
    `### Trợ lý AI TOEIC (Chế độ Cục Bộ)`,
    profile.dailyRecommendationVi,
    `Bạn có thể hỏi tôi về: **phân tích điểm yếu hiện tại**, **cách phân biệt bẫy Part 2**, **ngữ pháp Part 5 (đảo ngữ, giả định thức, giới từ)**, hoặc bấm **"Hỏi Gia sư AI câu này"** ngay trong phần giải thích của bất kỳ câu hỏi nào.`,
    `*(Mẹo: Nếu muốn chat hỏi đáp tự do mọi chủ đề hoặc sinh câu hỏi mới bằng LLM, bạn có thể nhập Gemini API key trong **Cài đặt & Giao diện**.)*`,
  ].join('\n\n');
}

export function buildLocalVocabDeepDive(card: VocabCard): string {
  return [
    `**Gia đình từ & Collocations hay gặp:**`,
    `• Từ khóa *${card.term}* (${card.pos}) thường xuất hiện trong ngữ cảnh kinh doanh với nghĩa "${card.meaningVi}".`,
    `• **Mẹo phòng thi:** ${card.toeicTipVi}`,
    `• **Câu thực hành thêm:** "${card.exampleEn}" (${card.exampleVi})`,
  ].join('\n');
}
