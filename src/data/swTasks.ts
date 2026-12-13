/**
 * Đề luyện TOEIC Speaking & Writing (biên soạn theo định dạng ETS, nội dung tự viết).
 * Thời gian và thang điểm từng câu theo cấu trúc đề thật.
 */
export type SwSkill = 'speaking' | 'writing';

export type SwTaskType =
  | 'read-aloud'
  | 'respond-questions'
  | 'respond-info'
  | 'express-opinion'
  | 'write-sentence'
  | 'respond-email'
  | 'opinion-essay';

export interface SwTaskMeta {
  type: SwTaskType;
  skill: SwSkill;
  titleVi: string;
  /** Câu số trong đề thật. */
  examQuestionsVi: string;
  prepSec: number;
  responseSec: number;
  maxScore: number;
  instructionsVi: string;
  rubricVi: string;
}

export interface SwPrompt {
  id: string;
  type: SwTaskType;
  /** Nội dung đề (tiếng Anh). */
  prompt: string;
  /** Thông tin kèm (lịch, email, mô tả cảnh...). */
  material?: string;
  /** Với "write-sentence": 2 từ bắt buộc. */
  keywords?: [string, string];
}

export const SW_TASKS: SwTaskMeta[] = [
  {
    type: 'read-aloud',
    skill: 'speaking',
    titleVi: 'Đọc to đoạn văn',
    examQuestionsVi: 'Speaking Q1–2',
    prepSec: 45,
    responseSec: 45,
    maxScore: 3,
    instructionsVi: 'Chuẩn bị 45 giây, sau đó đọc to đoạn văn trong 45 giây.',
    rubricVi: 'Phát âm, ngữ điệu và trọng âm.',
  },
  {
    type: 'respond-questions',
    skill: 'speaking',
    titleVi: 'Trả lời câu hỏi',
    examQuestionsVi: 'Speaking Q5–7',
    prepSec: 3,
    responseSec: 30,
    maxScore: 3,
    instructionsVi: 'Chuẩn bị 3 giây, trả lời trong 30 giây (đề thật: 15 giây cho 2 câu đầu).',
    rubricVi: 'Phát âm, ngữ điệu, ngữ pháp, từ vựng, mạch lạc, nội dung đúng trọng tâm.',
  },
  {
    type: 'respond-info',
    skill: 'speaking',
    titleVi: 'Trả lời dựa trên thông tin cho sẵn',
    examQuestionsVi: 'Speaking Q8–10',
    prepSec: 45,
    responseSec: 30,
    maxScore: 3,
    instructionsVi: 'Đọc thông tin 45 giây, nghe câu hỏi rồi trả lời trong 30 giây.',
    rubricVi: 'Như trên, cộng độ chính xác của thông tin trích từ tài liệu.',
  },
  {
    type: 'express-opinion',
    skill: 'speaking',
    titleVi: 'Nêu quan điểm',
    examQuestionsVi: 'Speaking Q11',
    prepSec: 45,
    responseSec: 60,
    maxScore: 5,
    instructionsVi: 'Chuẩn bị 45 giây, trình bày quan điểm có lý do và ví dụ trong 60 giây.',
    rubricVi: 'Quan điểm rõ ràng, lý do và ví dụ cụ thể, mạch lạc, ngữ pháp và từ vựng đa dạng, phát âm.',
  },
  {
    type: 'write-sentence',
    skill: 'writing',
    titleVi: 'Viết câu với 2 từ cho sẵn',
    examQuestionsVi: 'Writing Q1–5',
    prepSec: 0,
    responseSec: 100,
    maxScore: 3,
    instructionsVi: 'Viết MỘT câu mô tả cảnh, dùng đủ 2 từ cho sẵn (được đổi dạng từ, thứ tự tùy ý). Đề thật cho xem ảnh; ở đây cảnh được mô tả bằng chữ.',
    rubricVi: 'Đúng ngữ pháp, dùng đủ 2 từ, liên quan đến cảnh.',
  },
  {
    type: 'respond-email',
    skill: 'writing',
    titleVi: 'Trả lời email',
    examQuestionsVi: 'Writing Q6–7',
    prepSec: 0,
    responseSec: 600,
    maxScore: 4,
    instructionsVi: 'Đọc email và viết thư trả lời trong 10 phút, làm đủ các nhiệm vụ đề yêu cầu.',
    rubricVi: 'Hoàn thành đủ nhiệm vụ, tổ chức câu, giọng văn phù hợp, ngữ pháp và từ vựng.',
  },
  {
    type: 'opinion-essay',
    skill: 'writing',
    titleVi: 'Bài luận nêu quan điểm',
    examQuestionsVi: 'Writing Q8',
    prepSec: 0,
    responseSec: 1800,
    maxScore: 5,
    instructionsVi: 'Viết bài luận ít nhất 300 từ trong 30 phút, nêu quan điểm kèm lý do và ví dụ.',
    rubricVi: 'Lập luận rõ, lý do và ví dụ thuyết phục, bố cục, từ vựng và ngữ pháp đa dạng, chính xác.',
  },
];

