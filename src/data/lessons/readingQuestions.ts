import type { Question, QuestionGroup } from '../../types/toeic';
import { arrangeAnswerKey, merge, part5, reading, type TrendTest } from '../trend2026/builders';

/** Câu luyện cuối các bài học phần Đọc (Bài 5–12). Nội dung tự soạn, không sao chép đề nào. */
const lesson = (no: number): TrendTest => ({ testId: 'lesson-pack', prefix: `bh${no}` });
const B5 = lesson(5);
const B6 = lesson(6);
const B7 = lesson(7);
const B8 = lesson(8);
const B9 = lesson(9);
const B10 = lesson(10);
const B11 = lesson(11);
const B12 = lesson(12);

// ---------------- Bài 5: từ loại ----------------
export const LESSON5_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part5(B5, {
      n: 1,
      s: 'Ms. Delgado was praised for her _______ handling of the customer’s complaint.',
      opts: ['profession', 'professional', 'professionally', 'professionalism'],
      ok: 1,
      vi: 'Chỗ trống đứng trước danh từ "handling" nên cần tính từ: "professional".',
      trap: 'Word Form',
      note: '"handling" có đuôi -ing nhưng ở đây là danh từ, vì có "her" phía trước và "of" phía sau. Vì vậy không dùng trạng từ.',
      vocab: [['handling', 'cách xử lý']],
    }),
    part5(B5, {
      n: 2,
      s: 'The updated software allows employees to submit expense reports more _______ than before.',
      opts: ['efficient', 'efficiency', 'efficiently', 'efficiencies'],
      ok: 2,
      vi: 'Chỗ trống bổ nghĩa cho động từ "submit" nên cần trạng từ: "more efficiently".',
      trap: 'Word Form',
      note: 'Thấy "more" thì chưa chọn được, vì "more" đi với cả tính từ lẫn trạng từ. Phải xem nó bổ nghĩa cho từ nào.',
      vocab: [['expense report', 'bản kê chi phí']],
    }),
    part5(B5, {
      n: 3,
      s: 'The _______ of the new parking garage is expected to take eight months.',
      opts: ['construct', 'constructed', 'constructive', 'construction'],
      ok: 3,
      vi: 'Sau "The" và trước "of" là chỗ của danh từ: "construction".',
      trap: 'Word Form',
      note: 'Động từ chính của câu là "is expected", nên chỗ trống không thể là động từ.',
      vocab: [['construction', 'việc xây dựng']],
    }),
    part5(B5, {
      n: 4,
      s: 'Customers found the revised instructions much easier to follow and far less _______.',
      opts: ['confusion', 'confused', 'confusing', 'confusingly'],
      ok: 2,
      vi: 'Cấu trúc "find + tân ngữ + tính từ". Bản hướng dẫn gây ra sự bối rối nên dùng đuôi -ing: "confusing".',
      trap: 'Word Form',
      note: '"confused" tả người thấy bối rối. Vật gây ra cảm giác đó thì dùng "confusing".',
      vocab: [['revised', 'đã sửa lại']],
    }),
    part5(B5, {
      n: 5,
      s: 'Mr. Anand is one of the most _______ negotiators in the purchasing department.',
      opts: ['persuade', 'persuasive', 'persuasion', 'persuasively'],
      ok: 1,
      vi: '"the most" + tính từ + danh từ: "the most persuasive negotiators".',
      trap: 'Word Form',
      note: 'Nhìn sang phải thấy danh từ "negotiators", nên loại trạng từ dù có "most".',
      vocab: [
        ['persuasive', 'có sức thuyết phục'],
        ['negotiator', 'người đàm phán'],
      ],
    }),
    part5(B5, {
      n: 6,
      s: 'All _______ for the grant must submit a budget along with the completed form.',
      opts: ['applications', 'applicants', 'applying', 'applicable'],
      ok: 1,
      vi: 'Việc nộp ngân sách phải do người làm, nên cần danh từ chỉ người: "applicants".',
      trap: 'Word Form',
      note: '"applications" cũng là danh từ và đúng ngữ pháp, nhưng lá đơn không thể nộp ngân sách. Có hai danh từ thì phải xét nghĩa.',
      vocab: [
        ['applicant', 'người nộp đơn'],
        ['grant', 'khoản tài trợ'],
      ],
    }),
  ],
  'bai-5'
);

