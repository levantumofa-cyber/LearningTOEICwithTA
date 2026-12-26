import type { AptisLesson } from '../../../types/aptis';
import { buildSet } from '../builders';

/** Bài 1–4: bốn phần của bài Đọc. */
export const READING_LESSONS: AptisLesson[] = [
  {
    id: 'bh-r1',
    no: 1,
    skill: 'reading',
    partLabel: 'Đọc phần 1',
    title: 'Tìm ý, đừng tìm từ',
    goalVi: 'Chọn đúng người trong bốn người, kể cả khi hai người cùng nhắc tới một chuyện.',
    blocks: [
      {
        heading: 'Câu hỏi diễn đạt lại, không chép lại',
        bodyVi: 'Câu hỏi nêu ý khái quát, còn trong bài là một chi tiết cụ thể. Thấy đúng từ của câu hỏi trong bài thì nên nghi ngờ.',
        table: {
          headers: ['Trong bài', 'Trong câu hỏi'],
          rows: [
            ['I get up at five every day, even on Sundays.', 'This person is **disciplined**.'],
            ['The tickets could not be refunded, so off I went.', 'This person **had no real choice**.'],
            ['I would never call myself an expert.', 'This person is **modest**.'],
            ['I may well change my mind next year.', 'This person is **not completely certain**.'],
          ],
        },
      },
      {
        heading: 'Ba cái bẫy',
        bodyVi:
          '- **Trùng chủ đề.** Hai người cùng nói về tiền, nhưng chỉ một người than đắt. Hỏi thêm: họ nói **gì** về tiền?\n- **Ý của người khác.** "My brother thinks I am crazy" là ý của người anh, không phải của người viết.\n- **Chuyện đã cũ.** "I used to…", "at first…" là ngày trước. Câu hỏi ở thì hiện tại thì phải tìm ý hiện tại.',
      },
      {
        heading: 'Chỗ hay giấu đáp án',
        bodyVi: 'Đọc kỹ câu đi sau những từ này, vì người viết sắp nói điều họ thật sự nghĩ.',
        examples: [
          { en: 'If I am honest, I only go for the food.', vi: 'Sắp nói lý do thật.' },
          { en: 'Oddly enough, I rarely wear it.', vi: 'Sắp nói điều trái với dự đoán.' },
          { en: 'I suppose that is fair, but I cannot stop.', vi: 'Thừa nhận người khác có lý, rồi vẫn giữ ý mình.' },
        ],
      },
    ],
    stepsVi: [
      'Đọc cả bốn người một lượt, ghi cho mỗi người ba, bốn từ: thái độ gì, vì sao.',
      'Với mỗi câu hỏi, đoán người trước rồi mới quay lại bài tìm câu chứng minh.',
      'Phân vân giữa hai người: tìm câu trong bài làm cho người kia sai.',
      'Bảy câu chia cho bốn người, nên mỗi người thường có một đến ba câu. Có người chưa được chọn lần nào thì xem lại.',
    ],
    practice: buildSet({
      id: 'bh-r1',
      title: 'Bài học 1: Tìm ý, đừng tìm từ',
      readingPeople: {
        topicVi: 'mua đồ cũ',
        people: [
          {
            name: 'Greta',
            text: 'Almost nothing in my flat is new, and visitors always ask which expensive shop the lamp came from. It came from a skip. I started out of necessity when I was a student, and by the time I could afford new things, I had lost all interest in them. A new table is just a table, whereas mine has somebody’s initials carved underneath. My partner complains that we are running out of room, and I suppose that is fair. Even so, I find it painful to walk past anything that might still have some life in it.',
          },
          {
            name: 'Hamid',
            text: 'I run a small repair shop, so you might expect me to be enthusiastic about second-hand goods. With clothes, books and furniture, I am. With anything that plugs into the wall, I would urge people to think twice. Every week somebody brings me a bargain heater with a cable that could start a fire, and they are annoyed with me when I refuse to mend it. A low price tells you nothing about what a machine has been through. Ask the seller to switch it on in front of you, and if they make excuses, walk away.',
          },
          {
            name: 'Ines',
            text: 'My daughters, who are fifteen and seventeen, get all their clothes through an app, worn by strangers and posted in recycled envelopes. When I was their age, I wore my cousin’s old coat and prayed that nobody would notice. They show theirs off. I was proud of them until I realised how many parcels were arriving. They sell a dress as soon as they have been photographed in it, and then they buy the next. It may be better than the high street, but I am not convinced that we can call it consuming less.',
          },
          {
            name: 'Kenji',
            text: 'I collect old cameras, and I would like to say that it is about the history or the craftsmanship. If I am honest, it is the hunt. I get up at five on Sundays, drive for an hour and walk round a freezing field with a torch. Nine times out of ten, I come home with nothing but a cup of bad coffee. The tenth time, I find something that the seller has not recognised, and I am happy for a month. Oddly enough, once a camera is clean and on the shelf, I hardly ever look at it again.',
          },
        ],
        statements: [
          ['This person warns others to be careful with certain products.', 'Hamid', 'Hamid khuyên nghĩ kỹ khi mua đồ cắm điện.'],
          ['This person enjoys searching for things more than owning them.', 'Kenji', '"it is the hunt": Kenji thích đi săn; máy ảnh đặt lên kệ rồi thì hầu như không nhìn tới.'],
          ['This person has noticed a change in attitudes between generations.', 'Ines', 'Ngày trước Ines xấu hổ vì áo cũ, còn hai con gái thì khoe.'],
          ['This person buys used things by choice and no longer because of money.', 'Greta', 'Ban đầu vì thiếu tiền, tới khi mua được đồ mới thì đã hết thích.'],
          ['This person doubts whether a trend is as green as it appears.', 'Ines', '"I am not convinced that we can call it consuming less".'],
          ['This person likes objects that show signs of a previous owner.', 'Greta', 'Greta thích cái bàn có chữ cái tên của ai đó khắc bên dưới.'],
          ['This person’s professional judgement is not always welcome.', 'Hamid', 'Khách bực mình khi Hamid từ chối sửa đồ không an toàn.'],
        ],
      },
    }),
  },
  {
    id: 'bh-r2',
    no: 2,
    skill: 'reading',
    partLabel: 'Đọc phần 2',
    title: 'Tiêu đề là ý của cả đoạn',
    goalVi: 'Loại được tiêu đề chỉ khớp một chi tiết, và tìm ra câu chứa ý chính của đoạn.',
    blocks: [
      {
        heading: 'Ý chính hay nằm ở đâu',
        bodyVi:
          'Nhiều đoạn mở bằng điều mọi người vẫn nghĩ, rồi lật lại. Ý chính nằm **sau** chỗ lật, không nằm ở câu đầu.',
        table: {
          headers: ['Tín hiệu', 'Sau đó là'],
          rows: [
            ['However, … / Yet …', 'ý người viết muốn nói'],
            ['What changed was … / The real reason is …', 'nguyên nhân chính'],
            ['The records tell a different story.', 'sự thật trái với dự đoán'],
            ['… , critics argue. Supporters reply that …', 'đoạn nêu tranh luận, xem bên nào chiếm nhiều câu hơn'],
          ],
        },
      },
      {
        heading: 'Ba kiểu tiêu đề sai',
        table: {
          headers: ['Kiểu sai', 'Cách nhận ra'],
          rows: [
            ['Nhắc một chi tiết có thật', 'Chỉ khớp một câu, các câu khác không liên quan'],
            ['Dùng lại từ nổi bật trong đoạn', 'Trùng từ nhưng quan hệ sai, ví dụ đoạn nói nỗi lo **không** xảy ra'],
            ['Đúng với cả bài', 'Đặt vào đoạn nào cũng được, nên không phải tiêu đề của riêng đoạn này'],
          ],
        },
      },
      {
        heading: 'Câu hỏi để tự kiểm tra',
        bodyVi: 'Nếu xóa đoạn này đi, bài sẽ mất điều gì? Trả lời trong năm, sáu từ tiếng Việt rồi mới nhìn danh sách tiêu đề.',
      },
    ],
    stepsVi: [
      'Đọc lướt cả bài trong ba phút để biết bài đi từ đâu tới đâu.',
      'Đọc từng đoạn, tự đặt một tiêu đề tiếng Việt, rồi tìm tiêu đề gần nhất.',
      'Làm đoạn dễ trước. Bỏ những tiêu đề đã dùng thì đoạn khó còn ít lựa chọn.',
      'Cuối cùng thử đặt tiêu đề thừa vào từng đoạn: nếu nó hợp hơn thì đổi.',
    ],
    practice: buildSet({
      id: 'bh-r2',
      title: 'Bài học 2: Tiêu đề là ý của cả đoạn',
      readingHeadings: {
        title: 'Borrowing instead of buying',
        paragraphs: [
          [
            'The average electric drill is said to be used for less than twenty minutes in its entire life. It is bought to put up a shelf, admired briefly and then returned to its box, where it waits, sometimes for decades, for another shelf. The same could be said of tents, sewing machines, cake tins in the shape of a dinosaur and the ladder that blocks the hallway. We own these things not because we use them but because one day we might. Multiply one idle drill by every household in the street, and the waste becomes difficult to defend.',
            'Owned by everyone, used by hardly anyone',
            'Cả đoạn nói về đồ ai cũng mua mà gần như không dùng. Cái khoan chỉ là ví dụ.',
          ],
          [
            'A “library of things” is one answer, and the principle could hardly be simpler. Members pay a small annual fee, browse the shelves or the website, and take home a carpet cleaner for the weekend just as they might a novel. Most of the stock has been donated by people who were only too glad to see the back of it. A volunteer checks that each item works, explains how to use it and, on its return, makes sure that all the pieces are still in the box. There are fines for lateness, though they are rarely collected.',
            'How the system operates day to day',
            'Đoạn tả cách vận hành: đóng phí, mượn, kiểm tra, trả, phạt.',
          ],
          [
            'When the first of these libraries opened, the sceptics were quick to explain why they would fail. Borrowers, they said, would break everything, lose the rest and never say sorry. The records tell a different story. In one library that has lent out several thousand items, only a handful have failed to come back, and damage is usually reported with embarrassment and occasionally with a cake. It seems that people take better care of something that belongs to their neighbours than of something that belongs to a company, or even to themselves.',
            'Fears that proved groundless',
            'Ý chính nằm sau "The records tell a different story": nỗi lo mất đồ, hỏng đồ đã không xảy ra.',
          ],
          [
            'What nobody had predicted was how long the visitors would stay. Somebody who comes in for a hedge trimmer gets into conversation with a retired electrician, and an hour later the two of them are bent over a broken toaster. Repair evenings have grown out of these encounters, as have a toy exchange and a choir. Ask the members why they renew, and remarkably few of them mention saving money. They are far more likely to tell you the names of the people they have met.',
            'More than a place to pick up tools',
            'Người ta quay lại vì gặp gỡ, không phải vì tiết kiệm. Đây là lợi ích ngoài việc mượn đồ.',
          ],
          [
            'None of this guarantees survival. Many of these libraries depend on a grant that will run out, a building that is due to be sold or one exhausted organiser who has not had a holiday in three years. Fees cover the electricity, but not much else. Those that have lasted tend to have found a partner, typically the town council or an existing public library, which provides a roof and a salary in return for the crowd that comes through the door. Goodwill can open a library of things. Keeping it open calls for something more solid.',
            'Why enthusiasm alone is not enough',
            'Lòng nhiệt tình mở được thư viện, nhưng muốn duy trì phải có tiền và đối tác.',
          ],
        ],
        extra: 'The risks of lending to strangers',
      },
    }),
  },
  {
    id: 'bh-r3',
    no: 3,
    skill: 'reading',
    partLabel: 'Đọc phần 3',
    title: 'Điền từ: nhìn câu trước và câu sau',
    goalVi: 'Biết chỗ trống đang kiểm tra điều gì, vì cả ba phương án đều đúng ngữ pháp.',
    blocks: [
      {
        heading: 'Ba loại chỗ trống',
        table: {
          headers: ['Loại', 'Tìm manh mối ở', 'Ví dụ'],
          rows: [
            ['Từ nối', 'quan hệ giữa hai câu', 'Even so, … / As a result, …'],
            ['Cụm cố định', 'từ đứng ngay cạnh', 'for the time **being**, if **anything**'],
            ['Từ mang thái độ', 'câu sau khen hay chê', 'the plan was **sensible** / **reckless**'],
          ],
        },
      },
      {
        heading: 'Từ nối hay bị nhầm',
        table: {
          headers: ['Từ nối', 'Dùng khi'],
          rows: [
            ['**On the contrary**', 'câu trước phủ định, câu sau nói điều ngược lại là đúng'],
            ['**By contrast**', 'so sánh hai người, hai nơi, hai thời điểm'],
            ['**Even so / Nevertheless**', 'thừa nhận câu trước, nhưng kết luận vẫn thế'],
            ['**Indeed**', 'nói thêm cho mạnh ý câu trước'],
            ['**Consequently**', 'câu sau là kết quả của câu trước'],
          ],
        },
        examples: [
          { en: 'He wasn’t bored. On the contrary, he asked for more.', vi: 'Không chán, mà ngược lại còn đòi thêm.' },
          { en: 'The road is narrow. Even so, buses use it every day.', vi: 'Đường hẹp, dù vậy xe buýt vẫn chạy.' },
          { en: 'It was cold. Indeed, it was the coldest night of the year.', vi: 'Lạnh, đúng ra là đêm lạnh nhất năm.' },
        ],
      },
    ],
    stepsVi: [
      'Đọc hết bài trước khi điền, để biết người viết khen hay chê.',
      'Trước mỗi chỗ trống, che phương án và tự đoán một từ.',
      'Với từ nối: nói quan hệ hai câu bằng tiếng Việt (vì thế, dù vậy, ngược lại) rồi chọn.',
      'Điền xong đọc lại cả đoạn một mạch. Chỗ nào phải dừng lại để hiểu là chỗ có thể sai.',
    ],
    practice: buildSet({
      id: 'bh-r3',
      title: 'Bài học 3: Điền từ, nhìn câu trước và câu sau',
      readingGaps: {
        title: 'Getting lost on purpose',
        text: 'Not long ago, being lost was an ordinary part of travelling. Drivers pulled over to argue about maps, walkers asked strangers for help, and almost everybody had a story about a wrong turning that led somewhere wonderful. Satellite navigation has all but put an end to this. We now reach our destination quickly, safely and, in many cases, without the [[1]] idea of how we got there.\n\nPsychologists who study the subject point out that finding your own way is hard work for the brain. It has to notice landmarks, estimate distances and constantly update a mental picture of the area. Following a voice that says “turn left” demands none of this. [[2]], people who have driven a route with such instructions often prove unable to draw even a rough sketch of it afterwards. They were there in body, but their attention was [[3]].\n\nDoes this matter? For a delivery driver with sixty parcels, clearly not. Nobody is suggesting that we should throw away a tool that has saved so much time and so many marriages. [[4]], there may be something to be said for switching it off occasionally, on a Sunday afternoon when nothing depends on being punctual. Those who try it report that the first ten minutes are uncomfortable. After that, streets they have driven through for years begin to look [[5]], as though somebody had turned up the lights.\n\nYou will probably take longer to arrive, and you may not arrive at all. But the places that we find by accident have a way of staying with us, [[6]] the ones we were guided to are forgotten before the engine is cold.',
        gaps: [
          ['faintest', 'brightest', 'latest', 'Cụm cố định "without the faintest idea": không hề biết. "bright idea" có thật nhưng nghĩa là sáng kiến.'],
          ['Consequently', 'Nonetheless', 'Similarly', 'Não không phải làm gì, vì thế sau đó không vẽ lại được đường: nguyên nhân rồi kết quả.'],
          ['elsewhere', 'intense', 'admired', '"in body, but…": người ở đó mà tâm trí ở chỗ khác.'],
          ['Even so', 'In other words', 'For this reason', 'Thừa nhận công cụ có ích, dù vậy thỉnh thoảng vẫn nên tắt đi.'],
          ['unfamiliar', 'unsafe', 'identical', '"as though somebody had turned up the lights": phố quen bỗng thấy mới lạ.'],
          ['whereas', 'because', 'until', 'So sánh hai loại nơi chốn: nơi tự tìm ra thì nhớ, nơi được chỉ đường thì quên.'],
        ],
      },
    }),
  },
  {
    id: 'bh-r4',
    no: 4,
    skill: 'reading',
    partLabel: 'Đọc phần 4',
    title: 'Hai người viết, hai thái độ',
    goalVi: 'Nắm lập trường của từng người trước, rồi mới chọn cụm từ hợp với lập luận.',
    blocks: [
      {
        heading: 'Nhượng bộ rồi phản bác',
        bodyVi:
          'Cả hai người đều hay thừa nhận một điểm của phía bên kia trước khi nói ý mình. Chỗ trống nằm **sau** từ lật thì phải theo ý người viết, không theo phần nhượng bộ.',
        table: {
          headers: ['Mở đầu', 'Nghĩa là'],
          rows: [
            ['I accept that … / It is true that … / Of course …', 'thừa nhận, sắp có "but"'],
            ['I was prepared to be angry.', 'đã nghĩ thế, rồi đổi ý'],
            ['This misses the point.', 'lập luận kia sai trọng tâm'],
            ['… , as if this were news.', 'chuyện ai cũng biết, không đáng bàn'],
          ],
        },
      },
      {
        heading: 'Thử ngược',
        bodyVi:
          'Chọn xong, đọc tiếp **câu sau**. Câu sau thường giải thích hoặc cho ví dụ cho cụm vừa điền. Nếu thay bằng phương án ngược nghĩa mà câu sau vẫn hợp, bạn chưa tìm ra manh mối thật.',
        examples: [
          { en: 'The plan was cheap, but it was also short-sighted. Within a year, we had to start again.', vi: '"start again" giải thích cho "short-sighted".' },
        ],
      },
    ],
    stepsVi: [
      'Đọc câu đầu và câu cuối của mỗi bài, ghi một từ cho mỗi người: ủng hộ, phản đối hay ủng hộ có điều kiện.',
      'Điền từng chỗ trống theo lập trường đó.',
      'Đọc câu ngay sau chỗ trống để kiểm tra.',
      'Dành khoảng 20 phút cho phần này, vì nó khó nhất và nằm ở cuối bài.',
    ],
    practice: buildSet({
      id: 'bh-r4',
      title: 'Bài học 4: Hai người viết, hai thái độ',
      readingTwoTexts: {
        topicVi: 'có nên tin số sao đánh giá trên mạng?',
        passages: [
          {
            title: 'Writer A',
            text: 'Before I booked my last holiday, I read one hundred and forty reviews of the same hotel. Ridiculous, perhaps, but I have not had a genuinely bad trip since I started doing so. People like to point out that some reviews are fake, as if this were news. Of course they are. That is why nobody with any sense relies on [[1]]. What you look for is the pattern: if thirty strangers mention the noise, there is noise. Before such sites existed, a restaurant beside a famous square could serve terrible food for decades, because its customers [[2]]. Today it has to cook properly or close. I do feel sorry for the owner of a small café who has one bad evening and is punished for it. On the whole, however, ratings have [[3]], and I would hate to go back to trusting the brochure.',
          },
          {
            title: 'Writer B',
            text: 'I have owned a bookshop for nineteen years, and I can tell you precisely when my customers stopped asking me questions. They used to come in and say, “I have just lost my father. What should I read?” Now they hold up a telephone and ask whether I stock whatever has four and a half stars. There is nothing wrong with the books on those lists. The trouble is that they are [[4]]. A rating tells you what most people quite liked, and the books that change somebody’s life are rarely the ones that most people quite liked. My own favourite novel has three stars, because half of its readers [[5]]. I do not blame anyone for wanting to avoid a disappointment. But a person who is never disappointed has never taken a risk, and a shelf chosen by the crowd can teach you nothing about [[6]].',
          },
        ],
        gaps: [
          ['a single opinion', 'the general picture', 'what other guests say', 'Câu sau nói phải tìm "the pattern", tức là không dựa vào một ý kiến lẻ.'],
          ['were never going to return', 'had read about it in advance', 'knew the owner personally', 'Quán cạnh quảng trường nổi tiếng sống nhờ khách du lịch ghé một lần, nên nấu dở vẫn đông.'],
          ['shifted power to the customer', 'made travelling more stressful', 'been kind to small businesses', '"On the whole, however": kết luận ủng hộ. Quán phải nấu tử tế hoặc đóng cửa, tức là khách có quyền hơn.'],
          ['the same everywhere', 'badly written', 'difficult to obtain', 'Câu trước đã nói sách không dở. Vấn đề là ai cũng đọc cùng một danh sách theo số đông.'],
          ['gave up in despair', 'could not put it down', 'have bought it twice', 'Chỉ có ba sao vì một nửa người đọc bỏ dở.'],
          ['your own taste', 'other people', 'popular writers', 'Kệ sách do đám đông chọn không cho bạn biết mình thích gì.'],
        ],
      },
    }),
  },
];
