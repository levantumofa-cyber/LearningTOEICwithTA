import { buildSet, man, woman } from './builders';

/** Đề 1, tự soạn theo cấu trúc bản Advanced. */
export const APTIS_SET_1 = buildSet({
  id: 'a1',
  title: 'Đề 1',
  grammar: [
    ['By the time the report is published, the committee ___ for over two years.', 'will have been meeting', 'will be meeting', 'has met', 'Mốc "by the time" ở tương lai và khoảng "for over two years" nên dùng tương lai hoàn thành tiếp diễn.'],
    ['Not until the results were checked ___ the error.', 'did anyone notice', 'anyone noticed', 'anyone did notice', '"Not until…" đứng đầu câu thì mệnh đề chính đảo ngữ: did + chủ ngữ + động từ nguyên mẫu.'],
    ['The museum, ___ collection dates back to 1820, reopens on Monday.', 'whose', 'which', 'what', 'Bộ sưu tập là của bảo tàng nên cần "whose" chỉ sở hữu, đứng ngay trước danh từ.'],
    ['Had the company invested earlier, it ___ in a stronger position now.', 'would be', 'will be', 'has been', 'Điều kiện hỗn hợp: giả định về quá khứ (Had… invested), kết quả ở hiện tại (now) nên dùng "would be".'],
    ['The proposal was rejected on the grounds ___ it was too costly.', 'that', 'of', 'which', '"on the grounds that" + mệnh đề. "on the grounds of" thì theo sau là danh từ.'],
    ['Local residents object to ___ woken by aircraft every night.', 'being', 'be', 'have been', '"object to" có "to" là giới từ nên theo sau là V-ing; nghĩa bị động: being woken.'],
    ['The documents are believed ___ during the office move.', 'to have been lost', 'to be losing', 'having been lost', 'Bị động với động từ tường thuật: "are believed to have been lost" nói về việc đã xảy ra trước đó.'],
    ['So complex ___ that few employees could follow them.', 'were the instructions', 'the instructions were', 'instructions they were', '"So + tính từ" đứng đầu câu thì đảo động từ "to be" lên trước chủ ngữ.'],
    ['A: I can’t find my passport.\nB: You ___ it at reception. You had it there this morning.', 'might have left', 'must leave', 'should have left', 'Phỏng đoán về quá khứ: "might have + phân từ". "should have left" nghĩa là đáng lẽ nên để lại.'],
    ['The chairman insisted on ___ the minutes himself.', 'writing', 'to write', 'write', '"insist on" + V-ing.'],
    ['No sooner had the meeting begun ___ the fire alarm went off.', 'than', 'then', 'while', 'Cặp cố định "No sooner… than": vừa mới… thì…'],
    ['The new software is nowhere near ___ the old version.', 'as reliable as', 'more reliable than', 'so reliable than', '"nowhere near as + tính từ + as" nghĩa là kém xa.'],
    ['Much ___ I admire her work, I cannot support this decision.', 'as', 'while', 'despite', '"Much as + mệnh đề" nghĩa là dù rất…'],
    ['___ from a distance, the building looks like a sailing ship.', 'Seen', 'Seeing', 'Having seen', 'Tòa nhà được nhìn (bị động) nên dùng phân từ quá khứ "Seen".'],
    ['The minister refused to comment, ___ surprised nobody.', 'which', 'that', 'what', 'Đại từ thay cho cả mệnh đề đứng trước, sau dấu phẩy, là "which".'],
    ['If it ___ for your help, we would have missed the deadline.', 'hadn’t been', 'hasn’t been', 'wouldn’t have been', '"If it hadn’t been for + danh từ": nếu lúc đó không có.'],
    ['We received very few complaints, ___ of which were serious.', 'none', 'neither', 'nothing', '"none of which" dùng cho nhóm từ ba trở lên. "neither" chỉ dùng cho hai.'],
    ['A: Shall I email them now?\nB: I’d rather you ___ until tomorrow.', 'waited', 'to wait', 'will wait', '"I’d rather + chủ ngữ khác" thì động từ lùi về quá khứ đơn dù nói về tương lai.'],
    ['The more you practise, ___ it becomes.', 'the easier', 'easier', 'the easiest', 'So sánh kép: "The more…, the + so sánh hơn…".'],
    ['All visitors are required ___ a badge at all times.', 'to wear', 'wearing', 'that they wear', '"be required to + động từ".'],
    ['Only after years of research ___ able to identify the cause.', 'were scientists', 'scientists were', 'did scientists', '"Only after…" đứng đầu câu thì đảo ngữ; động từ chính là "to be" nên đảo "were".'],
    ['She regrets ___ the offer when she had the chance.', 'not accepting', 'not to accept', 'to not accept', '"regret + V-ing" là tiếc về việc đã qua. "regret to" dùng để báo tin xấu.'],
    ['The main road is due ___ next spring.', 'to be resurfaced', 'resurfacing', 'to resurface', '"be due to" + nguyên mẫu; con đường được trải lại nên dùng bị động.'],
    ['A: The heating’s broken again.\nB: We really need to get it ___ properly.', 'fixed', 'fix', 'fixing', '"get something + phân từ quá khứ": nhờ ai làm việc gì.'],
    ['The study found little evidence ___ the theory.', 'to support', 'supported', 'support', '"evidence to + động từ" bổ nghĩa cho danh từ: bằng chứng để ủng hộ.'],
  ],
  vocab: [
    {
      kind: 'synonym',
      rows: [
        ['reluctant', 'unwilling', '"reluctant to do" là không muốn, ngần ngại.'],
        ['obtain', 'acquire', 'Cả hai nghĩa là có được, giành được.'],
        ['thorough', 'comprehensive', 'Kỹ lưỡng, bao quát mọi mặt.'],
        ['diminish', 'decrease', 'Giảm dần về lượng hoặc mức độ.'],
        ['vital', 'crucial', 'Cực kỳ quan trọng, mang tính sống còn.'],
      ],
      extra: ['ancient', 'divide', 'fragile', 'polite', 'suspect'],
    },
    {
      kind: 'definition',
      rows: [
        ['to officially end a law or a system', 'abolish', '"abolish" dùng cho luật, thuế, chế độ.'],
        ['able to be believed or trusted', 'credible', 'Danh từ là "credibility".'],
        ['an official count of a country’s population', 'census', 'Cuộc tổng điều tra dân số.'],
        ['to move to a different place to live or work', 'relocate', 'Hay dùng cho công ty và nhân viên chuyển nơi làm.'],
        ['an unfair preference for one side', 'bias', 'Sự thiên vị. Tính từ là "biased".'],
      ],
      extra: ['fluent', 'inherit', 'lease', 'revenue', 'vague'],
    },
    {
      kind: 'sentence',
      rows: [
        ['Heavy snow ___ several villages from the outside world.', 'isolated', '"isolate A from B": cô lập A khỏi B.'],
        ['After ten hours of talks, the two sides finally reached a ___.', 'compromise', '"reach a compromise": đạt được thỏa hiệp.'],
        ['The instructions were so ___ that everybody understood them differently.', 'ambiguous', 'Mơ hồ, hiểu được nhiều cách.'],
        ['Investigators ___ the accident to human error.', 'attributed', '"attribute A to B": cho rằng A là do B.'],
        ['The charity relies ___ on public donations.', 'heavily', '"rely heavily on": phụ thuộc nhiều vào.'],
      ],
      extra: ['accused', 'bitterly', 'conflict', 'fluent', 'persuaded'],
    },
    {
      kind: 'pair',
      rows: [
        ['bitter', 'disappointment', '"bitter disappointment": nỗi thất vọng cay đắng.'],
        ['foreseeable', 'future', '"in the foreseeable future": trong tương lai gần.'],
        ['vested', 'interest', '"a vested interest": lợi ích riêng khi ủng hộ việc gì.'],
        ['utter', 'nonsense', '"utter nonsense": hoàn toàn vô lý.'],
        ['wishful', 'thinking', '"wishful thinking": mơ tưởng, tin điều mình mong.'],
      ],
      extra: ['advice', 'furniture', 'height', 'journey', 'luggage'],
    },
    {
      kind: 'sentence',
      rows: [
        ['With a lot of support, she managed to ___ her fear of flying.', 'overcome', '"overcome a fear": vượt qua nỗi sợ.'],
        ['The new factory is expected to ___ two hundred jobs.', 'generate', '"generate jobs": tạo ra việc làm. "recruit" thì đi với người.'],
        ['Please ___ from using your phone during the performance.', 'refrain', '"refrain from + V-ing": kiềm chế, không làm.'],
        ['The new evidence ___ what the witness had told the police.', 'contradicts', 'Mâu thuẫn với lời khai trước.'],
        ['Fuel prices tend to ___ from week to week.', 'fluctuate', 'Lên xuống thất thường.'],
      ],
      extra: ['applaud', 'commute', 'nominate', 'recruit', 'whisper'],
    },
  ],
  readingPeople: {
    topicVi: 'học ngoại ngữ khi đã trưởng thành',
    people: [
      {
        name: 'Nadia',
        text: 'I had to learn German in eight months because my company was moving me to Vienna. There was no time to be shy. I found a teacher who refused to speak English from the very first lesson, and I hated her for about three weeks. Looking back, that was the best money I have ever spent. My grammar is still far from perfect, and I am sure people notice, but nobody has ever failed to understand me. If I had waited until I felt ready, I would still be waiting now.',
      },
      {
        name: 'Victor',
        text: 'People keep telling me about apps, but I learn Italian the old-fashioned way, with a grammar book, a pencil and a notebook. I do half an hour before breakfast, and I have not missed a day for two years. My daughter finds it hilarious, since I have no plans to visit Italy and I do not know a single Italian. That is not the point. I spent thirty years learning things because my job demanded it. Now I am doing it simply because I enjoy seeing how the pieces fit together.',
      },
      {
        name: 'Meiling',
        text: 'I must have started Spanish five times. Each time I bought a new book, studied like mad for a fortnight and then got busy. What finally made the difference was joining a choir that happens to sing in Spanish. I never sit down to study any more, yet I seem to remember every word, because it comes with a melody. The other singers correct my pronunciation without any embarrassment. I would never call myself a serious student, but I have learned more in one year than in the previous ten.',
      },
      {
        name: 'Josef',
        text: 'I teach adults, so I see every kind of learner. The ones who worry me are not the slow ones but the perfectionists, who will not open their mouths until the sentence is flawless in their heads. By then the conversation has moved on. I was exactly like that with English when I was young, and I regret how many interesting people I never spoke to. These days I tell my classes to aim for ten mistakes a lesson. If they make fewer, they are not trying hard enough.',
      },
    ],
    statements: [
      ['This person encourages learners to get things wrong.', 'Josef', 'Josef bảo học viên đặt mục tiêu mười lỗi mỗi buổi.'],
      ['This person learns a language purely for pleasure.', 'Victor', 'Victor không định đi Ý, học chỉ vì thích xem các phần khớp nhau.'],
      ['This person gave up several times before succeeding.', 'Meiling', 'Meiling đã bắt đầu lại tiếng Tây Ban Nha năm lần.'],
      ['This person had a deadline for learning the language.', 'Nadia', 'Nadia có tám tháng trước khi chuyển sang Vienna.'],
      ['This person disliked a method at first but later valued it.', 'Nadia', 'Nadia ghét cô giáo khoảng ba tuần, sau này thấy đó là khoản tiền đáng nhất.'],
      ['This person learns a language as part of another activity.', 'Meiling', 'Meiling học qua việc hát trong dàn hợp xướng.'],
      ['This person regrets having been afraid to speak in the past.', 'Josef', 'Josef tiếc vì hồi trẻ không dám nói, bỏ lỡ nhiều người thú vị.'],
    ],
  },
  readingHeadings: {
    title: 'Bringing rivers back to the city',
    paragraphs: [
      [
        'Beneath the streets of many large cities, water is still flowing. Few of the people waiting at a bus stop or sitting in a basement café have any idea that a river runs only a few metres below their feet. The clues are there for those who know where to look: a street name that mentions a bridge where no bridge exists, a road that curves for no obvious reason, or a cellar that floods every spring. These are not simply drains. They are natural rivers, some of which gave the city its first drinking water and, in a few cases, even its name.',
        'Hidden in plain sight',
        'Đoạn nói về những con sông vẫn chảy dưới phố mà ít ai biết, dù dấu vết vẫn còn đó.',
      ],
      [
        'They did not disappear by accident. As industrial cities expanded in the nineteenth century, small rivers became convenient places to get rid of everything that nobody wanted, from kitchen waste to the chemicals used in leather factories. In hot weather the smell was unbearable, and doctors suspected, correctly, that the water was linked to outbreaks of disease. Covering the river with stone or concrete solved several problems at once. It hid the filth, silenced the complaints and created valuable building land. To the engineers of the time, it was not destruction but progress.',
        'A sensible solution in its day',
        'Người thời đó thấy lấp sông giải quyết được nhiều vấn đề cùng lúc, coi đó là tiến bộ.',
      ],
      [
        'For more than a century, hardly anybody questioned that decision. What changed was the weather. A river in a pipe can carry only as much water as the pipe allows, and many of these tunnels were designed for cities half the size of those above them today. When a sudden storm drops a month’s rain in an afternoon, the water has nowhere to go but up, through drains and into homes and underground stations. An open river, on the other hand, can rise and spread across its banks. Paradoxically, uncovering the water turned out to be one of the cheapest ways of keeping it out of people’s living rooms.',
        'Safer in the open',
        'Ý chính: sông lộ thiên chống ngập tốt hơn sông trong ống.',
      ],
      [
        'The most famous example is probably the Cheonggyecheon in Seoul. For decades it lay under a busy road and an elevated motorway that carried well over a hundred thousand vehicles a day. When the city announced that it intended to demolish both, drivers predicted chaos and shopkeepers protested in the streets. The work went ahead nevertheless, and in 2005 a stream almost six kilometres long was opened to the public. The traffic did not collapse, partly because bus services had been improved at the same time. Today office workers eat their lunch with their feet in the water, exactly where lorries once stood in line.',
        'From motorway to waterside',
        'Ví dụ Seoul: phá đường cao tốc trên cao để làm lại dòng suối.',
      ],
      [
        'The effects go beyond appearances. Measurements taken along restored rivers show that on summer afternoons the air beside the water can be several degrees cooler than in the surrounding streets. In an age of increasingly fierce heatwaves, that is not a luxury, particularly for elderly people in flats without air conditioning. Fish and birds that had not been seen for generations tend to return within a few years, often without any human help. Even the noise changes, since the sound of moving water covers a surprising amount of traffic.',
        'Benefits you can feel, see and hear',
        'Đoạn liệt kê lợi ích: mát hơn (cảm nhận), chim cá trở lại (thấy), tiếng ồn giảm (nghe).',
      ],
      [
        'Not everybody is in favour, and the objections deserve to be taken seriously. Digging up a city centre is slow, noisy and extremely expensive, and the bill is paid by all residents, including those who live far from the new riverbank. There is also a less obvious danger. Property beside attractive water soon becomes desirable, and rents follow. In some districts the families who had put up with the building work for years were precisely the ones who could no longer afford to stay when it was finished. A restored river, critics argue, can end up washing away the community around it.',
        'Who really pays the price?',
        'Đoạn nêu chi phí và chuyện người dân cũ phải rời đi vì giá thuê tăng.',
      ],
      [
        'Supporters reply that this is an argument for better planning rather than for more concrete. Some councils now set a limit on rent increases before the first stone is lifted, while others begin with short sections in poorer neighbourhoods instead of the wealthy centre. Progress is likely to be gradual. No city will ever recover all of its lost rivers, and nobody seriously suggests that it should. But each time a stretch of water is returned to daylight, it reminds people that a city is not a machine built on top of nature. It is, and always was, part of it.',
        'Small steps in the right direction',
        'Đoạn kết: làm dần, có kế hoạch tốt hơn, bắt đầu từ đoạn ngắn.',
      ],
    ],
    extra: 'Why the engineers were punished',
  },
  readingGaps: {
    title: 'In praise of boredom',
    text: 'Most of us will go to extraordinary lengths to avoid being bored. We take our phones to the bathroom, listen to podcasts while brushing our teeth and feel uneasy if we have to stand in a lift with nothing to look at. In one well-known experiment, volunteers were left alone in an empty room for up to fifteen minutes with no distraction other than a button that gave them a mild electric shock. A surprising number of them [[1]] to press it rather than simply sit with their own thoughts.\n\nYet there are good reasons to believe that boredom serves a purpose. When the brain is not occupied with a particular task, it does not switch off. [[2]], it begins to wander, connecting memories, plans and half-forgotten ideas in ways that focused attention does not permit. This may be why so many people claim to have their best ideas in the shower, a place where, for the time [[3]] at least, nobody can send us a message.\n\nParents often feel guilty when a child complains that there is nothing to do, and hurry to fill the gap with a screen or an activity. Teachers who have studied children’s play suggest doing the [[4]]. A child who is left to deal with an empty afternoon will usually, after a certain amount of complaining, turn a cardboard box into a spaceship. The complaining, it seems, is a necessary part of the process.\n\nNone of this means that we should make our lives deliberately dull. Long-term boredom, of the kind caused by a job that offers no challenge whatsoever, is [[5]] with poor health and low motivation. In small doses, however, an empty quarter of an hour may be one of the most useful things we can give ourselves.',
    gaps: [
      ['chose', 'refused', 'forgot', 'Có "rather than simply sit" nên họ đã chọn bấm nút.'],
      ['On the contrary', 'As a result', 'For instance', 'Câu trước phủ định (does not switch off), câu sau nói điều ngược lại.'],
      ['being', 'now', 'only', 'Cụm cố định "for the time being": tạm thời, lúc này.'],
      ['opposite', 'same', 'minimum', 'Cha mẹ vội lấp chỗ trống; giáo viên khuyên làm ngược lại, để trẻ tự xoay xở.'],
      ['associated', 'compared', 'satisfied', '"be associated with": có liên hệ với.'],
    ],
  },
  readingTwoTexts: {
    topicVi: 'có nên theo dõi nhân viên bằng phần mềm?',
    passages: [
      {
        title: 'Writer A',
        text: 'When my company installed software that records what appears on our screens, I was prepared to be outraged. Six months later, I have to admit that my fears were [[1]]. The system shows how long I spend on each client, and for the first time I can prove that certain projects take twice as long as my manager believes. In the past, the people who were praised were simply those who stayed latest or talked loudest. Now quieter colleagues are getting the recognition they deserve. Of course, there have to be limits. Nobody should be watched during a break, and employees must be told exactly what is being collected. But as long as the rules are clear, I would argue that such data [[2]]. What worries me far more is a workplace in which decisions about my future are based on nothing but [[3]].',
      },
      {
        title: 'Writer B',
        text: 'Those who defend monitoring software always make the same point: if you are doing your job, you have nothing to hide. This misses what actually happens. Within weeks of its arrival in our office, people had learned to move the mouse every few minutes and to avoid tasks that looked bad on the screen, such as thinking. We were certainly more active, but nobody could claim that we were [[4]]. The deeper problem is what the software says to employees. It tells them that their word is not enough. I have managed teams for twenty years, and I know of no better way of getting good work out of people than [[5]]. If I am worried about someone, I do not need a graph. I need a conversation. A manager who cannot tell whether the staff are working without a computer’s help has a problem that [[6]].',
      },
    ],
    gaps: [
      ['largely unfounded', 'fully justified', 'widely ignored', 'Người viết định nổi giận nhưng rồi "have to admit": nỗi sợ hóa ra không có cơ sở.'],
      ['protects workers as much as employers', 'should be deleted at the end of every week', 'is of no use to staff', 'Người viết thấy dữ liệu có lợi cho cả nhân viên, nêu bằng chứng ở câu trước.'],
      ['personal impressions', 'accurate records', 'signed contracts', 'Đối lập với dữ liệu: quyết định chỉ dựa vào cảm tính của sếp.'],
      ['more productive', 'less honest', 'better paid', '"certainly more active, but": bận hơn chứ không hiệu quả hơn.'],
      ['trusting them', 'measuring them', 'replacing them', 'Lập luận của bài: phần mềm nói rằng lời nhân viên là chưa đủ, còn người viết tin vào lòng tin.'],
      ['no software can solve', 'the staff themselves have caused', 'is easily measured', 'Kết luận: vấn đề nằm ở người quản lý, phần mềm không giải quyết được.'],
    ],
  },
  listenShort: [
    {
      contextVi: 'Bạn nghe tin nhắn thoại của một đồng nghiệp.',
      lines: [
        woman('Hi, it’s Rachel. Listen, about tomorrow’s presentation. The client’s flight has been delayed, so she won’t be landing until eleven. I did think about moving everything to the afternoon, but the room’s booked, so what I’ve done is ask her to join us by video from the airport at ten, as planned. Could you just make sure the camera in the meeting room actually works? It let us down last time.'),
      ],
      q: ['What does Rachel want her colleague to do?', 'check some equipment', 'collect a client', 'book another room', 'change the starting time', 'Chị nhờ kiểm tra camera trong phòng họp có chạy không. Giờ họp vẫn giữ nguyên là mười giờ.'],
    },
    {
      contextVi: 'Bạn nghe hai người bạn nói về một nhà hàng.',
      lines: [
        man('So, was it worth the money?'),
        woman('Well, the food was gorgeous, I can’t deny that. And the staff couldn’t have been nicer.'),
        man('I can hear a “but” coming.'),
        woman('It was just so loud! Hard floors, hard walls, music on top. We ended up shouting across the table all evening. By the time the dessert came, I’d practically lost my voice.'),
      ],
      q: ['What did the woman dislike about the restaurant?', 'the noise', 'the prices', 'the service', 'the food', 'Chị khen món ăn và nhân viên, chỉ chê quá ồn đến mức phải hét.'],
    },
    {
      contextVi: 'Bạn nghe thông báo ở một nhà ga.',
      lines: [
        man('This is an announcement for passengers travelling to Brighton. Owing to a signalling fault, the 14.20 service will now depart from platform nine, and not from platform four as shown. The train is expected to leave on time. However, there will be no catering on board, so you may wish to buy refreshments before departure. We apologise for any inconvenience.'),
      ],
      q: ['What has changed about the train to Brighton?', 'where it leaves from', 'when it leaves', 'how long it takes', 'how much it costs', 'Tàu đổi từ sân ga bốn sang sân ga chín; giờ chạy vẫn đúng.'],
    },
    {
      contextVi: 'Bạn nghe một nhà văn được phỏng vấn trên đài.',
      lines: [
        woman('People assume that the hard part is having ideas. Honestly, I’ve got a drawer full of those. And I quite enjoy the editing, cutting things out, making it tighter. No, what I dread is the middle. The opening’s exciting, you can see the ending in the distance, and then somewhere around page a hundred and fifty you realise that you have no idea how to get from one to the other.'),
      ],
      q: ['Which part of writing does the author find most difficult?', 'connecting the beginning to the end', 'coming up with enough new ideas for a book', 'cutting text that is unnecessary', 'writing the opening pages', 'Chị sợ nhất đoạn giữa, không biết đi từ mở đầu tới kết thúc thế nào.'],
    },
    {
      contextVi: 'Bạn nghe một giảng viên nói với sinh viên.',
      lines: [
        man('A quick word about the assignment. I know I originally said two thousand words, and several of you have asked for more space. I’m not going to increase the limit, because being concise is part of what I’m assessing. What I am prepared to do is give you another week. So the new date is the twenty-first. Please don’t ask for a further extension, because I have to submit your marks on the twenty-eighth.'),
      ],
      q: ['What has the lecturer decided to change?', 'the deadline for the assignment', 'the length of the assignment', 'the topic of the assignment', 'the way in which it will be marked', 'Thầy không tăng số từ nhưng cho thêm một tuần, hạn mới là ngày 21.'],
    },
  ],
  listenTalks: [
    {
      contextVi: 'Một phụ nữ nói về việc chuyển từ thành phố về sống ở nông thôn.',
      lines: [
        woman('When we left the city, everyone warned us about the same things: the mud, the silence, the forty-minute drive to the nearest cinema. As it happens, none of that has bothered me at all. What nobody mentioned was how public your life becomes. In my old block of flats I could go for weeks without speaking to a neighbour. Here, if I have a cold on Monday, three people will have brought me soup by Tuesday. It’s kind, of course it is, but it took me a good year to stop feeling that I was being watched. The other surprise was work. I’d assumed that being so far from the office would slow my career down. If anything, the opposite has happened. I go in once a fortnight, and because everyone knows I’ve travelled two hours, they actually read the papers beforehand and we get things decided. I sometimes think that my colleagues take me more seriously now than when I sat ten metres away.'),
      ],
      qs: [
        ['What did the woman find hardest to get used to?', 'the lack of privacy', 'the distance from the city', 'the poor weather', 'Không ai báo trước rằng đời sống ở đây "public": ai cũng biết chuyện của mình, mất một năm mới quen.'],
        ['What does she say about her work since moving?', 'Her meetings have become more effective.', 'Her career has slowed down.', 'She has to travel to the office more often.', 'Mọi người đọc tài liệu trước và chốt được việc, vì biết chị đi hai tiếng tới họp.'],
      ],
    },
    {
      contextVi: 'Một huấn luyện viên nói về việc chuẩn bị cho giải chạy marathon.',
      lines: [
        man('I’ve helped about four hundred people get ready for their first marathon, and I can usually tell within a month who’s going to make it to the start line. It isn’t the fast ones, and it certainly isn’t the ones with the expensive shoes. It’s the people who are willing to run slowly. That sounds easy, but it’s torture for anyone with an ego. You’re being overtaken by pensioners and dogs, and every instinct tells you to speed up. If you give in, you’re injured by week six. The other thing I insist on is a proper diary, and I don’t mean distances and times, because your watch does that for you. I mean how you slept, what mood you were in, whether you were dreading the run or looking forward to it. When something starts to go wrong, the numbers are always the last to show it. The mood changes first. I’ve stopped runners from training on the basis of a single sentence in that diary, and they’ve thanked me for it later.'),
      ],
      qs: [
        ['According to the coach, which runners are most likely to succeed?', 'those who can hold themselves back', 'those who are naturally fast', 'those who are willing to buy good equipment', 'Người chịu chạy chậm, tức là biết kìm mình, sẽ không bị chấn thương.'],
        ['Why does he ask runners to keep a diary?', 'to notice problems at an early stage', 'to record distances and times accurately', 'to compare themselves with others', 'Tâm trạng thay đổi trước con số, nên nhật ký giúp phát hiện vấn đề sớm.'],
      ],
    },
    {
      contextVi: 'Một giám tuyển bảo tàng nói về triển lãm mới.',
      lines: [
        woman('For this exhibition we did something that made several of my colleagues extremely nervous. We removed the labels. Every single one. You walk into the first room and there’s a coat, a broken cup, a child’s drawing, and nothing to tell you who they belonged to or how old they are. We’d noticed, you see, that visitors were spending around ten seconds reading the label and perhaps two seconds looking at the object. Now they stand there, they argue with each other, they make things up. The information hasn’t disappeared. It’s in a booklet that we hand out at the exit, not at the entrance, and people sit in the café reading it from cover to cover. Has everyone been happy? No. We’ve had some furious letters, mostly from people who felt we were testing them. I do understand that. But the average visit used to last twenty-five minutes, and it’s now well over an hour, so I don’t think we’ll be putting the labels back.'),
      ],
      qs: [
        ['Why did the museum remove the labels?', 'to make people look more carefully at the objects', 'to save the money that was spent on printing them', 'to make enough room for a larger number of objects', 'Khách đọc nhãn mười giây mà chỉ nhìn hiện vật hai giây; bỏ nhãn để họ nhìn kỹ.'],
        ['How does the speaker feel about the results?', 'convinced that the decision was right', 'worried by the complaints', 'surprised that so few people objected to it', 'Thời gian tham quan tăng hơn gấp đôi nên chị không định gắn lại nhãn, dù có thư phàn nàn.'],
      ],
    },
  ],
  listenOpinions: {
    contextVi: 'Hai đồng nghiệp nói về việc công ty bỏ chỗ ngồi cố định, ai đến trước chọn bàn trước.',
    lines: [
      man('So, a month without our own desks. What’s the verdict?'),
      woman('Mixed. I’ll be honest, I miss having somewhere for my plant and my terrible mug. It felt like a little piece of home.'),
      man('Really? I don’t miss that in the least. My old desk was a disaster area. Having to clear everything away each evening has made me much tidier.'),
      woman('What I have noticed is that I’m talking to people I’d barely met before. Yesterday I sat next to somebody from the legal team, and she solved a problem in five minutes that I’d been emailing about for a week.'),
      man('Same here. I’ve learned more about what other departments do in a month than in the previous three years. I’d say that’s the best thing to come out of it.'),
      woman('The mornings are a bit of a competition, though. If I’m not in by half past eight, the only seats left are the ones by the toilets.'),
      man('I can’t say I’ve found that. There’s always been plenty of space when I arrive, and I’m hardly an early bird.'),
      woman('You’re lucky. And have you tried making a private phone call? I had to discuss somebody’s salary last week, and I ended up doing it in the stairwell.'),
      man('Oh, don’t get me started. There simply aren’t enough quiet rooms. I took a call from my doctor in the car park.'),
      woman('Exactly. They should have thought of that before they knocked the walls down.'),
      man('What does bother me is that it was all presented as being for our benefit. Everybody knows they did it to rent a smaller building.'),
      woman('I’m not so cynical. They did ask us first, and a lot of what we suggested was actually included.'),
      man('Well, I’ll believe it when they build those quiet rooms.'),
    ],
    statements: [
      ['I miss having my personal things around me.', 'Woman', 'Chị nhớ cái cây và chiếc cốc; anh nói không nhớ chút nào.'],
      ['The change has improved contact between departments.', 'Both', 'Chị được người bên pháp lý giúp; anh nói "Same here".'],
      ['It is difficult to find a good place to sit.', 'Woman', 'Chị phải tới trước tám rưỡi; anh nói lúc nào cũng còn chỗ.'],
      ['There is a lack of space for confidential conversations.', 'Both', 'Chị gọi ở cầu thang, anh gọi ở bãi đỗ xe; cả hai đều chê thiếu phòng yên tĩnh.'],
      ['The company was not honest about its reasons.', 'Man', 'Anh cho rằng công ty làm vậy để thuê tòa nhà nhỏ hơn; chị không nghĩ thế.'],
      ['I have become more organised as a result.', 'Man', 'Anh nói việc phải dọn bàn mỗi tối làm anh gọn gàng hơn.'],
    ],
  },
  listenTables: [
    {
      contextVi: 'Một diễn giả nói về ba kiểu người mua hàng và cách siêu thị tác động tới họ.',
      title: 'How supermarkets influence us',
      lines: [
        man('Next time you do your weekly shop, try to notice how little of it is accidental. Let’s take the smell of bread. In many stores the bakery is right at the back, yet you can smell it at the door. That isn’t the ovens being powerful. The air is directed there on purpose, because people who feel hungry fill their baskets faster. Now, the bread itself could perfectly well be sold near the entrance. The reason it’s hidden away in the far corner, along with the milk, is that everyone needs it, so everyone has to walk past two thousand other products to reach it. Music plays its part too. You might imagine that lively songs would encourage us to spend, but research has repeatedly found that slow music works better. It doesn’t make us happier. It simply makes us walk more slowly, and the longer we’re inside, the more we buy. And then there’s the fruit and vegetables, which almost always come first. That’s rather clever. Once you’ve put something healthy in your trolley, you feel that you’ve been good, and you’re far more likely to forgive yourself for the chocolate later on.'),
      ],
      rows: [
        ['Fruit and vegetables at the entrance', 'reduce our feelings of guilt', 'show us that the products are fresh', 'make the shop look bigger', 'Bỏ đồ lành mạnh vào xe trước nên dễ tha thứ cho mình khi mua sô-cô-la.'],
        ['Slow music', 'keeps us in the shop longer', 'puts us in a much better mood', 'hides unpleasant noises', 'Nhạc chậm không làm vui hơn, chỉ làm ta đi chậm và ở lại lâu hơn.'],
        ['The smell of bread', 'makes us buy more quickly', 'leads us to the bakery', 'reminds us of home', 'Người thấy đói bỏ đồ vào giỏ nhanh hơn.'],
        ['Milk and bread at the back', 'force us to pass other goods', 'keep products cool for longer', 'make deliveries easier', 'Ai cũng cần nên ai cũng phải đi qua hai nghìn món khác.'],
      ],
    },
    {
      contextVi: 'Một nhà sinh học nói về kết quả nghiên cứu các khu vườn trong thành phố.',
      title: 'Wildlife in city gardens',
      lines: [
        woman('Over the past four years my team has been counting living things in ordinary city gardens, and some of the results took us by surprise. We expected large gardens to win easily. They didn’t. A tiny yard with a bit of long grass and a pile of old wood supported more species than a lawn ten times its size. So for insects, what matters is variety, not space. For birds the picture’s different. They don’t care much what’s in your particular garden, but they do care about what’s next door. Where several gardens in a row had trees, the numbers doubled, because the birds could move along without crossing open ground. Hedgehogs gave us the simplest answer of all. They were missing from beautiful gardens for one reason only: the fences had no gaps. Cut a hole the size of a dinner plate and they’re back within weeks. And ponds? People worry that they need something deep, with a pump. In fact, frogs were perfectly happy in an old washing-up bowl. What drove them away was fish, which eat their eggs. So my advice is to leave the goldfish in the shop.'),
      ],
      rows: [
        ['Birds', 'depend on neighbouring gardens', 'need plenty of open ground to feed on', 'prefer very large gardens', 'Chim quan tâm tới vườn bên cạnh; nhiều vườn liền nhau có cây thì số lượng gấp đôi.'],
        ['Frogs', 'are harmed by fish', 'need deep water', 'require a pump', 'Cá ăn trứng ếch; ếch sống tốt cả trong chậu rửa cũ.'],
        ['Insects', 'benefit from a mixture of habitats', 'prefer short grass', 'increase with the size of the garden', '"variety, not space": cần đa dạng, không cần rộng.'],
        ['Hedgehogs', 'must be able to get in', 'avoid gardens with people', 'eat what gardeners grow', 'Hàng rào không có lỗ hổng nên nhím không vào được.'],
      ],
    },
  ],
});