// ---------------- Bài 6: giới từ, liên từ, trạng từ nối ----------------
export const LESSON6_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part5(B6, {
      n: 1,
      s: '_______ the heavy rain, the groundbreaking ceremony began on time.',
      opts: ['Although', 'Despite', 'However', 'Even if'],
      ok: 1,
      vi: 'Sau chỗ trống chỉ có cụm danh từ "the heavy rain" nên cần giới từ: "Despite".',
      trap: 'Connector / Preposition',
      note: '"Although" và "Even if" cần chủ ngữ và động từ theo sau. "However" cần dấu phẩy ngay sau nó.',
      vocab: [['groundbreaking ceremony', 'lễ động thổ']],
    }),
    part5(B6, {
      n: 2,
      s: 'The cafeteria will be closed _______ the kitchen equipment is being replaced.',
      opts: ['during', 'while', 'due to', 'meanwhile'],
      ok: 1,
      vi: 'Sau chỗ trống là một mệnh đề đủ chủ ngữ và động từ ("the kitchen equipment is being replaced") nên cần liên từ: "while".',
      trap: 'Connector / Preposition',
      note: '"during" cùng nghĩa nhưng chỉ đi với danh từ. "meanwhile" là trạng từ, không nối được hai mệnh đề.',
      vocab: [['equipment', 'thiết bị (không đếm được)']],
    }),
    part5(B6, {
      n: 3,
      s: '_______ the delivery arrives before noon, the technicians can install the shelves today.',
      opts: ['As long as', 'Because of', 'Therefore', 'In spite of'],
      ok: 0,
      vi: 'Có mệnh đề "the delivery arrives" theo sau và nghĩa là điều kiện: "As long as" (miễn là).',
      trap: 'Connector / Preposition',
      note: '"Because of" và "In spite of" là giới từ. "Therefore" là trạng từ nối.',
      vocab: [['as long as', 'miễn là']],
    }),
    part5(B6, {
      n: 4,
      s: 'Refunds are issued _______ five business days of receiving the returned item.',
      opts: ['by', 'until', 'within', 'since'],
      ok: 2,
      vi: '"within + khoảng thời gian" nghĩa là trong vòng bao lâu: "within five business days".',
      trap: 'Connector / Preposition',
      note: '"by" và "until" đi với một mốc như "Friday", không đi với khoảng như "five days".',
      vocab: [['issue a refund', 'hoàn tiền']],
    }),
    part5(B6, {
      n: 5,
      s: 'The branch in Oslo exceeded its sales target; _______, the branch in Bergen fell slightly short.',
      opts: ['whereas', 'in contrast', 'although', 'despite'],
      ok: 1,
      vi: 'Chỗ trống nằm giữa dấu chấm phẩy và dấu phẩy nên cần trạng từ nối. Hai chi nhánh có kết quả trái nhau: "in contrast".',
      trap: 'Connector / Preposition',
      note: '"whereas" cùng nghĩa nhưng là liên từ, không đứng sau dấu chấm phẩy và trước dấu phẩy như vậy.',
      vocab: [
        ['exceed', 'vượt quá'],
        ['fall short', 'không đạt, thiếu'],
      ],
    }),
    part5(B6, {
      n: 6,
      s: 'Mr. Ito will not approve the design _______ the safety report has been reviewed.',
      opts: ['by', 'upon', 'until', 'prior to'],
      ok: 2,
      vi: '"not ... until" nghĩa là mãi tới khi. "until" nối được với mệnh đề "the safety report has been reviewed".',
      trap: 'Connector / Preposition',
      note: 'Ba từ còn lại đều là giới từ, chỉ đi với danh từ.',
      vocab: [['approve', 'phê duyệt']],
    }),
  ],
  'bai-6'
);