export const SW_TASK_MAP = new Map(SW_TASKS.map((t) => [t.type, t]));

export const SW_PROMPTS: SwPrompt[] = [
  // ---- Read aloud
  {
    id: 'ra-1',
    type: 'read-aloud',
    prompt:
      'Thank you for calling Harbor Point Furniture. Our showroom is open Monday through Saturday from nine a.m. to seven p.m. If you would like to check the status of an order, schedule a delivery, or speak with a design consultant, please stay on the line. A member of our customer service team will be with you shortly.',
  },
  {
    id: 'ra-2',
    type: 'read-aloud',
    prompt:
      'Good morning, everyone, and welcome to the annual regional sales conference. Over the next two days, you will attend workshops on customer retention, digital marketing, and contract negotiation. Lunch will be served in the main hall at noon, and an awards dinner will take place this evening at the Riverside Hotel.',
  },
  {
    id: 'ra-3',
    type: 'read-aloud',
    prompt:
      "Attention, passengers. The eight-fifteen express train to Central Station has been delayed by approximately twenty minutes because of a signal problem. We apologize for the inconvenience. Passengers traveling to Westfield, Oak Park, or Millbrook may board the local service now waiting on platform four.",
  },
  {
    id: 'ra-4',
    type: 'read-aloud',
    prompt:
      'In business news today, Brightline Software announced that it will open a new research center in Singapore next spring. The facility is expected to create more than three hundred jobs, including positions in engineering, product design, and technical support. Company executives say the expansion reflects strong demand across Asia.',
  },
  // ---- Respond to questions
  {
    id: 'rq-1',
    type: 'respond-questions',
    material: 'Imagine that a marketing firm is doing research in your area. You have agreed to participate in a telephone interview about public transportation.',
    prompt: 'How often do you use public transportation, and where do you usually go?',
  },
  {
    id: 'rq-2',
    type: 'respond-questions',
    material: 'Imagine that a marketing firm is doing research in your area. You have agreed to participate in a telephone interview about public transportation.',
    prompt: 'What would make public transportation in your city more convenient? Why?',
  },
  {
    id: 'rq-3',
    type: 'respond-questions',
    material: 'Imagine that a friend is moving to your town and is asking you about restaurants.',
    prompt: 'What kind of restaurant would you recommend for a business lunch, and why?',
  },
  {
    id: 'rq-4',
    type: 'respond-questions',
    material: 'Imagine that a technology magazine is writing an article. You have agreed to answer questions about smartphones.',
    prompt: 'Would you prefer to buy a new smartphone online or in a store? Why?',
  },
  {
    id: 'rq-5',
    type: 'respond-questions',
    material: 'Imagine that your company is planning a training program and wants your opinion.',
    prompt: 'Do you prefer to learn new work skills in a classroom or through online courses? Explain why.',
  },
  // ---- Respond using information
  {
    id: 'ri-1',
    type: 'respond-info',
    material:
      'Greenfield Business Seminar — Saturday, March 14 — Lakeview Conference Center\n9:00–9:30  Registration and coffee\n9:30–10:30  Keynote: Growing a Small Business (Maria Chen)\n10:45–12:00  Workshop: Social Media Marketing (David Park)\n12:00–1:00  Lunch (included)\n1:00–2:30  Panel: Finding Investors — CANCELLED\n2:45–4:00  Workshop: Managing Cash Flow (Ana Lopez)\nFee: $85 ($65 if registered before March 1)',
    prompt: "Hi, I'm interested in the seminar, but I can only stay in the afternoon. Could you tell me what sessions are scheduled after lunch?",
  },
  {
    id: 'ri-2',
    type: 'respond-info',
    material:
      'Itinerary — Mr. Kevin Ross, Sales Director\nMonday, June 8: Depart Boston 7:10 a.m., arrive Chicago 9:05 a.m. (Flight 214)\n11:00 a.m. Meeting with Fairway Retail (client office)\n2:00 p.m. Factory tour, Harlow Manufacturing\nTuesday, June 9: 9:00 a.m. Breakfast meeting with regional managers (hotel)\n1:30 p.m. Depart Chicago, arrive Boston 4:40 p.m. (Flight 377)',
    prompt: "This is Kevin. I'm told I have a meeting with Fairway Retail on Tuesday morning. Is that right?",
  },
  {
    id: 'ri-3',
    type: 'respond-info',
    material:
      'Job Interview Schedule — Position: Accounting Assistant — Room 3B\n10:00 a.m.  Sarah Kim (current company: Delta Finance)\n10:45 a.m.  James Wright (recent graduate, Hill University)\n11:30 a.m.  Linda Torres — RESCHEDULED to Thursday\n1:00 p.m.  Omar Haddad (current company: Pinecrest Bank)',
    prompt: 'Could you tell me about the candidates who currently work at other companies?',
  },
  // ---- Express opinion
  {
    id: 'eo-1',
    type: 'express-opinion',
    prompt: 'Some people think employees should be allowed to work from home several days a week. Do you agree or disagree? Give specific reasons and examples to support your opinion.',
  },
  {
    id: 'eo-2',
    type: 'express-opinion',
    prompt: 'Which is more important for a successful career: technical skills or communication skills? Give reasons and examples.',
  },
  {
    id: 'eo-3',
    type: 'express-opinion',
    prompt: 'Do you think companies should require their employees to take part in team-building activities? Why or why not?',
  },
  {
    id: 'eo-4',
    type: 'express-opinion',
    prompt: 'Some people prefer to work for a large company, while others prefer a small company. Which do you prefer, and why?',
  },
  // ---- Write a sentence
  { id: 'ws-1', type: 'write-sentence', material: 'Scene: Two colleagues are looking at a laptop screen in an office meeting room.', keywords: ['look', 'while'], prompt: 'Write ONE sentence using: look / while' },
  { id: 'ws-2', type: 'write-sentence', material: 'Scene: A woman is carrying a stack of boxes up a staircase.', keywords: ['carry', 'up'], prompt: 'Write ONE sentence using: carry / up' },
  { id: 'ws-3', type: 'write-sentence', material: 'Scene: Customers are waiting in line at a café counter.', keywords: ['wait', 'order'], prompt: 'Write ONE sentence using: wait / order' },
  { id: 'ws-4', type: 'write-sentence', material: 'Scene: A man is repairing a bicycle on the sidewalk next to a shop.', keywords: ['repair', 'next to'], prompt: 'Write ONE sentence using: repair / next to' },
  { id: 'ws-5', type: 'write-sentence', material: 'Scene: Several people are getting off a bus at a busy stop because it is raining.', keywords: ['because', 'bus'], prompt: 'Write ONE sentence using: because / bus' },
  { id: 'ws-6', type: 'write-sentence', material: 'Scene: A presenter is pointing at a chart during a meeting.', keywords: ['point', 'so that'], prompt: 'Write ONE sentence using: point / so that' },
  // ---- Respond to an e-mail
  {
    id: 'em-1',
    type: 'respond-email',
    material:
      'From: Rachel Moore, Office Manager\nTo: All staff\nSubject: Office renovation\n\nNext month, we will renovate the employee lounge on the third floor. We would like to hear your ideas before the work begins.',
    prompt: 'Respond to the e-mail as if you are an employee. In your e-mail, make TWO suggestions and ask ONE question.',
  },
  {
    id: 'em-2',
    type: 'respond-email',
    material:
      'From: Customer Service, Nova Electronics\nTo: You\nSubject: Your recent order #48213\n\nThank you for your purchase. We are sorry to hear that your headphones arrived damaged. Please let us know how you would like us to resolve the problem.',
    prompt: 'Respond to the e-mail as if you are the customer. In your e-mail, describe ONE problem in detail and make TWO requests.',
  },
  {
    id: 'em-3',
    type: 'respond-email',
    material:
      'From: Tom Becker, Event Coordinator\nTo: You\nSubject: Company picnic volunteers\n\nWe are looking for volunteers to help organize the company picnic on July 18. Please let me know if you are interested.',
    prompt: 'Respond to the e-mail. In your e-mail, give TWO pieces of information about yourself and ask TWO questions.',
  },
  // ---- Opinion essay
  {
    id: 'es-1',
    type: 'opinion-essay',
    prompt: 'Some companies offer employees flexible working hours. Others require all employees to work the same schedule. Which policy do you think is better? Give reasons or examples to support your opinion.',
  },
  {
    id: 'es-2',
    type: 'opinion-essay',
    prompt: 'Do you agree or disagree with the following statement? "The best way to choose a new employee is through a personal interview rather than by reviewing written applications." Give reasons or examples to support your opinion.',
  },
  {
    id: 'es-3',
    type: 'opinion-essay',
    prompt: 'What is the most important quality of a good manager? Use specific reasons and examples to support your answer.',
  },
  {
    id: 'es-4',
    type: 'opinion-essay',
    prompt: 'Some people believe that businesses should spend more money on advertising online than in traditional media such as newspapers and television. Do you agree or disagree? Give reasons or examples.',
  },
];
