import type { AptisLesson } from '../../../types/aptis';
import { buildSet, man, woman } from '../builders';

/** Bài 5–8: bốn phần của bài Nghe. Sửa lời thoại thì phải tạo lại file giọng đọc (scripts/audio). */
export const LISTENING_LESSONS: AptisLesson[] = [
  {
    id: 'bh-l1',
    no: 5,
    skill: 'listening',
    partLabel: 'Nghe phần 1',
    title: 'Đợi hết câu rồi hãy chọn',
    goalVi: 'Không mắc bẫy thông tin được nói ra rồi rút lại ngay sau đó.',
    blocks: [
      {
        heading: 'Thông tin bị rút lại',
        bodyVi: 'Đoạn nghe nhắc tới cả bốn phương án. Ba cái bị gạt đi, thường bằng những cách nói này.',
        table: {
          headers: ['Nghe thấy', 'Nghĩa là'],
          rows: [
            ['I **did think about** moving it, but …', 'đã cân nhắc, không làm'],
            ['We **were going to** drive.', 'kế hoạch đã bỏ'],
            ['I **originally said** two thousand words.', 'con số này sắp đổi'],
            ['It’s **not that** I’m tired, it’s **just** …', 'lý do thật nằm sau "just"'],
            ['I **can’t deny that** the food was good.', 'sắp có lời chê'],
            ['… , **after all**.', 'cuối cùng đổi khác so với dự định'],
          ],
        },
      },
      {
        heading: 'Câu hỏi hỏi điều gì',
        bodyVi:
          '- **What does X want?** Nghe câu nhờ: "Could you just…", "If you’ve still got…", "Would you mind…".\n- **What has changed?** Nghe "now", "instead", "no longer".\n- **Why is X calling?** Lý do thật hay đến muộn: "What I was ringing about is…".',
      },
      {
        heading: 'Dùng hai lượt nghe',
        bodyVi: 'Lượt một chọn đáp án. Lượt hai không nghe lại đáp án đó, mà nghe xem vì sao ba phương án kia sai.',
      },
    ],
    stepsVi: [
      'Đọc câu hỏi và bốn phương án trước khi bấm nghe.',
      'Lượt một: nghe tới hết, không chọn khi mới nghe được nửa đoạn.',
      'Lượt hai: tìm lý do loại từng phương án còn lại.',
      'Phần này là điểm dễ, cố không sai quá một câu.',
    ],
    practice: buildSet({
      id: 'bh-l1',
      title: 'Bài học 5: Đợi hết câu rồi hãy chọn',
      listenShort: [
        {
          contextVi: 'Bạn nghe tin nhắn thoại của một người bạn về cuối tuần.',
          lines: [
            man('Hi Sophie, it’s Mark. Just to let you know, we’re not doing the beach after all, because the forecast’s dreadful. Kate suggested bowling, which I was all for until I saw the prices. So what we’ve settled on is lunch at mine, about one-ish. Don’t bring any food, honestly, I’ve got far too much. But if you’ve still got that folding table, that’d be a lifesaver. There’ll be nine of us, and I can only seat six.'),
          ],
          q: ['What does Mark ask Sophie to bring?', 'some furniture', 'something to eat', 'money for bowling', 'a warm coat', 'Anh dặn đừng mang đồ ăn; thứ anh cần là chiếc bàn gấp vì chỉ đủ chỗ cho sáu người.'],
        },
        {
          contextVi: 'Bạn nghe hai đồng nghiệp nói về một chuyến công tác.',
          lines: [
            woman('How was Lisbon? You must be exhausted.'),
            man('Funnily enough, I slept like a log. The hotel was lovely, and even the flight was on time for once.'),
            woman('So why the long face?'),
            man('Well, the whole point was to get a signature. We had two days of meetings, everybody nodded, everybody smiled, and at the end they told us that the person who actually decides was on holiday.'),
          ],
          q: ['Why is the man disappointed?', 'He did not achieve what he went for.', 'He was unable to sleep at the hotel.', 'He had to come home earlier than planned.', 'He found his hosts rather unfriendly.', 'Mục đích chuyến đi là lấy chữ ký, nhưng người có quyền quyết định lại đi nghỉ.'],
        },
        {
          contextVi: 'Bạn nghe thông báo trong một cửa hàng bách hóa.',
          lines: [
            woman('Good afternoon, shoppers. We’re sorry to announce that the café on the third floor is closed today. However, hot drinks are available from the food hall on the ground floor. Customers who are collecting online orders should note that the collection point is no longer on the second floor. You’ll now find it next to the main entrance, where our staff will be happy to help. The store will be open until nine this evening, as usual.'),
          ],
          q: ['What has moved to a different part of the store?', 'the place for picking up orders', 'the café that serves hot drinks', 'the food hall', 'the main entrance', '"no longer on the second floor… now next to the main entrance": nơi nhận hàng đặt trên mạng. Quán cà phê chỉ đóng cửa.'],
        },
        {
          contextVi: 'Bạn nghe một bác sĩ trả lời phỏng vấn trên đài.',
          lines: [
            man('Listeners often write in to ask which vitamins they should be taking, and I know what they’d like to hear. But for most healthy people, the honest answer is none. They’re not dangerous, by and large. They’re just an expensive habit. If you’ve got thirty pounds a month to spare, spend it on a decent pair of shoes and walk to work. That really would show up in your blood tests.'),
          ],
          q: ['What does the doctor say about vitamins?', 'Most people gain little from them.', 'They can be harmful to healthy people.', 'They should be chosen by a doctor.', 'They work best together with exercise.', 'Ông nói không nguy hiểm, chỉ tốn tiền; đi bộ mới có tác dụng thật.'],
        },
      ],
    }),
  },
  {
    id: 'bh-l2',
    no: 6,
    skill: 'listening',
    partLabel: 'Nghe phần 2',
    title: 'Người nói thật sự nghĩ gì',
    goalVi: 'Hiểu lối nói giảm của người Anh và nhận ra lúc người nói đổi ý.',
    blocks: [
      {
        heading: 'Nói nhẹ mà ý mạnh',
        bodyVi: 'Người Anh ít khi nói thẳng "I hated it". Nghe các câu dưới đây như thể đã được dịch sang nghĩa thật.',
        table: {
          headers: ['Nghe thấy', 'Ý thật'],
          rows: [
            ['It **wasn’t exactly** cheap.', 'đắt'],
            ['It wasn’t **quite what I’d been hoping for**.', 'thất vọng'],
            ['I **could have done without** the rain.', 'mưa làm tôi khó chịu'],
            ['You **could do worse than** start here.', 'nên bắt đầu ở đây'],
            ['I **can’t say** I miss it.', 'không hề nhớ'],
            ['It **grew on me**.', 'lúc đầu không thích, dần dần thích'],
          ],
        },
      },
      {
        heading: 'Từ báo hiệu',
        table: {
          headers: ['Từ', 'Tác dụng'],
          rows: [
            ['**If anything**, …', 'sự thật còn ngược lại với điều người ta nghĩ'],
            ['… , **mind you**.', 'nói thêm một điều trái với câu trước'],
            ['**frankly**, **to be honest**', 'sắp nói ý thật'],
            ['**What I hadn’t foreseen** was …', 'điều bất ngờ, hay được hỏi'],
          ],
        },
      },
      {
        heading: 'Lúc đó và bây giờ',
        bodyVi: 'Câu hỏi "How **did** she feel at first?" khác "How **does** she feel now?". Khi đọc câu hỏi, gạch chân thì của động từ.',
      },
    ],
    stepsVi: [
      'Đọc hai câu hỏi trước. Câu thứ nhất thường ứng với nửa đầu bài nói, câu thứ hai với nửa sau.',
      'Khi nghe một lời khen hoặc chê, chờ xem có "but", "mind you", "if anything" không.',
      'Phương án dùng đúng từ trong bài thường là bẫy; phương án đúng nói lại bằng từ khác.',
      'Lượt nghe thứ hai, kiểm tra thái độ ở câu cuối cùng của bài nói.',
    ],
    practice: buildSet({
      id: 'bh-l2',
      title: 'Bài học 6: Người nói thật sự nghĩ gì',
      listenTalks: [
        {
          contextVi: 'Một giáo viên kể về thời gian dạy học trên một hòn đảo nhỏ.',
          lines: [
            woman('Everyone told me I was mad to take a job in a school with eleven pupils. And on the ferry over, feeling extremely seasick, I was inclined to agree with them. The teaching itself was a revelation, mind you. When you’ve got a five-year-old and a twelve-year-old at the same table, you can’t stand at the front and lecture. They teach each other, and you learn to keep out of the way. I’ve been back on the mainland for six years now, and it’s still how I run my classes, even with thirty of them. What I could have done without was the winter. I don’t mean the cold. It was the boat not coming. You’d be waiting for a letter, or a part for the heating, and you’d look out at those waves and realise that nobody could reach you, and you couldn’t reach anybody. Some people find that peaceful. I’d lie awake. So no, I wouldn’t go back. But if a young teacher asked me whether to apply, I’d carry their suitcase to the harbour myself.'),
          ],
          qs: [
            ['What did the woman learn from teaching on the island?', 'to let pupils help one another', 'to explain things clearly from the front', 'to keep older and younger pupils apart', '"They teach each other, and you learn to keep out of the way": cô vẫn dạy theo cách đó tới bây giờ.'],
            ['What troubled her most about life on the island?', 'the feeling of being cut off', 'the low temperatures in winter', 'the small size of the school', '"I don’t mean the cold. It was the boat not coming": không ai tới được, mình cũng không đi được.'],
          ],
        },
        {
          contextVi: 'Một nghệ sĩ dương cầm nói về việc chơi nhạc ở đám cưới.',
          lines: [
            man('I trained as a classical pianist, and for years I’d tell people I played at weddings in the tone of voice you’d use to admit to a parking fine. It paid the rent. The real career was going to start any minute. Then one Saturday I was playing in a barn, the roof was leaking, and an old couple got up to dance. Nobody else noticed. He had his eyes shut. And I thought, in the concert halls I’ve played in, people cough, they check their programmes, and they go home and discuss my left hand. No one’s ever shut their eyes like that. I still practise the difficult pieces, because my fingers would never forgive me if I stopped. But I’ve given up entering competitions, and I can’t say I’ve missed them. My old teacher was rather upset when I told her. She said it was a waste. I sent her a recording of that couple’s song, and she never mentioned it again. I’ve decided to take that as a compliment.'),
          ],
          qs: [
            ['How did the pianist use to feel about playing at weddings?', 'embarrassed', 'privileged', 'nervous', 'Anh kể ra bằng giọng như thú nhận bị phạt đỗ xe, tức là xấu hổ.'],
            ['What made him change his mind?', 'the way two of the guests reacted', 'the opinion of his former teacher', 'his lack of success in competitions', 'Cụ ông nhắm mắt nhảy theo nhạc; chưa khán giả nào ở phòng hòa nhạc nghe anh như thế.'],
          ],
        },
      ],
    }),
  },
  {
    id: 'bh-l3',
    no: 7,
    skill: 'listening',
    partLabel: 'Nghe phần 3',
    title: 'Đồng ý mà không nói “yes”',
    goalVi: 'Phân biệt câu nào là ý của cả hai người, câu nào chỉ của một người.',
    blocks: [
      {
        heading: 'Câu đáp nào là đồng ý',
        table: {
          headers: ['Câu đáp', 'Nghĩa'],
          rows: [
            ['**Tell me about it.** / **You can say that again.**', 'hoàn toàn đồng ý'],
            ['**I couldn’t agree more.** / **Exactly.**', 'hoàn toàn đồng ý'],
            ['**Same here.** / **I’m exactly the same.**', 'tôi cũng vậy'],
            ['**Fair enough.** / **I’d never thought of it like that.**', 'được thuyết phục, giờ thì đồng ý'],
            ['**Up to a point.** / **I wouldn’t go that far.**', 'chỉ đồng ý một phần, thường tính là không'],
            ['**I’m not so sure.** / **I can’t say I’ve noticed.**', 'không đồng ý'],
          ],
        },
        noteVi: '"I couldn’t agree **more**" là đồng ý hết mức, dù câu có "couldn’t".',
      },
      {
        heading: '“Both” cần hai bằng chứng',
        bodyVi:
          'Chỉ chọn "Both" khi nghe được ý của **cả hai**. Một người nói, người kia im lặng hoặc đổi chủ đề thì chưa phải đồng ý. Ai nêu ý trước không quan trọng.',
      },
      {
        heading: 'Cách ghi nhanh',
        bodyVi: 'Kẻ hai cột M và W bên cạnh sáu ý. Nghe tới đâu đánh dấu cộng hoặc trừ tới đó. Hàng nào có hai dấu cộng là "Both".',
      },
    ],
    stepsVi: [
      'Đọc trước sáu ý, nhớ một từ khóa của mỗi ý.',
      'Đề thật chỉ cho nghe một lần, nên đánh dấu ngay khi nghe, không đợi hết bài.',
      'Sau mỗi ý của người này, chú ý hai, ba từ đầu tiên của người kia.',
      'Các ý thường theo thứ tự bài nghe. Bỏ lỡ một ý thì chuyển sang ý sau.',
    ],
    practice: buildSet({
      id: 'bh-l3',
      title: 'Bài học 7: Đồng ý mà không nói “yes”',
      listenOpinions: {
        contextVi: 'Hai đồng nghiệp nói về khóa đào tạo trực tuyến bắt buộc của công ty.',
        lines: [
          woman('Have you finished that online course yet? The time management one?'),
          man('Last night, at eleven o’clock. Which tells you something about my time management.'),
          woman('I did mine over a few lunch breaks. I have to say, that bit about doing the worst job first has really helped me.'),
          man('Has it? I’d heard all of it before. My mother used to say the same thing, and she didn’t need forty slides.'),
          woman('Forty! I know. They could have said it in ten.'),
          man('Ten would have been generous.'),
          woman('It does save a lot of time, though. With the old courses you’d lose a whole day, and half of that was coffee.'),
          man('Yes, but the coffee was the best part. That’s where you got to talk to people. I’ve got two good friends in this company, and I met both of them on a training day.'),
          woman('Fair enough. I’d never thought of it like that, but you’re right. Nobody ever made a friend by staring at a screen.'),
          man('And did you actually watch all the videos? Be honest.'),
          woman('Every second. Why, didn’t you?'),
          man('I let them run while I did the ironing. You still get the certificate.'),
          woman('You see, that’s what worries me. They’ll look at the numbers upstairs, see that everybody’s passed, and think it’s been a triumph.'),
          man('Oh, I don’t think they’re that naive. They’ve all been doing the ironing too.'),
          woman('There’s another one in March, apparently. Dealing with difficult colleagues.'),
          man('I’ll save you a seat. On my sofa.'),
        ],
        statements: [
          ['The course contained some useful advice.', 'Woman', 'Chị nói phần "doing the worst job first" giúp được chị; anh thì đã nghe hết từ trước.'],
          ['The course was longer than it needed to be.', 'Both', 'Chị: "They could have said it in ten." Anh: "Ten would have been generous."'],
          ['I was already familiar with the content.', 'Man', '"I’d heard all of it before."'],
          ['Training in person helps colleagues to get to know each other.', 'Both', 'Anh nêu ý; chị đáp "Fair enough… you’re right", tức là đã bị thuyết phục.'],
          ['I did not give the videos my full attention.', 'Man', 'Anh để video chạy trong lúc là quần áo; chị xem từng giây.'],
          ['Managers may get a false impression of the results.', 'Woman', 'Chị lo cấp trên tưởng là thành công; anh cho rằng họ không ngây thơ đến thế.'],
        ],
      },
    }),
  },
  {
    id: 'bh-l4',
    no: 8,
    skill: 'listening',
    partLabel: 'Nghe phần 4',
    title: 'Bảng không theo thứ tự bài nói',
    goalVi: 'Bám được bài nói dài khi chỉ nghe một lần, và nhận ra ý đã được diễn đạt lại.',
    blocks: [
      {
        heading: 'Nghe chỗ chuyển mục',
        bodyVi: 'Bài nói lần lượt đi qua bốn mục trong bảng nhưng xáo thứ tự. Nghe thấy những câu này là người nói sắp sang mục khác.',
        table: {
          headers: ['Câu chuyển mục', 'Việc cần làm'],
          rows: [
            ['Let’s begin with … / Take …', 'tìm ngay hàng có từ đó'],
            ['Now, the … / As for … / What about …?', 'chốt hàng cũ, nhảy sang hàng mới'],
            ['And then there’s … / Which brings me to …', 'chốt hàng cũ, nhảy sang hàng mới'],
            ['After that came …', 'mục mới, thường kèm mốc thời gian'],
          ],
        },
      },
      {
        heading: 'Ý trong bảng đã được nói gọn lại',
        table: {
          headers: ['Nghe thấy', 'Trong bảng'],
          rows: [
            ['It’ll see you through ten winters.', 'lasts a long time'],
            ['You’d have to sell your car first.', 'is extremely expensive'],
            ['I’ve never met anyone who got to the end.', 'is difficult to complete'],
            ['People queue round the block for it.', 'is very popular'],
          ],
        },
      },
      {
        heading: 'Người nói hay phủ định trước',
        bodyVi:
          'Mẫu hay gặp: "You’d think that…, but…", "I had imagined that… What I actually learned was…". Phần trước là phương án sai, phần sau là đáp án.',
      },
    ],
    stepsVi: [
      'Đọc cột bên trái trước để biết bốn mục, rồi mới đọc các phương án.',
      'Nghe tên mục, đặt con trỏ vào hàng đó, chờ câu đánh giá của người nói.',
      'Chọn ngay khi nghe được ý, dù chưa chắc.',
      'Lỡ một mục thì bỏ, nghe tiếp mục sau. Cuối bài đoán vào chỗ trống.',
    ],
    practice: buildSet({
      id: 'bh-l4',
      title: 'Bài học 8: Bảng không theo thứ tự bài nói',
      listenTables: [
        {
          contextVi: 'Một chủ doanh nghiệp nói về bốn công việc chị từng làm hồi trẻ.',
          title: 'Lessons from four jobs',
          lines: [
            woman('Students always ask me which business school I went to, and they look rather disappointed when I say that I went to work instead. I’d like to tell you about four jobs. At nineteen I was cleaning hotel rooms, fourteen a day. You’d think it would teach you to be quick, and it does, but that’s not what I took away. People would step over me in the corridor as if I were part of the carpet. I promised myself that in any company of mine, everybody would know the cleaner’s name, and they do. After that came the call centre, which was frankly miserable. What it gave me, though, was a thick skin. When two hundred strangers a day have put the phone down on you, a bank manager saying no is nothing at all. Then I drove a taxi for two years, nights mostly. I had imagined that I’d learn the city. What I actually learned was to keep quiet. If you leave a silence, people will fill it, and they’ll tell you what they really want. I’ve closed more deals by saying nothing than by talking. And the market stall? That was my uncle’s, on Saturdays, and it’s where I learned about money, the hard way. We sold out every week, everybody was delighted, and at the end of the year we’d made a loss. Being busy and being successful, it turns out, are two quite different things.'),
          ],
          rows: [
            ['The market stall', 'High sales do not guarantee a profit.', 'Customers always look for the lowest price.', 'It is hard to work with relatives.', 'Tuần nào cũng bán hết mà cuối năm vẫn lỗ.'],
            ['The hotel', 'Every employee deserves respect.', 'Speed matters more than quality.', 'Guests rarely notice mistakes.', 'Khách bước qua chị như bước qua tấm thảm, nên ở công ty chị ai cũng biết tên người lau dọn.'],
            ['The taxi', 'Silence can be a useful tool.', 'You need to know the city well.', 'People are more honest at night.', 'Im lặng thì người ta tự nói ra điều họ muốn. Biết đường phố là điều chị tưởng sẽ học được.'],
            ['The call centre', 'There is no need to fear rejection.', 'Telephone sales can be effective.', 'Politeness is always rewarded.', 'Hai trăm người một ngày dập máy thì ngân hàng từ chối cũng chẳng là gì ("a thick skin").'],
          ],
        },
      ],
    }),
  },
];