// ---------------- Bài 7: giả định và đảo ngữ ----------------
export const LESSON7_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part5(B7, {
      n: 1,
      s: 'The safety committee recommended that every visitor _______ a helmet on the factory floor.',
      opts: ['wears', 'wear', 'wearing', 'to wear'],
      ok: 1,
      vi: 'Sau "recommend that + chủ ngữ" dùng động từ nguyên thể, không thêm -s: "wear".',
      trap: 'Grammar & Tense',
      note: 'Chủ ngữ "every visitor" là số ít nên dễ chọn "wears". Trong câu giả định thì quy tắc đó không áp dụng.',
      vocab: [['factory floor', 'khu vực sản xuất trong nhà máy']],
    }),
    part5(B7, {
      n: 2,
      s: 'It is essential that the contract _______ by both parties before work begins.',
      opts: ['is signing', 'be signed', 'signs', 'to sign'],
      ok: 1,
      vi: '"It is essential that" cũng đòi động từ nguyên thể. Hợp đồng được ký nên dùng bị động: "be signed".',
      trap: 'Grammar & Tense',
      note: 'Có "by both parties" ngay sau chỗ trống, đó là dấu hiệu của câu bị động.',
      vocab: [['both parties', 'cả hai bên']],
    }),
    part5(B7, {
      n: 3,
      s: '_______ you have any questions about the warranty, please call our service center.',
      opts: ['Should', 'Had', 'Were', 'Unless'],
      ok: 0,
      vi: '"Should you have..." là dạng đảo của "If you should have...", nghĩa là nếu quý khách có câu hỏi.',
      trap: 'Grammar & Tense',
      note: '"Had" phải đi với V3, "Were" không đi cùng "have". "Unless" đúng ngữ pháp nhưng ngược nghĩa.',
      vocab: [['warranty', 'bảo hành']],
    }),
    part5(B7, {
      n: 4,
      s: '_______ the shipment arrived a day earlier, the store would have opened on schedule.',
      opts: ['If', 'Should', 'Were', 'Had'],
      ok: 3,
      vi: 'Vế sau là "would have opened" nên vế đầu phải là "If the shipment had arrived", đảo thành "Had the shipment arrived".',
      trap: 'Grammar & Tense',
      note: 'Nếu chọn "If" thì động từ phải là "had arrived". Câu chỉ có "arrived" nên từ còn thiếu là "Had".',
      vocab: [['on schedule', 'đúng lịch']],
    }),
    part5(B7, {
      n: 5,
      s: 'Not only _______ the deadline, but it also stayed under budget.',
      opts: ['the team met', 'met the team', 'did the team meet', 'the team did meet'],
      ok: 2,
      vi: '"Not only" đứng đầu câu thì phải đảo trợ động từ lên trước chủ ngữ: "did the team meet".',
      trap: 'Grammar & Tense',
      note: 'Khi đã mượn "did" thì động từ trở về nguyên thể "meet".',
      vocab: [
        ['meet a deadline', 'kịp hạn'],
        ['under budget', 'chi ít hơn ngân sách'],
      ],
    }),
    part5(B7, {
      n: 6,
      s: 'Seldom _______ such positive feedback on a first draft.',
      opts: ['we receive', 'do we receive', 'we have received', 'to receive'],
      ok: 1,
      vi: '"Seldom" (hiếm khi) mang nghĩa phủ định. Khi nó đứng đầu câu thì đảo ngữ: "do we receive".',
      trap: 'Grammar & Tense',
      note: '"Rarely", "Never" và "Hardly" đứng đầu câu cũng làm như vậy.',
      vocab: [['first draft', 'bản nháp đầu tiên']],
    }),
  ],
  'bai-7'
);

