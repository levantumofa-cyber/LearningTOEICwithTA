import type { AptisLesson } from '../../../types/aptis';

/** Bài 16–18: phát âm và ba phần sau của bài Nói. Bấm loa để nghe câu mẫu. */
export const SPEAKING_LESSONS: AptisLesson[] = [
  {
    id: 'bh-s1',
    no: 16,
    skill: 'speaking',
    partLabel: 'Phát âm',
    title: 'Âm cuối, trọng âm và nhịp câu',
    goalVi: 'Sửa ba chỗ làm người nghe khó hiểu người Việt nhất. Phát âm được chấm ở cả bốn phần của bài Nói.',
    blocks: [
      {
        heading: 'Giữ âm cuối',
        bodyVi: 'Tiếng Việt không bật âm cuối, nên "like", "life", "light" dễ thành giống nhau. Đuôi -s và -ed còn mang ngữ pháp, mất đi là thành lỗi thì.',
        table: {
          headers: ['Đuôi -ed đọc là', 'Sau âm', 'Ví dụ'],
          rows: [
            ['/t/', 'vô thanh: k, p, f, s, sh, ch', 'wal**ked**, laug**hed**'],
            ['/d/', 'hữu thanh và nguyên âm', 'chan**ged**, play**ed**'],
            ['/ɪd/', 't hoặc d', 'wan**ted**, nee**ded**'],
          ],
        },
      },
      {
        heading: 'Trọng âm đổi theo loại từ',
        table: {
          headers: ['Từ', 'Nhấn'],
          rows: [
            ['photograph / photography / photographic', '**PHO**-to-graph / pho-**TOG**-ra-phy / pho-to-**GRAPH**-ic'],
            ['economy / economic', 'e-**CON**-o-my / e-co-**NOM**-ic'],
            ['politics / political', '**POL**-i-tics / po-**LIT**-i-cal'],
          ],
        },
        noteVi: 'Đuôi -ic, -tion, -ity: nhấn âm tiết ngay trước đuôi.',
      },
      {
        heading: 'Nhịp câu',
        bodyVi: 'Từ mang nghĩa (danh từ, động từ chính, tính từ) đọc rõ và dài. Từ ngữ pháp (to, of, have, was) đọc nhanh và nhẹ. "would have been" gần như thành "would’ve been".',
      },
    ],
    stepsVi: [
      'Nghe câu mẫu một lần, chưa đọc theo.',
      'Nghe lại và đọc cùng lúc với giọng mẫu.',
      'Tắt loa, đọc một mình và ghi âm bằng điện thoại.',
      'Nghe lại bản ghi, chỉ kiểm tra đúng một điểm: âm cuối, trọng âm hoặc nhịp.',
    ],
    drills: {
      kind: 'repeat',
      items: [
        {
          taskVi: 'Âm cuối /ks/, /sts/',
          given: 'She asks for help, but nobody accepts her requests.',
          model: 'She asks for help, but nobody accepts her requests.',
          whyVi: 'Giữ đủ các đuôi: ask-s, accept-s, request-s.',
        },
        {
          taskVi: 'Đuôi -ed đọc /t/',
          given: 'We walked, talked and laughed until the shop closed.',
          model: 'We walked, talked and laughed until the shop closed.',
          whyVi: 'walked, talked, laughed đều là /t/; riêng closed là /d/.',
        },
        {
          taskVi: 'Âm cuối /dʒ/',
          given: 'The old bridge changed the whole village.',
          model: 'The old bridge changed the whole village.',
          whyVi: 'bridge, changed, village đều có âm /dʒ/. Đừng đọc thành "brit" hay "chên".',
        },
        {
          taskVi: 'Trọng âm: economy, economic',
          given: 'Economic growth is not the only sign of a healthy economy.',
          model: 'Economic growth is not the only sign of a healthy economy.',
          whyVi: 'e-co-NOM-ic nhưng e-CON-o-my.',
        },
        {
          taskVi: 'Trọng âm: photograph, photographer',
          given: 'The photographer took one photograph and left.',
          model: 'The photographer took one photograph and left.',
          whyVi: 'pho-TOG-ra-pher nhưng PHO-to-graph.',
        },
        {
          taskVi: 'Nhịp câu: từ ngữ pháp đọc nhẹ',
          given: 'I would rather have stayed at home and read a book.',
          model: 'I would rather have stayed at home and read a book.',
          whyVi: 'Nhấn RATHER, STAYED, HOME, READ, BOOK. "would", "have", "at", "and", "a" lướt nhanh. "read" ở đây đọc là "red".',
        },
        {
          taskVi: 'Ngắt hơi đúng chỗ',
          given: 'What I find difficult is not the work itself, but the lack of sleep.',
          model: 'What I find difficult is not the work itself, but the lack of sleep.',
          whyVi: 'Ngắt sau "difficult" và sau "itself". Nhấn NOT và SLEEP để rõ ý đối lập.',
        },
        {
          taskVi: 'Âm cuối /ld/ và /l/',
          given: 'The world would feel a little smaller if we all learned one more language.',
          model: 'The world would feel a little smaller if we all learned one more language.',
          whyVi: 'Đưa lưỡi chạm lợi trên ở cuối world, feel, little, all.',
        },
      ],
    },
  },
  {
    id: 'bh-s2',
    no: 17,
    skill: 'speaking',
    partLabel: 'Nói phần 2',
    title: 'Từ câu chuyện tới ý khái quát',
    goalVi: 'Trả lời được câu hỏi thứ ba của phần này, câu trừu tượng khiến nhiều người im lặng.',
    blocks: [
      {
        heading: 'Ba câu hỏi, ba loại câu trả lời',
        table: {
          headers: ['Câu hỏi', 'Cần nói'],
          rows: [
            ['Tell me about a time when …', 'một câu chuyện: ở đâu, việc gì, kết thúc ra sao'],
            ['How did you feel about it?', 'cảm xúc **thay đổi**: at first … but by the end …'],
            ['Do you think people …?', 'ý kiến chung, có hai mặt, rồi quay về câu chuyện'],
          ],
        },
      },
      {
        heading: 'Cầu nối từ riêng sang chung',
        examples: [
          { en: 'I suspect I’m not alone in this.', vi: 'Tôi đoán không chỉ mình tôi như thế.' },
          { en: 'That tells you something about how people work.', vi: 'Chuyện đó nói lên điều gì đó về con người.' },
          { en: 'It depends on what we mean by success.', vi: 'Còn tùy ta hiểu thành công là gì.' },
          { en: 'If my own experience is anything to go by, …', vi: 'Nếu suy từ chuyện của tôi thì…' },
        ],
      },
      {
        heading: 'Chuẩn bị sẵn ba câu chuyện',
        bodyVi:
          'Ba chuyện thật của bạn dùng được cho hầu hết chủ đề:\n- một lần **làm hỏng việc** rồi sửa: sai lầm, lời khuyên, kiên nhẫn, trách nhiệm\n- một lần **học điều khó**: thành công, thay đổi, can đảm\n- một lần **được ai đó giúp**: lòng tốt, tình bạn, làm việc nhóm',
      },
    ],
    stepsVi: [
      'Trong một phút chuẩn bị, chỉ ghi từ khóa, không viết câu.',
      'Dành khoảng 50 giây cho câu chuyện, 25 giây cho cảm xúc, 45 giây cho ý khái quát.',
      'Bí ở câu thứ ba thì mở bằng "It depends on what we mean by…", rồi nói hai trường hợp.',
    ],
    drills: {
      kind: 'speak',
      items: [
        {
          taskVi: 'Nói khoảng 40 giây',
          given: 'Why do people find it hard to admit a mistake?',
          model:
            'I think it’s partly fear and partly pride. We imagine that everybody will remember our mistake for years, whereas in reality they’ve forgotten it by lunchtime. When I sent a letter to the wrong address at work, I spent two days hiding it and two minutes apologising for it. If my own experience is anything to go by, it’s the hiding that does the damage, not the mistake itself.',
          whyVi: 'Mở bằng lý do, đưa một chuyện rất ngắn, rồi khái quát lại bằng "If my own experience is anything to go by".',
        },
        {
          taskVi: 'Nói khoảng 40 giây',
          given: 'Is it ever right to give up?',
          model:
            'It depends on what we mean by giving up. If you stop because something is difficult, you’ll probably regret it. But if you stop because you’ve realised it isn’t yours to do, that can take real courage. I spent three years learning the violin to please my grandfather. The day I put it down, I finally had time to draw, and he was the first person to ask for a picture.',
          whyVi: 'Tách khái niệm thành hai trường hợp, rồi dùng câu chuyện để minh họa cho trường hợp thứ hai.',
        },
        {
          taskVi: 'Nói khoảng 40 giây',
          given: 'Does having more choice make people happier?',
          model:
            'Up to a point, yes. Nobody wants to live with one kind of bread and one television channel. But I suspect that beyond a certain number, choice turns into homework. I once spent an entire evening deciding which film to watch, and by the time I’d chosen, it was time for bed. So I’d say we need enough choice to feel free, but not so much that we’re always wondering what we missed.',
          whyVi: 'Nhượng bộ ("Up to a point"), phản bác bằng một chuyện buồn cười, rồi kết bằng câu cân bằng "enough… but not so much that…".',
        },
        {
          taskVi: 'Nói khoảng 30 giây, cho thấy cảm xúc thay đổi',
          given: 'You told a story about organising an event. How did you feel when it was over?',
          model:
            'Relieved, more than anything else. For weeks I’d been waking up at four in the morning to count chairs. But as the last guests were leaving, I felt almost sad, which I hadn’t expected. An old man shook my hand and said nothing at all, and I realised that I’d have done it again the following week, chairs and all.',
          whyVi: 'Ba bước: nhẹ nhõm, hơi buồn, rồi muốn làm lại. Cảm xúc thay đổi nghe thật hơn là "I was very happy".',
        },
        {
          taskVi: 'Nói khoảng 40 giây',
          given: 'Are people born curious, or do they learn to be?',
          model:
            'I’d say that we’re born with it and then, if we’re unlucky, we learn to lose it. Any four-year-old will ask you why the sky is blue, and why again when you’ve answered. Somewhere along the way, we discover that asking questions makes us look foolish. The curious adults I know aren’t cleverer than the rest of us. They’ve simply stopped worrying about looking foolish, and that’s something anyone can practise.',
          whyVi: 'Lật ngược câu hỏi (sinh ra đã có, rồi đánh mất), thay vì chọn một trong hai vế.',
        },
      ],
    },
  },
  {
    id: 'bh-s3',
    no: 18,
    skill: 'speaking',
    partLabel: 'Nói phần 3, 4',
    title: 'Nuôi một ý cho đủ 20 giây',
    goalVi: 'Bài trình bày 90 giây chỉ cần bốn ý. Ý chính của mỗi bên phải nuôi được hơn 20 giây mà không lặp lại.',
    blocks: [
      {
        heading: 'Một ý gồm ba câu',
        table: {
          headers: ['Câu', 'Việc', 'Cách mở'],
          rows: [
            ['1', 'nêu ý bằng lời của mình', 'The strongest argument in favour is …'],
            ['2', 'cho một ví dụ cụ thể', 'Think of … / Take …, for instance.'],
            ['3', 'nói vì sao điều đó quan trọng', 'And that matters because …'],
          ],
        },
      },
      {
        heading: 'Khung 90 giây',
        bodyVi:
          '- **10 giây:** giới thiệu câu hỏi, không nói ngay mình đứng về bên nào.\n- **35 giây:** hai ý ủng hộ.\n- **35 giây:** hai ý phản đối, mở bằng "On the other side of the argument…".\n- **10 giây:** kết luận có điều kiện: "On balance, I’d support it, provided that…".\n\nMỗi bên có một ý nuôi kỹ và một ý nói nhanh trong một câu.',
      },
      {
        heading: 'Phần 4: câu hỏi thêm',
        bodyVi: 'Không có thời gian chuẩn bị, 45 giây. Nhắc lại câu hỏi bằng lời khác để có ba giây suy nghĩ, trả lời thẳng, rồi thêm một ví dụ và một ngoại lệ ("Having said that, …").',
      },
    ],
    stepsVi: [
      'Trong một phút chuẩn bị, chọn hai ý mỗi bên, ghi một ví dụ cạnh mỗi ý.',
      'Đổi lời của đề: đọc nguyên ý trên màn hình thì giám khảo không thấy được vốn từ của bạn.',
      'Liếc đồng hồ khi sang phía phản đối: phải còn ít nhất 45 giây.',
      'Còn dư thời gian thì mở rộng kết luận, đừng lặp ý cũ.',
    ],
    drills: {
      kind: 'speak',
      items: [
        {
          taskVi: 'Nuôi ý ủng hộ này trong 20–25 giây',
          given: 'Shops should close on Sundays. For: time for families',
          model:
            'The strongest argument in favour is that it gives families one day they can count on. Think of a shop assistant whose children are at school all week: if she works every Sunday, they hardly see each other. A day off in the middle of the week isn’t the same, because nobody else is at home to share it.',
          whyVi: 'Ý, ví dụ một người bán hàng, rồi lý do vì sao ngày nghỉ khác không thay được.',
        },
        {
          taskVi: 'Nuôi ý phản đối này trong 20–25 giây',
          given: 'Shops should close on Sundays. Against: lost business',
          model:
            'On the other side of the argument, Sunday is one of the busiest days of the week for many shops. If their doors are closed, customers won’t wait until Monday. They’ll order from a website that never sleeps. So the law might end up harming the small family businesses that it was supposed to protect.',
          whyVi: 'Đi tới một hệ quả ngược với ý định của luật, thay vì chỉ nói "they lose money".',
        },
        {
          taskVi: 'Kết luận trong 10–15 giây',
          given: 'Shops should close on Sundays. Your conclusion',
          model:
            'On balance, I’d prefer to leave the decision to each shop, provided that no one can be forced to work on a Sunday. That way we protect the workers without telling everybody else how to spend their weekend.',
          whyVi: 'Có lập trường, có điều kiện ("provided that"), và nói được vì sao.',
        },
        {
          taskVi: 'Nuôi ý ủng hộ này trong 20–25 giây',
          given: 'University should be free. For: equal opportunity',
          model:
            'Supporters say that talent isn’t distributed according to income. Take a brilliant student from a poor village. If she looks at the fees and decides not to apply, she isn’t the only one who loses. So does the hospital where she would have worked. Free tuition would mean that places went to the ablest and not to the wealthiest.',
          whyVi: 'Đổi "equal opportunity" thành hình ảnh một cô gái cụ thể, và chỉ ra cả xã hội cùng thiệt.',
        },
        {
          taskVi: 'Nuôi ý phản đối này trong 20–25 giây',
          given: 'University should be free. Against: who pays?',
          model:
            'Critics would reply that nothing is really free: it’s simply paid for by somebody else. A bus driver who left school at sixteen would be paying, through his taxes, for the education of future lawyers. And if the money runs short, classes get bigger and the quality suffers, which helps nobody, least of all the poorer students.',
          whyVi: '"nothing is really free" mở ý, bác tài xế làm ví dụ, rồi thêm hệ quả về chất lượng.',
        },
        {
          taskVi: 'Phần 4: trả lời ngay, khoảng 45 giây',
          given: 'Some people say we would all be healthier with an extra free day each week. What do you think?',
          model:
            'Would we really be healthier with a longer weekend? Some of us would. I’d sleep more, I’d cook properly, and I might even see a dentist. Having said that, an extra day only helps if you know what to do with it. My uncle retired last year, and he’s spent most of it on the sofa. So I’d welcome the free day, but I wouldn’t expect it to work miracles.',
          whyVi: 'Nhắc lại câu hỏi để có thời gian nghĩ, trả lời thẳng, thêm ngoại lệ, rồi kết ngắn.',
        },
      ],
    },
  },
];
