import type { AptisLesson } from '../../../types/aptis';

/** Bài 13–15: ba phần của bài Viết. Tự viết trước, rồi so với câu mẫu. */
export const WRITING_LESSONS: AptisLesson[] = [
  {
    id: 'bh-w1',
    no: 13,
    skill: 'writing',
    partLabel: 'Viết phần 1',
    title: 'Nối ý không cần and, but, so',
    goalVi: 'Viết 30–40 từ cho mỗi câu trả lời mà câu vẫn có lớp lang, không thành một chuỗi câu ngắn.',
    blocks: [
      {
        heading: 'Bốn cách gộp hai câu',
        table: {
          headers: ['Thay cho', 'Viết', 'Ví dụ'],
          rows: [
            ['and', 'phân từ **-ing**', 'I sat there, **wondering** what to say.'],
            ['but', '**Although / Despite / … though**', '**Tired though** I was, I stayed.'],
            ['so', '**which meant that …**', 'The bus was late, **which meant that** I missed the start.'],
            ['because', '**Given … / With …**', '**Given** the price, I expected more.'],
          ],
        },
      },
      {
        heading: 'Khung cho một câu trả lời trong phòng chat',
        bodyVi:
          '- **Câu 1:** trả lời thẳng, có một chi tiết riêng của bạn.\n- **Câu 2:** thêm lý do hoặc hệ quả bằng một trong bốn cách trên.\n\nHai câu là đủ 30–40 từ. Giọng thân mật, viết tắt được (I’m, don’t).',
        examples: [
          {
            en: 'I took up running last spring, mainly because my doctor stopped smiling at me. I’m still painfully slow, though I’ve reached the point where a day without it feels wrong.',
            vi: 'Hai câu, 30 từ: một chi tiết riêng, rồi một nhượng bộ.',
          },
        ],
      },
      {
        heading: 'Đừng để thừa từ nối',
        bodyVi: 'Có "Although" rồi thì bỏ "but". Có "Because" rồi thì bỏ "so". Đây là lỗi hay gặp nhất của người Việt.',
      },
    ],
    stepsVi: [
      'Đọc cả ba câu hỏi, chọn ý trong một phút.',
      'Viết mỗi câu trả lời trong khoảng ba phút, đếm từ sau câu đầu tiên để ước lượng.',
      'Đọc lại, tìm chỗ nào có hai câu ngắn liền nhau thì gộp.',
    ],
    drills: {
      kind: 'write',
      items: [
        {
          taskVi: 'Gộp thành một câu, bắt đầu bằng “Leaving”.',
          given: 'I left the office late. I missed the last train.',
          model: 'Leaving the office late, I missed the last train.',
          whyVi: 'Cùng chủ ngữ "I" nên rút gọn được bằng -ing.',
        },
        {
          taskVi: 'Viết lại, bắt đầu bằng “Expensive”.',
          given: 'The course was expensive, but it was worth every penny.',
          model: 'Expensive though the course was, it was worth every penny.',
          whyVi: 'Tính từ + though + chủ ngữ + was. Bỏ "but".',
        },
        {
          taskVi: 'Viết lại với “Given”.',
          given: 'He had no experience. If you think about that, he did remarkably well.',
          model: 'Given his lack of experience, he did remarkably well.',
          whyVi: '"Given + danh từ" = xét tới việc. Đổi "had no experience" thành danh từ "lack of experience".',
        },
        {
          taskVi: 'Viết lại với “Despite”.',
          given: 'Our club is small, but it has members from eleven countries.',
          model: 'Despite its size, our club has members from eleven countries.',
          whyVi: 'Sau "Despite" là danh từ, không phải cả mệnh đề.',
        },
        {
          taskVi: 'Gộp với “only to find that”.',
          given: 'I arrived early. The meeting had been moved to another building.',
          model: 'I arrived early, only to find that the meeting had been moved to another building.',
          whyVi: '"only to find that" báo một kết quả gây thất vọng hoặc bất ngờ.',
        },
        {
          taskVi: 'Gộp với “While” để so sánh.',
          given: 'Some members prefer to meet online. Others miss the coffee and the gossip.',
          model: 'While some members prefer to meet online, others miss the coffee and the gossip.',
          whyVi: '"While" ở đây là "trong khi", đặt hai nhóm cạnh nhau. Không thêm "but".',
        },
        {
          taskVi: 'Gộp với “which meant that”.',
          given: 'The teacher was ill. We taught each other for a week.',
          model: 'The teacher was ill, which meant that we taught each other for a week.',
          whyVi: '"which" thay cho cả vế trước, nên phải có dấu phẩy.',
        },
      ],
    },
  },
  {
    id: 'bh-w2',
    no: 14,
    skill: 'writing',
    partLabel: 'Viết phần 2',
    title: 'Email trang trọng',
    goalVi: 'Đổi câu nói hằng ngày thành câu viết trang trọng, và phàn nàn mà vẫn lịch sự.',
    blocks: [
      {
        heading: 'Nói và viết',
        table: {
          headers: ['Câu nói', 'Câu viết trang trọng'],
          rows: [
            ['I’m writing because …', 'I am writing **with regard to** …'],
            ['I want …', 'I **would appreciate it if** you could …'],
            ['You didn’t say …', '**We were not informed** that …'],
            ['Can you fix this?', 'I **would be grateful if** this could be resolved.'],
            ['Also, …', '**Furthermore, …** / **In addition, …**'],
            ['Tell me soon.', 'I **look forward to hearing** from you.'],
          ],
        },
        noteVi: 'Không viết tắt (I’m, don’t), không dấu chấm than, không "a lot of", "get", "thing".',
      },
      {
        heading: 'Phàn nàn theo ba lớp',
        bodyVi:
          '1. **Sự việc:** điều gì đã xảy ra, trung tính.\n2. **Hậu quả:** nó ảnh hưởng thế nào.\n3. **Đề nghị:** bạn muốn gì, có mốc thời gian.',
        examples: [
          {
            en: 'The hall was changed without notice. As a result, several members were unable to attend. I would therefore ask that any future changes be announced at least a week in advance.',
            vi: 'Đủ ba lớp: sự việc, hậu quả, đề nghị.',
          },
        ],
      },
      {
        heading: 'Nói giảm để thuyết phục hơn',
        bodyVi: 'Dùng "It strikes me as…", "I cannot help feeling that…", "This is somewhat disappointing" thay cho "It is stupid" hay "I am very angry".',
      },
    ],
    stepsVi: [
      'Đọc email nhận được, đánh số các ghi chú phải trả lời.',
      'Mỗi ghi chú một đoạn hoặc một, hai câu. Thiếu ghi chú nào là mất điểm nội dung.',
      'Viết 120–150 từ, chừa hai phút cuối.',
      'Soát lại: còn chữ viết tắt không, lời chào có hợp với lời kết không.',
    ],
    drills: {
      kind: 'write',
      items: [
        {
          taskVi: 'Viết lại cho trang trọng.',
          given: 'Sorry, I can’t come on Monday. I’ve got work.',
          model: 'Unfortunately, I will be unable to attend on Monday owing to work commitments.',
          whyVi: 'be unable to, attend, owing to + danh từ thay cho can’t, come, because.',
        },
        {
          taskVi: 'Viết lại ở thể bị động, không nói thẳng “you”.',
          given: 'You never told us the price was going up.',
          model: 'We were not informed in advance that the price would increase.',
          whyVi: 'Bị động giúp nêu lỗi mà không chỉ tay vào người đọc.',
        },
        {
          taskVi: 'Viết lại thành lời nhờ lịch sự.',
          given: 'Send me the new timetable.',
          model: 'I would be grateful if you could send me the revised timetable.',
          whyVi: '"I would be grateful if you could…" là câu nhờ an toàn cho mọi email trang trọng.',
        },
        {
          taskVi: 'Viết lại, dùng “It strikes me as”.',
          given: 'It’s not fair that members have to pay for this.',
          model: 'It strikes me as unreasonable that members should be expected to bear this cost.',
          whyVi: '"It strikes me as + tính từ" nêu ý chê mà không gay gắt; "bear the cost" = chịu chi phí.',
        },
        {
          taskVi: 'Viết lại, bắt đầu bằng “Should”.',
          given: 'If you don’t sort it out, I want my money back.',
          model: 'Should the problem remain unresolved, I would expect to receive a full refund.',
          whyVi: 'Đảo ngữ "Should…" làm lời cảnh báo nghe bình tĩnh và chắc chắn.',
        },
        {
          taskVi: 'Viết lại thành lời đề xuất.',
          given: 'I’ve got a better idea: open later.',
          model: 'Might I suggest opening later in the day instead?',
          whyVi: 'Sau "suggest" là -ing. "Might I…?" lịch sự hơn "Can I…?".',
        },
        {
          taskVi: 'Viết lại cho một vị khách mời, bắt đầu bằng “Having”.',
          given: 'I love your work. I’ve read all your books. Please come and talk to us.',
          model: 'Having followed your work for several years, I would be delighted if you would agree to speak to our members.',
          whyVi: '"Having + quá khứ phân từ" gộp lý do vào lời mời.',
        },
        {
          taskVi: 'Viết câu kết.',
          given: 'Write back and tell me what you think.',
          model: 'I look forward to hearing your thoughts on this matter.',
          whyVi: 'Sau "look forward to" là -ing.',
        },
      ],
    },
  },
  {
    id: 'bh-w3',
    no: 15,
    skill: 'writing',
    partLabel: 'Viết phần 3',
    title: 'Viết lại ghi chú bằng lời của mình',
    goalVi: 'Dùng đủ ghi chú trong bài 180–220 từ mà không chép nguyên chữ nào của đề.',
    blocks: [
      {
        heading: 'Bốn cách đổi một ghi chú',
        bodyVi: 'Ví dụ với ghi chú "lessons are expensive":',
        table: {
          headers: ['Cách', 'Kết quả'],
          rows: [
            ['Đổi loại từ', 'The **expense** of lessons puts many people off.'],
            ['Đổi chủ ngữ', '**Not every family** can afford a private teacher.'],
            ['Nêu hệ quả', 'Many beginners **give up** once they see the bill.'],
            ['Phủ định điều ngược lại', 'Learning properly **does not come cheap**.'],
          ],
        },
      },
      {
        heading: 'Từ ghi chú thành đoạn văn',
        bodyVi:
          'Mỗi đoạn dùng hai, ba ghi chú, nối bằng một ý của **bạn**: một ví dụ, một lý do, một hình ảnh. Ghi chú đặt cạnh nhau mà không có gì ở giữa thì chỉ là danh sách.',
      },
      {
        heading: 'Câu mở đầu',
        bodyVi: 'Bài viết cho trang web cần câu đầu khiến người ta đọc tiếp: một câu hỏi, một cảnh cụ thể, hoặc một điều trái với suy nghĩ thông thường. Tránh "Nowadays, … is very important in our life".',
      },
    ],
    stepsVi: [
      'Ba phút đầu: gạch ghi chú sẽ dùng, đặt tên cho mỗi đoạn.',
      'Viết tiêu đề và câu mở sau cùng nếu chưa nghĩ ra.',
      'Mỗi ghi chú đổi theo ít nhất một trong bốn cách.',
      'Đếm từ: 180–220. Dài quá thì cắt ví dụ, không cắt ý.',
    ],
    drills: {
      kind: 'write',
      items: [
        {
          taskVi: 'Viết một câu từ ghi chú, đổi chủ ngữ.',
          given: 'Learning the guitar: sore fingers at first',
          model: 'For the first few weeks, your fingertips will wish that you had chosen the piano.',
          whyVi: 'Chủ ngữ là "your fingertips", và chuyện đau được nói bằng hình ảnh, không lặp chữ "sore".',
        },
        {
          taskVi: 'Viết một câu từ ghi chú, phủ định điều ngược lại.',
          given: 'Running: cheap to start',
          model: 'You do not need to spend a fortune: a decent pair of shoes and a dry evening will do.',
          whyVi: '"not… a fortune" nói "rẻ" mà không dùng chữ "cheap"; phần sau thêm chi tiết cụ thể.',
        },
        {
          taskVi: 'Viết một câu từ ghi chú, thêm một cảnh cụ thể.',
          given: 'City farms: children learn where food comes from',
          model: 'A child who has pulled a carrot out of the ground will never again believe that it grows in a plastic bag.',
          whyVi: 'Một đứa trẻ, một củ cà rốt: người đọc nhìn thấy ý thay vì phải nghe giảng.',
        },
        {
          taskVi: 'Viết một câu nêu hệ quả của ghi chú.',
          given: 'Living in the city centre: noise at night',
          model: 'Anyone who moves to the centre soon learns to sleep through sirens, or not to sleep at all.',
          whyVi: 'Không dùng "noise": nêu hệ quả là mất ngủ.',
        },
        {
          taskVi: 'Viết một câu từ ghi chú, đổi loại từ (từ “interested” thành “interest”).',
          given: 'Newspapers: young people not interested',
          model: 'Interest among the young has faded so far that many have never bought a newspaper in their lives.',
          whyVi: 'Đổi tính từ thành danh từ "Interest" làm chủ ngữ, rồi thêm "so far that…".',
        },
        {
          taskVi: 'Viết tiêu đề và câu mở đầu cho bài về đi bộ đi làm.',
          given: 'Walking to work: healthy, free, time to think',
          model: 'Two Feet and a Good Pair of Shoes. What if the best part of your working day happened before you got there?',
          whyVi: 'Tiêu đề là một hình ảnh, câu mở là câu hỏi mà bài sẽ trả lời.',
        },
      ],
    },
  },
];