// ---------------- Bài 8: Part 6, chèn câu ----------------
const LESSON8 = merge(
  reading(B8, 6, {
    first: 1,
    title: 'Bài 8, đoạn 1: Thông báo kiểm tra thang máy',
    contextVi: 'Ban quản lý tòa nhà báo lịch kiểm tra thang máy cho các đơn vị thuê.',
    docs: [
      {
        type: 'Memo',
        title: 'Elevator Inspection',
        meta: ['To: All tenants, Lindqvist Tower', 'From: Building Management', 'Date: February 3'],
        paragraphs: [
          'The passenger elevators in Lindqvist Tower will be inspected next week. [1] ________ the inspection, only one elevator will be in service at a time.',
          'The work will take place from Tuesday to Thursday between 9:00 A.M. and 3:00 P.M. [2] ________. If possible, please use the stairs or allow extra time to reach your office.',
          'Tenants who are expecting large deliveries should [3] ________ the management office in advance so that the freight elevator can be reserved.',
          'We apologize for any inconvenience and thank you for your [4] ________.',
        ],
      },
    ],
    qs: [
      {
        q: '',
        opts: ['While', 'During', 'Because', 'Unless'],
        ok: 1,
        vi: 'Sau chỗ trống là danh từ "the inspection" nên cần giới từ: "During".',
        trap: 'Connector / Preposition',
        note: '"While" cùng nghĩa nhưng cần cả chủ ngữ và động từ theo sau.',
        vocab: [['in service', 'đang hoạt động']],
      },
      {
        q: '',
        opts: [
          'The inspectors were very satisfied with the results.',
          'New tenants will receive a key at the front desk.',
          'We expect longer waiting times during these hours.',
          'The lobby was redecorated last autumn.',
        ],
        ok: 2,
        vi: '"these hours" chỉ khung giờ 9:00 tới 3:00 ở câu trước. Câu sau khuyên đi thang bộ, khớp với việc phải chờ lâu.',
        trap: 'Sentence Insertion',
        note: 'Việc kiểm tra chưa diễn ra nên chưa thể có kết quả. Hai câu còn lại cũng nói về tòa nhà nhưng không dính với câu trước và câu sau.',
      },
      {
        q: '',
        opts: ['notify', 'announce', 'respond', 'mention'],
        ok: 0,
        vi: '"notify + người hoặc nơi nhận": báo cho văn phòng quản lý.',
        trap: 'Collocation',
        note: '"announce" và "mention" đi với điều được nói ra. "respond" cần "to".',
        vocab: [['notify', 'thông báo cho (ai)']],
      },
      {
        q: '',
        opts: ['patient', 'patiently', 'patients', 'patience'],
        ok: 3,
        vi: 'Sau "your" cần danh từ: "thank you for your patience" (cảm ơn vì đã kiên nhẫn).',
        trap: 'Word Form',
        note: '"patients" cũng là danh từ nhưng nghĩa là bệnh nhân.',
        vocab: [['patience', 'sự kiên nhẫn']],
      },
    ],
  }),
  reading(B8, 6, {
    first: 5,
    title: 'Bài 8, đoạn 2: E-mail báo hết hàng',
    contextVi: 'Cửa hàng văn phòng phẩm viết cho khách về một mẫu đèn đang hết hàng.',
    docs: [
      {
        type: 'Email',
        title: 'Your order of desk lamps',
        meta: ['From: Customer Care, Norden Office Supply', 'To: Renata Kovacs', 'Date: March 6'],
        paragraphs: [
          'Dear Ms. Kovacs,',
          'Thank you for your order of twelve desk lamps. Unfortunately, the model you selected is temporarily out of stock. We expect a new shipment on March 14, and your order [5] ________ the following day.',
          '[6] ________. The Halden lamp is the same size and price, and we can ship it today. If you would like to make this change, simply reply to this message by Friday. [7] ________, we will keep your original order and send it as soon as the lamps arrive.',
          'To thank you for your [8] ________, we have added free shipping to your account for the next three months.',
          'Sincerely,',
          'Customer Care',
        ],
      },
    ],
    qs: [
      {
        q: '',
        opts: ['was sent', 'has been sent', 'will be sent', 'is sending'],
        ok: 2,
        vi: 'Thư viết ngày 6/3, hàng về ngày 14/3, nên việc gửi hàng nằm ở tương lai và ở thể bị động: "will be sent".',
        trap: 'Grammar & Tense',
        note: 'Phải đối chiếu ngày trong đầu thư với "the following day". Đơn hàng không tự gửi nên không dùng chủ động.',
        vocab: [['out of stock', 'hết hàng']],
      },
      {
        q: '',
        opts: [
          'Our store hours will change in April.',
          'If you prefer not to wait, we can offer a similar product.',
          'Please return the damaged lamp in its original box.',
          'We hope that you are enjoying your new desk.',
        ],
        ok: 1,
        vi: 'Câu sau giới thiệu ngay "The Halden lamp" cùng cỡ, cùng giá. Vậy câu chèn phải mở ra ý có sản phẩm thay thế.',
        trap: 'Sentence Insertion',
        note: 'Khách chưa nhận đèn nên không có chuyện trả đèn hỏng. Khách mua đèn chứ không mua bàn.',
      },
      {
        q: '',
        opts: ['Similarly', 'For example', 'As a result', 'Otherwise'],
        ok: 3,
        vi: 'Câu trước: muốn đổi thì trả lời thư. Câu này: nếu không thì giữ đơn cũ. Quan hệ đó là "Otherwise".',
        trap: 'Connector / Preposition',
        note: '"As a result" chỉ kết quả của việc trả lời thư, ngược với ý giữ nguyên đơn.',
        vocab: [['otherwise', 'nếu không thì']],
      },
      {
        q: '',
        opts: ['understanding', 'knowledge', 'recognition', 'arrangement'],
        ok: 0,
        vi: '"thank you for your understanding" là cách nói cố định khi xin khách thông cảm.',
        trap: 'Collocation',
        note: '"knowledge" là kiến thức, "recognition" là sự công nhận, đều không hợp ý xin thông cảm.',
        vocab: [['understanding', 'sự thông cảm']],
      },
    ],
  })
);
export const LESSON8_QUESTIONS: Question[] = arrangeAnswerKey(LESSON8.questions, 'bai-8');
export const LESSON8_GROUPS: QuestionGroup[] = LESSON8.groups;

