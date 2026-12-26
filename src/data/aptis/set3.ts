import { buildSet, man, woman } from './builders';

/** Đề 3, tự soạn theo cấu trúc bản Advanced. */
export const APTIS_SET_3 = buildSet({
  id: 'a3',
  title: 'Đề 3',
  grammar: [
    ['Scarcely ___ the door when I realised my keys were inside.', 'had I closed', 'I had closed', 'did I closed', '"Scarcely… when" đứng đầu câu: dùng quá khứ hoàn thành và đảo ngữ.'],
    ['The report recommends that the bridge ___ until further checks are made.', 'be closed', 'is closing', 'to be closed', 'Sau "recommend that" dùng động từ nguyên thể cho mọi ngôi, ở đây là bị động: be closed.'],
    ['Neither of the two candidates ___ suitable for the post.', 'was', 'were being', 'being', '"Neither of + danh từ số nhiều" được coi là số ít trong văn viết.'],
    ['A: Why were your clothes so dirty?\nB: I ___ in the garden all morning.', 'had been working', 'have worked', 'had been worked', 'Việc kéo dài và để lại dấu vết ở một thời điểm quá khứ: quá khứ hoàn thành tiếp diễn.'],
    ['He isn’t used to ___ what to do.', 'being told', 'be told', 'tell', '"be used to" + V-ing; anh ấy được người khác bảo nên là bị động: being told.'],
    ['There’s no point ___ her now. She’ll be asleep.', 'in calling', 'to call', 'for calling', 'Cụm cố định "There’s no point in + V-ing".'],
    ['They live in an old farmhouse, ___ was damaged in the storm.', 'the roof of which', 'which the roof', 'of which roof', '"the roof of which" = mái của ngôi nhà đó, làm chủ ngữ cho "was damaged".'],
    ['We would have stayed longer if it ___ so loud in there.', 'hadn’t been', 'wasn’t being', 'wouldn’t have been', 'Điều kiện không có thật ở quá khứ: vế "if" dùng quá khứ hoàn thành.'],
    ['You ___ me you were bringing six friends! There isn’t enough food.', 'might have told', 'must have told', 'can have told', '"You might have told me" là lời trách: đáng lẽ bạn nên báo.'],
    ['He walked straight past us without so much ___ a glance.', 'as', 'than', 'like', 'Cụm cố định "without so much as": thậm chí không có lấy một.'],
    ['___ hard I try, I can never remember her name.', 'However', 'Whatever', 'Although', '"However + tính từ/trạng từ" = dù… đến mấy.'],
    ['She has ___ experience than anyone else on the team.', 'a great deal more', 'a great many more', 'the most', '"experience" không đếm được nên dùng "a great deal more". "a great many" đi với danh từ đếm được.'],
    ['Rents in the capital are ___ higher than they were a decade ago.', 'considerably', 'very', 'highly', 'Trước so sánh hơn dùng "considerably, far, much"; không dùng "very" hay "highly".'],
    ['He was not so much a politician ___ a poet who happened to win an election.', 'as', 'but', 'than', '"not so much A as B": đúng ra là B hơn là A.'],
    ['I ___ to be having some trouble with this machine.', 'seem', 'am seeming', 'am seemed', '"seem" là động từ trạng thái, không chia tiếp diễn; phần tiếp diễn nằm ở "to be having".'],
    ['A: Will they finish on time?\nB: I ___. They’ve only just started.', 'doubt it', 'doubt so', 'don’t doubt', '"I doubt it" là câu đáp cố định. "so" chỉ đi với think, hope, suppose.'],
    ['A: I’ve never been to an opera.\nB: ___.', 'Neither have I', 'Neither did I', 'So haven’t I', 'Đồng tình với câu phủ định ở hiện tại hoàn thành: "Neither have I".'],
    ['As well as ___ late, he had forgotten his notes.', 'being', 'he was', 'to be', '"As well as" đứng đầu câu thì theo sau là V-ing.'],
    ['Leave now or you’re ___ to miss the start.', 'bound', 'likely that', 'probable', '"be bound to + động từ": chắc chắn sẽ.'],
    ['I distinctly remember ___ the door before we left.', 'locking', 'to lock', 'to have locked', '"remember + V-ing": nhớ là đã làm. "remember to" là nhớ phải làm.'],
    ['She has worked here longer than ___.', 'anyone else', 'no one else', 'the others are', 'Sau "than" dùng "anyone else". Nếu thêm trợ động từ thì phải theo "has worked": "the others have".'],
    ['Twenty years ago, such a decision ___ unthinkable.', 'would have been', 'will have been', 'should be', '"would have been": nói về một điều không có thật trong quá khứ.'],
    ['If you ___ like to take a seat, the doctor will see you shortly.', 'would', 'did', 'could', '"If you would like to…" là lời mời lịch sự, trường hợp hiếm hoi "would" đứng sau "if".'],
    ['Harsh ___ it may seem, the decision was the right one.', 'though', 'however', 'despite', 'Tính từ + "though" (hoặc "as") + chủ ngữ + động từ = mặc dù.'],
    ['It was not until midnight ___ the last guest went home.', 'that', 'when', 'did', 'Cấu trúc "It was not until… that…". Phần sau không đảo ngữ.'],
  ],
  vocab: [
    {
      kind: 'synonym',
      rows: [
        ['deteriorate', 'worsen', 'Xấu đi, xuống cấp.'],
        ['obsolete', 'outdated', 'Lỗi thời, không còn dùng.'],
        ['meticulous', 'careful', 'Tỉ mỉ, cẩn thận từng chút.'],
        ['adversary', 'opponent', 'Đối thủ.'],
        ['endorse', 'support', 'Công khai ủng hộ.'],
      ],
      extra: ['announce', 'generous', 'improve', 'neighbour', 'sudden'],
    },
    {
      kind: 'definition',
      rows: [
        ['a feeling of sadness mixed with pleasure when you think of happy times in the past', 'nostalgia', 'Nỗi hoài niệm.'],
        ['to refuse to buy or do something as a protest', 'boycott', 'Tẩy chay.'],
        ['unable to pay the money that you owe', 'bankrupt', 'Phá sản, vỡ nợ.'],
        ['a short statement that gives only the main points', 'summary', 'Bản tóm tắt. "appendix" là phụ lục cuối sách.'],
        ['to make something last for a longer time', 'prolong', 'Kéo dài. Trái nghĩa "shorten".'],
      ],
      extra: ['appendix', 'forecast', 'jealousy', 'shorten', 'wealthy'],
    },
    {
      kind: 'sentence',
      rows: [
        ['The response to our appeal was ___: we received ten times what we had asked for.', 'overwhelming', 'Quá lớn, áp đảo (về lượng).'],
        ['The company is ___ to avoid another strike.', 'keen', '"be keen to do": rất muốn làm gì.'],
        ['The river is so ___ that nothing can live in it.', 'polluted', 'Bị ô nhiễm.'],
        ['Older drivers are less ___ to taking risks.', 'prone', '"be prone to + danh từ/V-ing": dễ bị, hay. "probable" không đi với chủ ngữ chỉ người.'],
        ['Small firms ___ for almost half of all new jobs.', 'account', '"account for": chiếm (bao nhiêu phần). "explain" không đi với "for" ở nghĩa này.'],
      ],
      extra: ['blunt', 'explain', 'harvested', 'probable', 'scarce'],
    },
    {
      kind: 'pair',
      rows: [
        ['blatant', 'lie', '"a blatant lie": lời nói dối trắng trợn.'],
        ['sworn', 'enemy', '"sworn enemies": kẻ thù không đội trời chung.'],
        ['thriving', 'business', '"a thriving business": việc làm ăn phát đạt.'],
        ['lasting', 'impression', '"a lasting impression": ấn tượng lâu dài.'],
        ['sheer', 'luck', '"by sheer luck": hoàn toàn nhờ may mắn.'],
      ],
      extra: ['advice', 'homework', 'permission', 'temperature', 'traffic'],
    },
    {
      kind: 'sentence',
      rows: [
        ['The minister tried to ___ the seriousness of the problem.', 'downplay', 'Làm như không nghiêm trọng, nói giảm đi.'],
        ['Sales in December ___ all our expectations.', 'exceeded', 'Vượt quá.'],
        ['The two banks plan to ___ next year to form a single company.', 'merge', 'Sáp nhập.'],
        ['He was ___ to six months in prison.', 'sentenced', '"be sentenced to + mức án": bị tuyên án. "convicted" đi với "of + tội".'],
        ['The college agreed to ___ the fee because of her family’s situation.', 'waive', '"waive a fee": miễn phí. Đừng nhầm với "wave" (vẫy tay).'],
      ],
      extra: ['compete', 'convicted', 'deprive', 'hoped', 'wave'],
    },
  ],
  readingPeople: {
    topicVi: 'đổi nghề giữa chừng',
    people: [
      {
        name: 'Oksana',
        text: 'For eleven years I advised companies on tax law, and I was good at it. My clients recommended me, my firm promoted me, and on Sunday evenings I felt sick. Now I run a bakery with two employees. People imagine that it must be relaxing. In fact, I am on my feet from four in the morning, and I have burned both arms more times than I can count. The difference is that by eight o’clock there is bread on the shelf, and by noon it has gone. In my old life, I could work for a year without ever seeing what I had made.',
      },
      {
        name: 'Rafael',
        text: 'Everybody assumes that I walked out of the insurance office one morning and became a nurse. It was nothing like that. I trained in the evenings for three years, saved half my salary and worked weekends in a care home to be certain that I could stand it. I did not breathe a word to anyone at the office, because I had seen what happens to people who are known to be leaving. When I finally announced it, at what they thought was my birthday lunch, my manager laughed. He was still waiting for the joke when I handed him the letter.',
      },
      {
        name: 'Shirin',
        text: 'I left advertising to become a primary school teacher, and I want to be honest about it, because these stories always have the same happy ending. I loved the children. What I could not manage was everything else: the marking until midnight, the meetings, the weekends that disappeared. My own son told his grandmother that I was “at school even when I was at home”. After three years, I went back to the agency on a lower salary than before. I do not regret trying. But if somebody tells you to follow your passion, ask what time it goes home.',
      },
      {
        name: 'Tobias',
        text: 'I have been a chemist, a journalist, a mountain guide and, since last year, a maker of furniture. My mother calls it a lack of character. I would argue that it is really one career with different clothes on. A laboratory teaches you to measure twice, and so does a piece of oak. Interviewing politicians taught me to wait for an answer, which is precisely what you need on a glacier with a frightened tourist. I will admit that I have no pension worth mentioning. On the other hand, I have never once been bored on a Monday.',
      },
    ],
    statements: [
      ['This person prepared for the change with great care.', 'Rafael', 'Rafael học buổi tối ba năm, để dành nửa lương và làm thử cuối tuần.'],
      ['This person has returned to a previous profession.', 'Shirin', 'Shirin quay lại công ty quảng cáo sau ba năm đi dạy.'],
      ['This person enjoys seeing the result of a day’s work.', 'Oksana', 'Tám giờ có bánh trên kệ, trưa đã bán hết; nghề cũ làm cả năm không thấy mình tạo ra gì.'],
      ['This person believes that skills learned in one job are useful in another.', 'Tobias', 'Phòng thí nghiệm dạy đo hai lần, làm báo dạy biết chờ câu trả lời.'],
      ['This person’s family life suffered because of the new job.', 'Shirin', 'Con trai nói mẹ "ở trường ngay cả khi ở nhà".'],
      ['This person kept a plan secret from colleagues.', 'Rafael', '"I did not breathe a word to anyone at the office."'],
      ['This person gave up a job in which they were successful.', 'Oksana', 'Oksana giỏi nghề luật thuế, được khách giới thiệu, được thăng chức, nhưng vẫn bỏ.'],
    ],
  },
  readingHeadings: {
    title: 'Switching off the lights',
    paragraphs: [
      [
        'In January 1994, an earthquake cut off the electricity across much of Los Angeles before dawn. Residents who had rushed out into the darkness looked up, and some of them were alarmed by what they saw. According to a story that has often been repeated since, an observatory in the city received a number of calls from people wanting to know about the strange, silvery cloud that had appeared overhead. They were asking whether it had something to do with the earthquake. It did not. What they were looking at, in many cases for the first time in their lives, was the Milky Way.',
        'A familiar sight that nobody recognised',
        'Thứ người ta tưởng là đám mây lạ chính là dải Ngân Hà, vẫn luôn ở đó.',
      ],
      [
        'It would be comforting to think of this as a peculiarity of one enormous city. It is not. Astronomers who mapped the brightness of the night sky across the planet concluded that roughly one person in three can no longer see our galaxy from home, and in Europe and North America the proportion is considerably higher. Light does not stop at the edge of town. The glow above a large city can spoil the view from a mountain more than a hundred kilometres away, so that even people who have chosen to live in the countryside find that somebody else’s street lamps have followed them there.',
        'A problem that ignores borders',
        'Ánh sáng lan hơn trăm cây số, nơi nào cũng bị ảnh hưởng, không riêng một thành phố.',
      ],
      [
        'Stargazers are hardly the only ones to lose out. For millions of years, the length of the day has told living things when to feed, when to breed and when to travel, and a lamp outside a window can send quite the wrong message. Birds that migrate by night circle illuminated towers until they are exhausted. Newly hatched turtles, which find the sea by heading for the brightest horizon, crawl towards hotels instead. City trees growing beside street lamps have been observed to keep their leaves longer into the autumn, as though nobody had informed them that the summer was over.',
        'When nature receives the wrong signals',
        'Chim, rùa, cây đều bị ánh sáng nhân tạo đánh lừa về giờ giấc và mùa.',
      ],
      [
        'A decade or so ago, there seemed to be good news. The new LED lamps used a fraction of the electricity of the old ones, and councils that were anxious to save money rushed to install them. The trouble is that when something becomes cheap, we tend to use more of it. Places that had never been lit before, such as car parks, cycle paths and the outside walls of offices, suddenly were. Many of the early models also gave off a harsh, bluish light, which scatters in the atmosphere far more than the yellow glow that it replaced. The bills fell. The sky grew brighter.',
        'A solution that made matters worse',
        'Đèn LED tiết kiệm điện nhưng vì rẻ nên lắp nhiều hơn, trời càng sáng.',
      ],
      [
        'Any proposal to turn lights down meets the same objection: surely it will put people at risk. The evidence is less clear than one might expect. When researchers in Britain compared areas where the lamps had been dimmed or switched off for part of the night with areas where nothing had changed, they found no overall increase in accidents or crime. A badly designed light may even be dangerous, because it dazzles drivers and creates deep shadows in which somebody can hide. What matters, it seems, is not how much light there is but whether it falls where it is needed.',
        'Brighter does not always mean safer',
        'Nghiên cứu ở Anh không thấy tai nạn hay tội phạm tăng khi giảm đèn; đèn chói còn có thể gây nguy hiểm.',
      ],
      [
        'Some communities have discovered that darkness can even be an asset. Remote villages that once apologised to visitors for having no nightlife now advertise the fact. By replacing their lamps with shielded ones that point only at the ground, they can apply for official recognition as a dark-sky area, and with it comes a new kind of tourist: one who arrives in the middle of winter, stays for several nights and needs hot soup at three in the morning. Hotels that used to close in October are fully booked, and their owners have learned to complain about the full moon.',
        'Turning a weakness into an attraction',
        'Làng xa xôi không có gì chơi buổi tối nay dùng chính bóng tối để hút khách.',
      ],
      [
        'Perhaps the most hopeful thing about this form of pollution is how readily it can be undone. Plastic will drift about the oceans for centuries, and the carbon that we release today will still be warming our great-grandchildren. Light, by contrast, leaves nothing behind. The moment a lamp is switched off, the damage stops and the stars return, exactly where they have always been. No new technology has to be invented, and nobody has to sit in the dark. We need only ask, before pressing the switch, who the light is for, and whether they are actually there.',
        'Damage that can be reversed at once',
        'Khác với nhựa hay khí carbon, tắt đèn là hết ô nhiễm ngay.',
      ],
    ],
    extra: 'The rising price of electricity',
  },
  readingGaps: {
    title: 'The art of the apology',
    text: 'We are taught to apologise almost as soon as we can speak, and yet very few adults are any good at it. Listen to a politician, or indeed to your own family over Sunday lunch, and you will notice how often an apology is really something else in disguise. “I am sorry if anybody was offended” is a classic example. It sounds polite, but it quietly moves the blame on to the listener for being offended, [[1]] accepting it on behalf of the speaker.\n\nPeople who have studied the subject tend to agree on what a proper apology contains. It names the thing that was done wrong. It shows some understanding of the effect on the other person. It offers to put matters right, where that is possible, and it does not include the word “but”. This last point is harder than it looks. Whatever comes before “but” is usually [[2]] by whatever comes after it: “I’m sorry I shouted, but you were late” is not an apology at all. It is an accusation with good manners.\n\nTiming matters too, although not in the way that one might imagine. An apology that arrives within seconds can seem automatic, as if the speaker simply wanted the conversation to be over. The person who has been hurt often needs to feel [[3]] first. Those who have had the chance to explain why they are upset seem more willing to forgive. [[4]] later, in other words, may be better than immediately, provided that “later” does not turn into “never”.\n\nWhy, then, do we find it so difficult? Partly because we fear that admitting a fault will make us look weak. If [[5]], the opposite appears to be true. We tend to trust the doctor, the manager or the friend who can say “I got that wrong” without being forced to, and to remember for years the one who could not.',
    gaps: [
      ['rather than', 'as well as', 'in addition to', 'Câu xin lỗi giả đẩy lỗi sang người nghe **thay vì** nhận về mình.'],
      ['cancelled', 'introduced', 'strengthened', 'Ví dụ ngay sau cho thấy vế sau "but" xóa mất lời xin lỗi ở vế trước.'],
      ['heard', 'blamed', 'forgiven', 'Câu sau: được giải thích vì sao mình buồn, tức là được lắng nghe.'],
      ['Slightly', 'Hardly', 'Suddenly', '"Slightly later… may be better than immediately": muộn hơn một chút.'],
      ['anything', 'nothing', 'something', 'Cụm cố định "If anything": có chăng thì sự thật còn ngược lại.'],
    ],
  },
  readingTwoTexts: {
    topicVi: 'xã hội không tiền mặt?',
    passages: [
      {
        title: 'Writer A',
        text: 'I cannot remember when I last touched a banknote, and I do not miss it. My telephone pays for the bus, the coffee and the plumber, and at the end of the month it tells me, with brutal honesty, [[1]]. When I carried cash, it simply evaporated. There is a public benefit too. Shops that have stopped taking cash are [[2]], which is no small matter for an assistant who has to lock up alone at night, and it is far harder to cheat on your taxes when every payment leaves a trace. I accept that a few people find the change difficult, and they should be given patient, practical help. But we did not keep the gas lamps burning because somebody disliked electricity. The sensible response to those who are struggling is to teach them, not to [[3]].',
      },
      {
        title: 'Writer B',
        text: 'My father is eighty-four, and he has done his sums in coins and notes since he was six. Last month, a café refused to serve him because it was no longer [[4]]. He was not confused. He had the money in his hand. We are told that he should “learn”, as though the fault were his. Meanwhile, those of us who can use the technology rarely stop to ask what happens when it fails. Last winter, a storm cut off our town for two days, and the only shop that could trade was the one with an old-fashioned till. A system that is so convenient and [[5]] deserves a little less faith. Nor do I like the idea that a bank should know what I eat, read and drink. Cash asks no questions. For many people, that is not nostalgia but [[6]].',
      },
    ],
    gaps: [
      ['where my money goes', 'how little I earn', 'which bank to choose', 'Câu sau: hồi dùng tiền mặt thì tiền "bốc hơi", không biết đã tiêu vào đâu.'],
      ['hardly worth robbing', 'often short of customers', 'quicker to serve', '"no small matter" với nhân viên khóa cửa một mình ban đêm: chuyện an toàn, tức là không có gì để cướp.'],
      ['hold everybody else back', 'leave them to manage alone', 'raise the price of electricity', 'Người viết A ủng hộ thay đổi: nên dạy người gặp khó, đừng bắt cả xã hội dừng lại chờ.'],
      ['willing to accept cash', 'open at lunchtime', 'popular with the young', 'Ông có tiền trong tay mà quán không phục vụ, vì quán không nhận tiền mặt nữa.'],
      ['so easily broken', 'so easy to learn', 'so cheap to run', 'Ví dụ bão làm cả thị trấn không thanh toán được: hệ thống tiện nhưng dễ hỏng.'],
      ['a form of independence', 'a lack of education', 'a waste of time', '"Cash asks no questions": không bị ngân hàng theo dõi, tức là được tự do.'],
    ],
  },
  listenShort: [
    {
      contextVi: 'Bạn nghe tin nhắn thoại của một người mẹ gửi cho con gái.',
      lines: [
        woman('Hello, darling, it’s only me. Now, don’t panic, the house hasn’t burned down. You remember the boiler man, the one who wanted two thousand pounds? Well, your father had a look at it on Saturday, pressed something, and it’s been working perfectly ever since. So that cheque you very kindly offered to send, please don’t. Spend it on something nice for the children. Anyway, that’s all it was. You needn’t ring back. We’re off to your aunt’s in a minute.'),
      ],
      q: ['Why is the woman calling her daughter?', 'to say that she no longer needs money', 'to ask for help with a repair', 'to invite the family to her sister’s house', 'to let her know about a fire', 'Lò sưởi đã chạy lại nên bà bảo con đừng gửi tấm séc nữa.'],
    },
    {
      contextVi: 'Bạn nghe hai người nói về việc chọn căn hộ.',
      lines: [
        woman('So, which one are you going for? The one by the park, surely. That balcony!'),
        man('It’s lovely, I know, and it’s actually the cheaper of the two. But I went back on Tuesday at eleven in the morning, and there’s a school right behind it.'),
        woman('Is that a problem? I thought you liked children.'),
        man('I do. I also work nights at the hospital. The other place faces a car park and it’s got no view at all, but you could hear a pin drop.'),
      ],
      q: ['What is most important to the man in a flat?', 'being able to sleep during the day', 'having a pleasant view', 'paying as little rent as possible', 'living close to his work', 'Anh làm ca đêm nên cần yên tĩnh ban ngày; căn anh nghiêng về vừa đắt hơn vừa không có cảnh.'],
    },
    {
      contextVi: 'Bạn nghe hướng dẫn viên nói với đoàn khách ở một nhà thờ lớn.',
      lines: [
        man('Right, that’s the end of the tour, but you’re very welcome to stay. If you’d like to see the library, you’ll have to be quick, because it closes in ten minutes. The gardens are open until dusk. What I’d normally tell everybody to do is go up the tower, but in this wind they’ve had to shut it, I’m afraid. Your tickets are valid for a year, though, so do come back on a calmer day. It’s worth every one of those three hundred steps.'),
      ],
      q: ['What does the guide recommend that visitors do on another day?', 'climb the tower', 'visit the library', 'walk around the gardens', 'take a longer tour', 'Tháp đóng cửa vì gió; vé dùng được một năm nên ông khuyên quay lại để leo.'],
    },
    {
      contextVi: 'Bạn nghe một phi công trả lời phỏng vấn.',
      lines: [
        woman('People always want to hear about storms, and I have to disappoint them. In twenty years, I’ve been bored far more often than I’ve been frightened. Landing at night in heavy rain, that’s what we train for, and I actually rather enjoy it. No, the part of the job I’ve never got used to is standing at the door, two hours late, while a hundred and eighty people walk past and tell me that I’ve ruined their holiday. There’s no simulator for that.'),
      ],
      q: ['What does the pilot find most difficult?', 'facing unhappy passengers', 'flying in bad weather', 'coping with boredom', 'being away from home', '"the part of the job I’ve never got used to": đứng ở cửa nghe khách trách vì trễ giờ.'],
    },
    {
      contextVi: 'Bạn nghe một quản lý nói chuyện với nhân viên mới.',
      lines: [
        man('You’ll make mistakes this month. Everyone does, and frankly I’d be suspicious if you didn’t. We’ve got a big blue folder with all the procedures, and I won’t pretend that anybody’s ever read it. There’s only one thing I’d ask. If something goes wrong, don’t spend an hour trying to fix it quietly. Come and find me while it’s still small. I’ve never been angry with anyone for telling me something too early.'),
      ],
      q: ['What does the manager want new staff to do?', 'report problems without delay', 'study the written procedures', 'avoid making mistakes', 'solve problems on their own', '"Come and find me while it’s still small": báo ngay, đừng tự sửa âm thầm.'],
    },
  ],
  listenTalks: [
    {
      contextVi: 'Một phụ nữ kể chuyện học bơi ở tuổi sáu mươi.',
      lines: [
        woman('I was sixty when I finally learned to swim. My doctor had been on at me for years about exercise, but it wasn’t that. My granddaughter asked me to come into the sea with her, and I made up some excuse about my hair. She looked at me the way you’d look at somebody who’d told a very poor lie. So I booked lessons. I’d been dreading the other people in the class, all those strong young things. As it turned out, there were five of us, all over fifty, and we were all equally hopeless. No, what I found hard was putting my face in the water. My brain simply would not allow it. The instructor, who can’t have been more than twenty, didn’t try to persuade me. She told me to count the tiles on the bottom and let her know how many there were. I was so busy counting that I forgot to be afraid. I’ve used that trick for all sorts of things since. I had a difficult meeting with my bank last month, and I counted the pens.'),
      ],
      qs: [
        ['Why did the woman decide to learn to swim?', 'She felt ashamed in front of her granddaughter.', 'Her doctor had told her to take more exercise.', 'She wanted to meet people of her own age.', 'Bà viện cớ sợ ướt tóc, cháu nhìn là biết bà nói dối. Lời bác sĩ thì "it wasn’t that".'],
        ['How did the instructor help her?', 'by giving her something else to think about', 'by explaining that the water was safe', 'by letting her watch the other students', 'Cô bảo đếm gạch dưới đáy; bận đếm nên quên sợ.'],
      ],
    },
    {
      contextVi: 'Một nhà khoa học nói về những thí nghiệm thất bại.',
      lines: [
        man('In my office, there’s a drawer that my students call the graveyard. It’s where I keep the results of every experiment that didn’t work, and it’s much fuller than the shelf of the ones that did. Now, when you read a scientific journal, you’d think that we never fail at all, because nobody publishes a paper that says, “We tried this, and nothing happened.” I used to think that was just a matter of pride. Then, at a conference, I met a woman from Brazil who’d wasted two years on exactly the same idea that I had wasted two years on. If either of us had said so in public, the other could have been spared the trouble. That was the evening we decided to open the drawer, so to speak. We set up a website where anyone can post a failure. We’d expected perhaps a dozen contributions. We had four hundred in the first year, mostly from young researchers. What moves me is not the science, to be honest. It’s the messages underneath, saying, “Thank you. I thought it was only me.”'),
      ],
      qs: [
        ['What made the man change his attitude to failed experiments?', 'discovering that a colleague had repeated his mistake', 'having a paper rejected by a journal', 'reading what his students had written', 'Chị đồng nghiệp ở Brazil cũng mất hai năm cho đúng ý tưởng ấy, vì không ai công bố thất bại.'],
        ['What does he value most about the website?', 'It makes researchers feel less alone.', 'It has led to important discoveries.', 'It attracts attention to his own work.', '"What moves me is not the science": là những lời nhắn "I thought it was only me".'],
      ],
    },
    {
      contextVi: 'Một quản lý khách sạn nói về việc bỏ bữa sáng tự chọn.',
      lines: [
        woman('When I announced that we were getting rid of the breakfast buffet, my own staff thought I’d lost my mind. Guests love a buffet. Or rather, they love the idea of it. I’d been watching them for months. They’d fill three plates, eat one and leave looking slightly ashamed of themselves, and we’d throw away enough food each morning to feed the street. So now we bring you a small menu, and you order what you like, as often as you like. I was prepared for complaints, and we had them, for about a fortnight. What I hadn’t foreseen was the effect on the kitchen. The cooks used to be invisible. Now people send messages back to them, and one gentleman asked to shake somebody’s hand over an omelette. We’ve had three cooks turn down better-paid jobs since then. As for the savings, they’re real enough, but they’re smaller than the newspapers made out, because cooking to order takes more hands. If you’re only doing it for the money, I wouldn’t bother.'),
      ],
      qs: [
        ['Why did the woman get rid of the buffet?', 'She was unhappy about the waste.', 'The guests had stopped using it.', 'Her staff had complained about it.', 'Khách lấy ba đĩa ăn một, đồ ăn đổ đi mỗi sáng đủ nuôi cả phố.'],
        ['Which result of the change surprised her?', 'the greater satisfaction of the cooks', 'the large amount of money saved', 'the number of complaints from guests', '"What I hadn’t foreseen was the effect on the kitchen": đầu bếp được khen và không muốn nghỉ. Tiền tiết kiệm thì ít hơn báo nói.'],
      ],
    },
  ],
  listenOpinions: {
    contextVi: 'Hai người bạn vừa xem xong một bộ phim chuyển thể từ tiểu thuyết.',
    lines: [
      man('Well, I need a minute before I say anything. That last scene, on the station platform.'),
      woman('I know. I’m still shaking. And hardly a word spoken, either.'),
      man('It’s a pity about him, though. He’s a fine actor, but the man in the book is supposed to be somebody you wouldn’t look at twice.'),
      woman('Oh, I’d forgotten about that after five minutes. I thought he was completely believable.'),
      man('Did you? I kept waiting for him to save the world.'),
      woman('What did annoy me was the sister. She’s the heart of the whole story, and they gave her what, three scenes?'),
      man('Two and a half. She deserved a film of her own. And yet they found twenty minutes for that journey through the mountains. I actually looked at my watch.'),
      woman('Really? That was the point where I stopped thinking about the book altogether. You can read ten pages about snow and never feel cold. I was reaching for my coat.'),
      man('I’d sooner have had the ten pages, personally. You make your own snow when you read.'),
      woman('Well, I bet you the bookshops will be busy tomorrow. The two girls behind me were already looking it up on their phones.'),
      man('Looking up the actor, more likely. People see the film and think that they’ve done the book.'),
      woman('You really are a miserable man. Shall we get something to eat?'),
      man('Only if it’s somewhere warm.'),
    ],
    statements: [
      ['The ending of the film is powerful.', 'Both', 'Anh cần một phút mới nói được; chị vẫn còn run.'],
      ['The leading actor was not the right choice.', 'Man', 'Anh cho rằng nhân vật phải là người không ai để ý; chị thấy hoàn toàn đáng tin.'],
      ['An important character is given too little attention.', 'Both', 'Chị: người chị em "is the heart of the whole story"; anh: "She deserved a film of her own."'],
      ['Part of the film is too slow.', 'Man', 'Anh xem đồng hồ trong hai mươi phút qua núi; chị lại thích đoạn đó nhất.'],
      ['The film offers an experience that the book cannot.', 'Woman', '"You can read ten pages about snow and never feel cold." Anh thì thà đọc mười trang ấy.'],
      ['The film will encourage people to read the novel.', 'Woman', 'Chị đoán hiệu sách sẽ đông; anh nghĩ người ta xem phim xong là coi như đọc sách rồi.'],
    ],
  },
  listenTables: [
    {
      contextVi: 'Một nhà báo nói về cách bốn thị trấn giảm rác.',
      title: 'How four towns cut their waste',
      lines: [
        man('I’ve spent the past year visiting towns that claim to have cut their rubbish, and I’d like to tell you about four of them. I’ll start with the one that everybody asks about, where you pay by weight: the more you throw away, the bigger your bill. On paper, it was a triumph, and the amount collected fell by a third. Then somebody took a walk in the woods and found out where the rest had gone. A smaller place, up in the hills, tried something very modest. They just gave everyone a smaller bin. No fines, no inspectors, no lectures. Within a few months, people were buying differently, and most of them couldn’t tell you why. Then there’s the town that pays half the cost if you have something repaired. I’d expected to hear about old radios. What everybody wanted to talk about was the high street, where a shoemaker, a tailor and two electricians have opened since the scheme began. And finally, the see-through bags. Your rubbish goes out in a clear plastic sack, so that the whole street can see what you’ve been up to. It works, and it works for the oldest reason in the world. No one wants to be talked about.'),
      ],
      rows: [
        ['See-through bags', 'depend on what the neighbours think', 'are too expensive for most families', 'make the collectors’ work easier', 'Cả phố nhìn thấy rác nhà bạn, mà không ai muốn bị bàn tán.'],
        ['Help with repairs', 'has been good for local business', 'is mainly used for old radios', 'has cost the town too much', 'Thợ giày, thợ may, thợ điện mở cửa hàng. Radio cũ là điều ông tưởng sẽ được nghe.'],
        ['Smaller bins', 'changed habits without any pressure', 'led to a number of fines', 'were unpopular at first', 'Không phạt, không thanh tra; người ta tự mua khác đi mà không rõ vì sao.'],
        ['Charging by weight', 'encouraged some people to cheat', 'worked better than any other idea', 'proved difficult to calculate', 'Rác thu được giảm một phần ba, nhưng phần còn lại bị đem đổ trong rừng.'],
      ],
    },
    {
      contextVi: 'Một huấn luyện viên nói về cách giảm run khi nói trước đám đông.',
      title: 'Dealing with nerves before a speech',
      lines: [
        woman('I coach people who have to speak in public, and nearly all of them arrive with a piece of advice from an uncle. Let’s look at some of the favourites. The most famous, of course, is to imagine the audience in their underwear. I’ve no idea who came up with that, but please don’t. You’ll have enough to concentrate on without adding that. Then there’s breathing, and here the uncles have a point, only most people do it backwards. They take huge breaths in, which makes the heart race even faster. It’s the breath out that calms you, so make it long and slow. What about learning the whole thing by heart? It feels safe, I know. But I’ve watched a very clever man lose a single word and stand there for forty seconds, because without that word he had no way into the next sentence. Know your first line and your last line, and carry a card for the rest. And here’s the one I’d actually recommend, although hardly anyone does it. Get there early, stand by the door and say hello to people as they come in. By the time you start, you won’t be facing a crowd. You’ll be talking to Maria, and to the man with the broken umbrella.'),
      ],
      rows: [
        ['Learning the speech by heart', 'leaves you helpless if you forget a word', 'makes your voice sound unnatural', 'takes more time than most people have', 'Người đàn ông quên một từ rồi đứng im bốn mươi giây.'],
        ['Greeting people as they arrive', 'makes the audience less frightening', 'helps you to remember names', 'is something that most speakers do', 'Bạn không còn đối mặt một đám đông, mà nói với Maria và người cầm chiếc ô gãy.'],
        ['Breathing exercises', 'are often done in the wrong way', 'have no effect on the heart', 'should be avoided altogether', 'Đa số hít vào thật sâu, trong khi thở ra dài mới giúp bình tĩnh.'],
        ['Imagining people in their underwear', 'is an unnecessary distraction', 'helps you to relax', 'was invented by a famous speaker', '"You’ll have enough to concentrate on without adding that."'],
      ],
    },
  ],
});