// ---------------- Bài 9: Part 7, đối chiếu hai văn bản ----------------
const LESSON9 = reading(B9, 7, {
  first: 1,
  title: 'Bài 9, đoạn kép: Lịch khóa học và e-mail đăng ký',
  docs: [
    {
      type: 'Webpage',
      title: 'Calloway Business Courses — Spring Schedule',
      paragraphs: [
        'Business Writing — Mondays, 6:00 P.M. to 8:00 P.M. — $180',
        'Spreadsheets for Managers — Tuesdays, 6:30 P.M. to 8:30 P.M. — $220',
        'Public Speaking — Wednesdays, 5:30 P.M. to 7:30 P.M. — $200',
        'Hiring and Interviewing — Thursdays, 7:00 P.M. to 9:00 P.M. — $240',
        'All courses begin during the week of Monday, March 8, and run for six weeks. Companies that enroll three or more employees in the same course receive 15 percent off. Registration closes on February 26.',
      ],
    },
    {
      type: 'Email',
      title: 'Registering my team',
      meta: ['From: Tomas Varga', 'To: Calloway Registration Office', 'Date: February 22'],
      paragraphs: [
        'Hello,',
        'I would like to enroll four members of my sales team in one of your spring courses. They know our products well, but several clients have told us that our presentations are hard to follow, so we want to work on that first. Your training center is ten minutes from our office, and our weekly team meeting on that day ends at 5:00 P.M., so the class time suits us.',
        'Would it be possible to receive one invoice for the whole group instead of four? It should be made out to Varga Medical Supplies.',
        'Also, one of the four, Ms. Lindholm, will be traveling during the first week of the course. Could she watch a recording of the class she misses?',
        'Thank you,',
        'Tomas Varga',
      ],
    },
  ],
  qs: [
    {
      q: 'Which course does Mr. Varga most likely want for his team?',
      opts: ['Business Writing', 'Spreadsheets for Managers', 'Public Speaking', 'Hiring and Interviewing'],
      ok: 2,
      vi: 'E-mail nói bài thuyết trình khó theo dõi, nên khóa cần học là "Public Speaking". Giờ học 5:30 cũng khớp với cuộc họp kết thúc lúc 5:00.',
      trap: 'Cross-Reference',
      note: 'E-mail không nêu tên khóa. Đáp án là tên trong bảng nên phải ghép nhu cầu ở e-mail với bảng.',
      vocab: [['enroll in', 'ghi danh vào']],
    },
    {
      q: 'What is suggested about Mr. Varga’s group?',
      opts: ['It qualifies for a discount.', 'It missed the registration deadline.', 'It has taken a course before.', 'It will use a private room.'],
      ok: 0,
      vi: 'Trang web giảm 15% cho từ ba người trở lên học cùng khóa, còn e-mail đăng ký bốn người.',
      trap: 'Cross-Reference',
      note: 'E-mail gửi ngày 22/2, trước hạn 26/2, nên không trễ hạn.',
      vocab: [['qualify for', 'đủ điều kiện nhận']],
    },
    {
      q: 'How long does each course last?',
      opts: ['Two weeks', 'Three weeks', 'Four weeks', 'Six weeks'],
      ok: 3,
      vi: '"run for six weeks" ở đoạn cuối trang web.',
      trap: 'NOT / Detail',
      note: 'Câu này chỉ cần một văn bản. "two" là số giờ mỗi buổi, "three" và "four" là số người.',
    },
    {
      q: 'What does Mr. Varga ask for?',
      opts: ['A printed certificate', 'A single invoice', 'Directions to a building', 'A different class time'],
      ok: 1,
      vi: '"one invoice for the whole group instead of four" nghĩa là một hóa đơn duy nhất.',
      trap: 'Paraphrase',
      note: 'Anh ấy biết trung tâm cách mười phút và nói giờ học phù hợp, nên không hỏi đường hay xin đổi giờ.',
      vocab: [['invoice', 'hóa đơn']],
    },
    {
      q: 'On what date will Ms. Lindholm most likely miss a class?',
      opts: ['March 8', 'March 9', 'March 10', 'March 11'],
      ok: 2,
      vi: 'Cô ấy vắng tuần đầu, tuần đó bắt đầu từ thứ Hai 8/3. Khóa "Public Speaking" học thứ Tư nên buổi bị lỡ là 10/3.',
      trap: 'Cross-Reference',
      note: 'Bẫy là "March 8", ngày duy nhất được viết ra trong bài. Phải đi qua hai bước: tìm ra khóa học rồi tính ngày.',
    },
  ],
});
export const LESSON9_QUESTIONS: Question[] = arrangeAnswerKey(LESSON9.questions, 'bai-9');
export const LESSON9_GROUPS: QuestionGroup[] = LESSON9.groups;

// ---------------- Bài 10: thì và thể ----------------
export const LESSON10_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part5(B10, {
      n: 1,
      s: 'By the time the auditors arrive next Monday, we _______ all of the records.',
      opts: ['have organized', 'organized', 'are organizing', 'will have organized'],
      ok: 3,
      vi: '"By the time + hiện tại đơn" kéo theo tương lai hoàn thành ở vế chính: "will have organized".',
      trap: 'Grammar & Tense',
      note: '"arrive" ở hiện tại nhưng nghĩa là tương lai, vì có "next Monday".',
      vocab: [['auditor', 'kiểm toán viên']],
    }),
    part5(B10, {
      n: 2,
      s: 'Sales of the new headset _______ steadily since it was introduced in May.',
      opts: ['rise', 'have risen', 'are rising', 'rose'],
      ok: 1,
      vi: '"since + mốc quá khứ" đòi hiện tại hoàn thành ở vế chính: "have risen".',
      trap: 'Grammar & Tense',
      note: '"was introduced" ở quá khứ dễ kéo mình chọn "rose", nhưng việc tăng còn kéo tới bây giờ.',
      vocab: [['steadily', 'đều đặn']],
    }),
    part5(B10, {
      n: 3,
      s: 'By the time the guests reached the restaurant, the staff _______ all of the tables.',
      opts: ['had already set', 'has already set', 'will have set', 'sets'],
      ok: 0,
      vi: '"By the time + quá khứ đơn" kéo theo quá khứ hoàn thành: bàn đã được dọn xong trước khi khách tới.',
      trap: 'Grammar & Tense',
      note: 'Cùng "By the time" nhưng phải nhìn động từ sau nó. "reached" là quá khứ nên không dùng "will have".',
      vocab: [['set a table', 'dọn bàn, bày bàn']],
    }),
    part5(B10, {
      n: 4,
      s: 'According to the manual, the air filters _______ every six months.',
      opts: ['should replace', 'are replacing', 'must be replaced', 'have replaced'],
      ok: 2,
      vi: 'Bộ lọc được người ta thay, và sau chỗ trống không có tân ngữ, nên cần bị động: "must be replaced".',
      trap: 'Grammar & Tense',
      note: 'Ba phương án kia đều là chủ động, nghĩa là bộ lọc tự đi thay cái khác.',
      vocab: [['air filter', 'bộ lọc khí']],
    }),
    part5(B10, {
      n: 5,
      s: 'If the client _______ the revised quote today, we will order the materials tomorrow.',
      opts: ['approves', 'will approve', 'approved', 'would approve'],
      ok: 0,
      vi: 'Trong mệnh đề "If" nói về tương lai, động từ ở hiện tại đơn: "approves".',
      trap: 'Grammar & Tense',
      note: 'Không dùng "will" ngay sau "if", "when", "as soon as", "before", "until" khi nói về tương lai.',
      vocab: [['quote', 'báo giá']],
    }),
    part5(B10, {
      n: 6,
      s: 'Ms. Haddad _______ as a regional manager for ten years before she joined our firm.',
      opts: ['has worked', 'works', 'had worked', 'will have worked'],
      ok: 2,
      vi: 'Việc làm quản lý vùng xong trước một mốc quá khứ ("before she joined") nên dùng quá khứ hoàn thành.',
      trap: 'Grammar & Tense',
      note: 'Thấy "for ten years" rồi chọn ngay "has worked" là mắc bẫy. Vế "before" cho biết việc đó đã kết thúc.',
      vocab: [['regional manager', 'quản lý vùng']],
    }),
  ],
  'bai-10'
);

// ---------------- Bài 11: mệnh đề quan hệ và phân từ ----------------
export const LESSON11_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part5(B11, {
      n: 1,
      s: 'Passengers _______ to Lisbon should proceed to Gate 14.',
      opts: ['travel', 'traveled', 'are traveling', 'traveling'],
      ok: 3,
      vi: 'Câu đã có động từ chính "should proceed", nên chỗ trống là phân từ rút gọn của "who are traveling".',
      trap: 'Grammar & Tense',
      note: '"travel" và "are traveling" là động từ chia, sẽ làm câu có hai động từ chính mà không có từ nối.',
      vocab: [['proceed to', 'đi tới, di chuyển tới']],
    }),
    part5(B11, {
      n: 2,
      s: 'The documents _______ to this message must be signed and returned by Friday.',
      opts: ['attach', 'attached', 'attaching', 'attachment'],
      ok: 1,
      vi: 'Tài liệu được đính kèm nên dùng V3 mang nghĩa bị động: "attached to this message".',
      trap: 'Grammar & Tense',
      note: '"attaching" mang nghĩa chủ động và cần tân ngữ theo sau.',
      vocab: [['attached', 'được đính kèm']],
    }),
    part5(B11, {
      n: 3,
      s: 'Mr. Renner, _______ company designed the lobby, will speak at the opening ceremony.',
      opts: ['who', 'whose', 'which', 'whom'],
      ok: 1,
      vi: 'Sau chỗ trống là danh từ không có mạo từ ("company") và nghĩa là công ty của ông ấy: "whose".',
      trap: 'Grammar & Tense',
      note: 'Trước chỗ trống là tên người nên dễ chọn "who". Nhưng sau "who" phải là động từ.',
      vocab: [['opening ceremony', 'lễ khai trương']],
    }),
    part5(B11, {
      n: 4,
      s: 'The hotel _______ we held last year’s conference has added a new ballroom.',
      opts: ['which', 'what', 'when', 'where'],
      ok: 3,
      vi: 'Vế sau đã đủ chủ ngữ, động từ, tân ngữ ("we held last year’s conference") nên cần "where", nghĩa là tại đó.',
      trap: 'Grammar & Tense',
      note: '"which" chỉ dùng khi vế sau còn thiếu chủ ngữ hoặc tân ngữ, ví dụ "the hotel which we chose".',
      vocab: [['ballroom', 'phòng khánh tiết']],
    }),
    part5(B11, {
      n: 5,
      s: '_______ in 1987, the bakery is still run by the same family.',
      opts: ['Founding', 'Founded', 'Founder', 'To found'],
      ok: 1,
      vi: 'Tiệm bánh được thành lập nên dùng V3 đứng đầu câu: "Founded in 1987".',
      trap: 'Grammar & Tense',
      note: 'Lấy chủ ngữ sau dấu phẩy ("the bakery") để thử: nó làm hành động hay chịu hành động.',
      vocab: [['found', 'thành lập (founded, founded)']],
    }),
    part5(B11, {
      n: 6,
      s: '_______ the sales figures, Ms. Cho noticed an error in the March total.',
      opts: ['Reviewed', 'Reviews', 'Reviewing', 'Review'],
      ok: 2,
      vi: 'Cô Cho là người xem số liệu nên dùng V-ing: "Reviewing the sales figures".',
      trap: 'Grammar & Tense',
      note: 'Ngay sau chỗ trống có tân ngữ "the sales figures", dấu hiệu của nghĩa chủ động.',
      vocab: [['figures', 'số liệu']],
    }),
  ],
  'bai-11'
);

// ---------------- Bài 12: Part 7, câu hỏi NOT và câu suy luận ----------------
const LESSON12 = merge(
  reading(B12, 7, {
    first: 1,
    title: 'Bài 12, đoạn 1: Quảng cáo không gian làm việc chung',
    docs: [
      {
        type: 'Advertisement',
        title: 'Fernhill Shared Offices',
        paragraphs: [
          'Fernhill Shared Offices, two blocks from Central Station, offers flexible desks for freelancers and small teams.',
          'Monthly members can come in at any time of day or night. They also get high-speed Wi-Fi and ten hours in our meeting rooms each month. Coffee and tea are free for everyone, and there is a small kitchen on each floor.',
          'Need a desk for just one day? Day passes cost $25. Day visitors may use any open desk between 8:00 A.M. and 6:00 P.M. and can rent a meeting room for an additional fee.',
          'Take a free tour any weekday afternoon. New members who sign up during a tour receive their second month at half price.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is NOT mentioned as part of a monthly membership?',
        opts: ['Use of meeting rooms', 'Internet service', '24-hour access', 'A parking space'],
        ok: 3,
        vi: 'Đoạn hai có đủ ba thứ: vào lúc nào cũng được, "high-speed Wi-Fi" và mười giờ phòng họp. Chỗ đỗ xe không được nhắc tới.',
        trap: 'NOT / Detail',
        note: '"at any time of day or night" được viết lại thành "24-hour access". Tìm đúng chữ trong đáp án sẽ không thấy.',
        vocab: [['membership', 'gói hội viên']],
      },
      {
        q: 'What is indicated about day visitors?',
        opts: ['They must reserve a desk in advance.', 'They pay extra to use a meeting room.', 'They can stay until midnight.', 'They receive a free lunch.'],
        ok: 1,
        vi: '"can rent a meeting room for an additional fee" nghĩa là phải trả thêm tiền.',
        trap: 'Paraphrase',
        note: 'Mười giờ phòng họp là của hội viên tháng, không phải của khách mua vé ngày. Vé ngày chỉ tới 6:00 P.M.',
        vocab: [['additional fee', 'phụ phí']],
      },
      {
        q: 'How can new members get a discount?',
        opts: ['By joining during a tour', 'By paying for a full year', 'By referring a friend', 'By visiting on a weekend'],
        ok: 0,
        vi: '"New members who sign up during a tour receive their second month at half price."',
        trap: 'Paraphrase',
        note: '"sign up" được viết lại thành "joining". Buổi tham quan chỉ có vào chiều các ngày trong tuần.',
        vocab: [['at half price', 'với nửa giá']],
      },
    ],
  }),
  reading(B12, 7, {
    first: 4,
    title: 'Bài 12, đoạn 2: E-mail về nhân viên thời vụ',
    docs: [
      {
        type: 'Email',
        title: 'Holiday staffing',
        meta: ['From: Helen Brandt', 'To: All store managers', 'Date: October 2'],
        paragraphs: [
          'Thank you for sending your staffing requests for the holiday season. We received forty percent more requests than last year, mainly because of the three stores we opened in the spring.',
          'Interviews for temporary positions will be held at headquarters on October 16 and 17. As in previous years, please interview the candidates for your own store. Bring your laptop, as you will enter your ratings directly into our new hiring system. Those of you who joined last month’s online session already know how it works. For everyone else, a short video guide is attached.',
          'Temporary employees will start on November 1. The training team will take care of their first two days. Last year, many stores asked to keep some of them after the season ended, so please make a note of anyone who might be interested in a permanent job.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is suggested about the company?',
        opts: ['It has grown recently.', 'It has moved its headquarters.', 'It will close some stores.', 'It sells its products online.'],
        ok: 0,
        vi: 'Công ty mở thêm ba cửa hàng vào mùa xuân, nên suy ra gần đây có mở rộng.',
        trap: 'Inference',
        note: 'Trụ sở chỉ là nơi phỏng vấn, bài không nói gì tới việc chuyển đi.',
        vocab: [['staffing', 'việc bố trí nhân sự']],
      },
      {
        q: 'What is implied about the new hiring system?',
        opts: ['It was used last year.', 'It works only at headquarters.', 'Some managers have been trained to use it.', 'Candidates will enter their own information.'],
        ok: 2,
        vi: 'Những người dự buổi trực tuyến tháng trước đã biết cách dùng, tức là một số quản lý đã được hướng dẫn.',
        trap: 'Inference',
        note: 'Hệ thống được gọi là "new", nên năm ngoái chưa có. Người nhập điểm đánh giá là quản lý.',
        vocab: [['rating', 'điểm đánh giá']],
      },
      {
        q: 'What are the managers NOT asked to do?',
        opts: ['Interview candidates', 'Train temporary employees', 'Bring a computer', 'Identify possible permanent staff'],
        ok: 1,
        vi: 'Hai ngày đầu do "the training team" lo. Ba việc còn lại đều có trong e-mail.',
        trap: 'NOT / Detail',
        note: '"laptop" thành "computer", còn "make a note of anyone who might be interested in a permanent job" thành "identify possible permanent staff".',
        vocab: [['permanent', 'lâu dài, chính thức']],
      },
    ],
  })
);
export const LESSON12_QUESTIONS: Question[] = arrangeAnswerKey(LESSON12.questions, 'bai-12');
export const LESSON12_GROUPS: QuestionGroup[] = LESSON12.groups;
