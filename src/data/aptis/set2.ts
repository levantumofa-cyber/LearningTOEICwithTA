import { buildSet, man, woman } from './builders';

/** Đề 2, tự soạn theo cấu trúc bản Advanced. */
export const APTIS_SET_2 = buildSet({
  id: 'a2',
  title: 'Đề 2',
  grammar: [
    ['The manager, along with several members of staff, ___ attending the course next week.', 'is', 'are', 'have been', 'Chủ ngữ chính là "The manager" (số ít); cụm "along with…" không làm đổi số.'],
    ['Under no circumstances ___ opened without permission.', 'should this door be', 'this door should be', 'should be this door', '"Under no circumstances" đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ.'],
    ['___ the heavy rain, the festival attracted a record crowd.', 'Despite', 'Although', 'Even', 'Theo sau là cụm danh từ nên dùng "Despite". "Although" cần một mệnh đề.'],
    ['I would sooner ___ the truth than be kept in the dark.', 'know', 'to know', 'knowing', '"would sooner + nguyên mẫu không to… than": thà… còn hơn.'],
    ['The suspect denied ___ the building that evening.', 'having entered', 'to have entered', 'to enter', '"deny + V-ing"; dạng hoàn thành nhấn mạnh việc đã xảy ra trước.'],
    ['What surprised me most ___ how calm everyone remained.', 'was', 'were', 'being', 'Mệnh đề "What…" làm chủ ngữ được coi là số ít.'],
    ['By 2030, the old factory ___ into flats.', 'will have been converted', 'will have converted', 'will be converting', 'Mốc "By 2030" nên dùng tương lai hoàn thành, và nhà máy được cải tạo nên là bị động.'],
    ['The changes ___ place last year have proved popular.', 'which took', 'which they took', 'taken', '"take place" không có dạng bị động; mệnh đề quan hệ có "which" làm chủ ngữ nên không thêm "they".'],
    ['A: Why is Karim yawning so much?\nB: He ___ all night. His report is due today.', 'must have been working', 'must work', 'should have been working', 'Suy luận chắc chắn về việc kéo dài trong quá khứ: "must have been + V-ing".'],
    ['The train was twenty minutes late, so we ___ have hurried.', 'needn’t', 'mustn’t', 'couldn’t', '"needn’t have + phân từ": đã làm nhưng hóa ra không cần.'],
    ['Were the price ___, demand would soon increase.', 'to fall', 'falling', 'fallen', 'Đảo ngữ điều kiện loại 2: "Were + chủ ngữ + to + động từ".'],
    ['She speaks Spanish far ___ than she writes it.', 'more fluently', 'fluently', 'most fluently', 'Có "than" nên dùng so sánh hơn của trạng từ; "far" nhấn mạnh mức chênh.'],
    ['It’s high time the council ___ something about the traffic.', 'did', 'to do', 'will do', '"It’s high time + chủ ngữ + quá khứ đơn": đã đến lúc phải…'],
    ['The number of applications ___ sharply since June.', 'has risen', 'have risen', 'rose', '"The number of…" là số ít; có "since" nên dùng hiện tại hoàn thành.'],
    ['Rarely ___ such an enthusiastic response.', 'have we seen', 'we have seen', 'we saw', 'Trạng từ phủ định "Rarely" đứng đầu câu nên đảo ngữ.'],
    ['He was made ___ outside for two hours.', 'to wait', 'wait', 'waiting', '"make sb do" khi chuyển sang bị động thì có "to": be made to do.'],
    ['The equipment, most ___ was second-hand, worked perfectly.', 'of which', 'of it', 'which', 'Trong mệnh đề quan hệ, từ chỉ lượng đi với "of which".'],
    ['___ nobody else had volunteered, I agreed to do it.', 'Seeing that', 'So that', 'Unless', '"Seeing that" nghĩa là vì, xét thấy rằng.'],
    ['A: Did you manage to speak to Anna?\nB: No, she ___ by the time I arrived.', 'had left', 'has left', 'would leave', 'Việc xảy ra trước một mốc quá khứ nên dùng quá khứ hoàn thành.'],
    ['The city is not nearly as expensive ___ people imagine.', 'as', 'than', 'like', '"not nearly as + tính từ + as".'],
    ['I look forward to ___ you in person next month.', 'meeting', 'meet', 'be meeting', '"look forward to" có "to" là giới từ nên theo sau là V-ing.'],
    ['Whatever ___, we must finish by Friday.', 'happens', 'will happen', 'would happen', 'Sau "whatever" nói về tương lai vẫn dùng hiện tại đơn.'],
    ['The findings suggest that sleep ___ our memory.', 'improves', 'improving', 'to improve', '"suggest that" nêu kết luận thì mệnh đề sau có động từ chia bình thường.'],
    ['The contract ___ be signed until the lawyers have approved it.', 'cannot', 'need', 'has to', '"cannot… until": không thể… cho tới khi.'],
    ['He is said ___ a fortune in the 1990s.', 'to have made', 'that he made', 'having made', '"be said to have + phân từ" nói về việc trong quá khứ.'],
  ],
  vocab: [
    {
      kind: 'synonym',
      rows: [
        ['prevalent', 'widespread', 'Phổ biến, có ở nhiều nơi.'],
        ['inadvertent', 'accidental', 'Vô tình, không cố ý.'],
        ['conceal', 'hide', 'Che giấu.'],
        ['lucrative', 'profitable', 'Sinh nhiều lợi nhuận.'],
        ['scrutinise', 'examine', 'Xem xét rất kỹ.'],
      ],
      extra: ['forbid', 'hollow', 'loyal', 'rescue', 'shallow'],
    },
    {
      kind: 'definition',
      rows: [
        ['to say officially that you will leave your job', 'resign', 'Từ chức, xin thôi việc. "retire" là nghỉ vì tới tuổi.'],
        ['a person who sees a crime or an accident happen', 'witness', 'Nhân chứng. Cũng là động từ "to witness".'],
        ['impossible to read because the writing is unclear', 'illegible', 'Chữ không đọc được. Khác "eligible" (đủ điều kiện).'],
        ['the money left after all costs have been paid', 'profit', 'Lợi nhuận.'],
        ['to make a rule or a law less strict', 'relax', '"relax the rules": nới lỏng quy định. Trái nghĩa "tighten".'],
      ],
      extra: ['budget', 'eligible', 'neighbour', 'retire', 'tighten'],
    },
    {
      kind: 'sentence',
      rows: [
        ['The hotel is in a ___ location, miles from the nearest village.', 'remote', 'Xa xôi, hẻo lánh.'],
        ['He gave such a ___ account of the storm that we could almost hear the wind.', 'vivid', 'Sống động, như thấy trước mắt.'],
        ['We have a ___ budget, so we must choose carefully.', 'tight', '"a tight budget": ngân sách eo hẹp.'],
        ['She has a ___ memory and never forgets a face.', 'photographic', '"a photographic memory": trí nhớ như chụp ảnh.'],
        ['It was a ___ decision, and people are still arguing about it.', 'controversial', 'Gây tranh cãi.'],
      ],
      extra: ['edible', 'identical', 'obedient', 'spare', 'widowed'],
    },
    {
      kind: 'pair',
      rows: [
        ['narrow', 'escape', '"a narrow escape": thoát hiểm trong gang tấc.'],
        ['vicious', 'circle', '"a vicious circle": vòng luẩn quẩn.'],
        ['golden', 'opportunity', '"a golden opportunity": cơ hội vàng.'],
        ['common', 'sense', '"common sense": lẽ thường, óc phán đoán.'],
        ['mutual', 'respect', '"mutual respect": sự tôn trọng lẫn nhau.'],
      ],
      extra: ['ability', 'damage', 'luggage', 'noise', 'progress'],
    },
    {
      kind: 'sentence',
      rows: [
        ['The witness was unable to ___ the man in the photograph.', 'identify', 'Nhận ra, xác định danh tính.'],
        ['The school is planning to ___ a ban on mobile phones.', 'impose', '"impose a ban": áp lệnh cấm.'],
        ['You should ___ a lawyer before you sign anything.', 'consult', '"consult a lawyer": hỏi ý kiến luật sư.'],
        ['The bank may ___ interest on late payments.', 'charge', '"charge interest": tính lãi.'],
        ['Regular exercise can ___ the risk of heart disease.', 'lower', '"lower the risk": giảm nguy cơ.'],
      ],
      extra: ['borrow', 'forecast', 'imitate', 'inhabit', 'scold'],
    },
  ],
  readingPeople: {
    topicVi: 'đi du lịch một mình',
    people: [
      {
        name: 'Aisha',
        text: 'My first trip on my own was not exactly a brave decision. Two friends dropped out a week before we were supposed to leave for Portugal, and the tickets could not be refunded. I cried on the plane. By the third day, though, I had realised that I could spend four hours in a bookshop without having to apologise to anybody. I still love travelling with friends, but I now keep one week a year for myself, and I guard it fiercely. I usually come home with a full notebook.',
      },
      {
        name: 'Ben',
        text: 'I have tried it three times and I am honest enough to say that it is not for me. The sights were wonderful, but whenever I saw something extraordinary, my first instinct was to turn round and say “Look at that!” to nobody. Dinner was the worst part. I ended up eating sandwiches in my room because I could not face another table for one. Other people tell me that you meet more locals when you are alone. Perhaps they are simply better at starting conversations than I am.',
      },
      {
        name: 'Chiara',
        text: 'I travel for work about a hundred days a year, always by myself, so I have turned it into a kind of science. I never arrive after dark, I send my sister the address of every hotel, and I always learn ten phrases of the language before I leave. People assume that I must be lonely, but it is quite the reverse. Someone sitting alone at a bar is approachable in a way that a couple is not. I have been invited to two weddings by people I had known for an hour.',
      },
      {
        name: 'Dmitri',
        text: 'I only started travelling alone after I retired and my wife told me, very kindly, that she had seen enough airports for one lifetime. She thought I would last a week. That was six years and nineteen countries ago. I go slowly, one town at a time, and always by train or bus. It is certainly more expensive, since a single room rarely costs half as much as a double. But I call her every evening and describe my day, and she says that she enjoys the stories far more than the travelling.',
      },
    ],
    statements: [
      ['This person takes precautions in order to stay safe.', 'Chiara', 'Chiara không tới nơi sau khi trời tối và gửi địa chỉ khách sạn cho chị gái.'],
      ['This person missed having somebody to share the experience with.', 'Ben', 'Ben cứ quay lại nói "Look at that!" mà không có ai.'],
      ['This person mentions a financial disadvantage of travelling alone.', 'Dmitri', 'Dmitri nói phòng đơn hiếm khi rẻ bằng nửa phòng đôi.'],
      ['This person did not originally plan to travel alone.', 'Aisha', 'Hai người bạn của Aisha bỏ cuộc một tuần trước chuyến đi.'],
      ['This person believes that being alone makes it easier to meet people.', 'Chiara', 'Chiara nói người ngồi một mình dễ bắt chuyện hơn một cặp đôi.'],
      ['This person has proved somebody else wrong.', 'Dmitri', 'Vợ nghĩ ông chỉ chịu được một tuần, còn ông đã đi sáu năm.'],
      ['This person avoided eating in restaurants.', 'Ben', 'Ben ăn bánh kẹp trong phòng vì ngại ngồi bàn một người.'],
    ],
  },
  readingHeadings: {
    title: 'The return of the night train',
    paragraphs: [
      [
        'There was a time when falling asleep in one country and waking up in another was a perfectly ordinary thing to do. Passengers would board in the evening, eat dinner as the suburbs slid past the window, and hand their shoes to an attendant who returned them polished in the morning. By the early years of this century, however, most European sleeper services had vanished. Carriages were sold for scrap or turned into museum pieces, and travel writers published affectionate farewells. Hardly anyone expected that, within a decade or so, the same routes would be fully booked weeks in advance.',
        'An unexpected change of fortune',
        'Đoạn kể tàu đêm từng phổ biến, biến mất, rồi bất ngờ kín chỗ trở lại.',
      ],
      [
        'The reasons for the collapse were not mysterious. Budget airlines had begun to offer flights for less than the price of a decent meal, and new high-speed lines cut daytime journeys from nine hours to four. A sleeping car, meanwhile, is an awkward thing to run at a profit. It carries perhaps a third as many passengers as an ordinary carriage, needs staff who work through the night and earns nothing at all during the day. When railway companies were told to reduce their losses, the night train was the obvious place to start.',
        'Squeezed out by cheaper and faster rivals',
        'Nguyên nhân suy tàn: máy bay giá rẻ, tàu cao tốc, trong khi tàu đêm khó có lãi.',
      ],
      [
        'What turned things round was not a new invention but a new way of doing the sums. As concern about the climate grew, travellers started to compare not only prices but emissions, and on that measure the train wins comfortably. For many people under thirty, in particular, a short flight has become something that needs to be explained to one’s friends. Others have discovered a more selfish argument. A night on the rails saves the cost of a hotel, and it delivers you to the centre of town at breakfast time instead of to an airport forty kilometres away.',
        'Good for the planet and for the traveller',
        'Hai lý do hồi sinh: ít phát thải và có lợi cho chính hành khách.',
      ],
      [
        'It took a small country to prove that there was money to be made. When Germany’s national railway abandoned its sleeper trains in 2016, the Austrian state company bought some of the carriages and took over many of the routes. Competitors regarded this as an act of sentimentality. The Austrians, however, had noticed that the trains were losing money largely because they were old and badly advertised. They simplified the tickets, repainted the carriages and ordered new ones. Before long, other operators, including several start-ups, were asking how they could join in.',
        'The company that saw a chance',
        'Đoạn về công ty đường sắt Áo: người khác cho là hoài cổ, họ thấy cơ hội.',
      ],
      [
        'Anyone tempted by the romance should be warned that reality has sharper corners. In the cheapest section you may find yourself sharing six narrow beds with five strangers, at least one of whom will snore. Trains stop in the middle of nowhere at three in the morning while engines are changed, and border police have been known to knock. Regular travellers swear by earplugs, slippers and low expectations. Curiously, many of them will also tell you, often in the same sentence, that they would not dream of going any other way.',
        'Not everyone sleeps like a baby',
        'Đoạn cảnh báo: giường hẹp, người ngáy, tàu dừng giữa đêm.',
      ],
      [
        'The greatest obstacle to further growth is not comfort, though, but organisation. A train from Brussels to Prague passes through several national networks, each with its own rules, voltages and languages, and each charging a fee for the use of its tracks. Repairs are usually carried out at night, which is precisely when sleepers need to run. Booking can be just as frustrating. While a flight across four borders can be bought in two minutes on a telephone, the equivalent rail ticket may require three websites and a good deal of patience.',
        'Too many systems, too little cooperation',
        'Trở ngại lớn nhất: mỗi nước một luật, một điện áp, một cách bán vé.',
      ],
      [
        'Solving these problems will require governments to agree with one another, which has never been a rapid process. Even so, there are grounds for optimism. New carriages with private cabins are entering service, and politicians have discovered that opening a railway line makes for a better photograph than closing one. Night trains will probably never carry more than a small share of Europe’s travellers. But a transport system needs variety just as a diet does, and it would be a pity if the only choice left to us were between an airport queue and a motorway.',
        'A modest but worthwhile future',
        'Kết luận: tàu đêm sẽ chỉ chiếm phần nhỏ nhưng đáng có.',
      ],
    ],
    extra: 'Why passengers prefer to fly',
  },
  readingGaps: {
    title: 'The hand that writes',
    text: 'In many schools, handwriting is quietly disappearing. Children learn to form letters in their first year or two, but before long the pencil gives way to the keyboard, on the reasonable [[1]] that nobody will ever ask them to write a business report by hand. Typing is faster, neater and easier to correct. It is hard to argue with any of that, and yet a number of researchers are beginning to wonder whether something valuable is being lost.\n\nTheir doubts concern the brain rather than the page. When we type, every letter requires the same simple movement: we press a button. Writing by hand is far more demanding, [[2]] each letter has its own shape, which the hand must produce and the eye must check. Studies in which young children were taught new letters by different methods suggest that those who had written them tended to recognise them more [[3]] than those who had merely typed them.\n\nSomething similar appears to happen with older students. In a lecture, people who type can record almost every word, and that is exactly the problem. Because the hand is slow, those who write are forced to listen, select and summarise as they go [[4]]. In other words, they have already started to learn before they leave the room. The typists may own a perfect copy of the lecture, but a copy is not the same thing as an understanding.\n\nThis is not an argument for throwing the computers out of the window. Few of us would want to return to copying out letters by candlelight, and for students with certain learning difficulties a keyboard has been nothing [[5]] of a liberation. The sensible conclusion is that the two skills do different jobs. We should choose between them according to the task, instead of assuming that the newer tool must always be the better one.',
    gaps: [
      ['assumption', 'condition', 'complaint', '"on the assumption that": dựa trên giả định rằng.'],
      ['since', 'although', 'unless', 'Vế sau nêu lý do vì sao viết tay khó hơn.'],
      ['readily', 'rarely', 'equally', 'Bài đang nêu lợi ích của viết tay, nên nhận ra chữ dễ dàng hơn.'],
      ['along', 'away', 'back', '"as they go along": vừa làm vừa…, trong lúc đang làm.'],
      ['short', 'less', 'more', '"nothing short of": không gì khác hơn là, thực sự là.'],
    ],
  },
  readingTwoTexts: {
    topicVi: 'vườn thú có còn cần thiết?',
    passages: [
      {
        title: 'Writer A',
        text: 'I have worked with animals all my life, and I share many of the concerns that people have about zoos. A bored tiger walking in circles is a terrible sight. But it would be a mistake to judge every zoo by [[1]]. The best ones are now closer to research centres than to entertainment parks. Several species that had disappeared from the wild exist today only because a handful of animals survived behind a fence and their descendants were later released. Critics reply that most zoo animals will never be set free, and they are quite right. Yet those animals still [[2]]. Year after year I watch children who have seen a hundred films about elephants fall silent when a real one turns to look at them. Nobody has ever protected something that [[3]], and for a child from the city, a zoo may be the only place where that feeling begins.',
      },
      {
        title: 'Writer B',
        text: 'Whenever zoos are criticised, we are told about the species they have saved. These successes are real, but they are also [[4]]. Most of the animals that attract visitors, such as giraffes and lions, are not part of any serious plan to return them to nature. They are there because they sell tickets. As for education, I would like to see some evidence. The average visitor spends a couple of minutes in front of each cage and leaves knowing little more than [[5]]. If we are truly concerned about wild animals, the most effective thing we can do is protect the places where they live. For the price of a single new elephant house, a national park in Africa could employ dozens of rangers for years. A zoo, however modern, shows us an animal without its world. That is not nature. It is [[6]].',
      },
    ],
    gaps: [
      ['the standards of the worst', 'the number of visitors', 'the opinions of a few experts', 'Người viết thừa nhận có vườn thú tệ nhưng cho rằng không nên lấy nơi tệ nhất làm chuẩn.'],
      ['have a part to play', 'deserve to be released one day', 'suffer more than others', '"Yet": dù không được thả, chúng vẫn có vai trò, và câu sau giải thích vai trò đó.'],
      ['they did not care about', 'they could not afford', 'was already safe', 'Lập luận: phải quan tâm trước thì mới bảo vệ.'],
      ['few and far between', 'easy to explain', 'growing every year', '"real, but also…": có thật nhưng hiếm hoi.'],
      ['when they arrived', 'the staff do', 'they had expected', '"little more than when they arrived": hầu như không biết thêm gì.'],
      ['a decoration', 'an experiment', 'a solution', 'Câu kết phê phán: con vật tách khỏi thế giới của nó chỉ còn là vật trưng bày.'],
    ],
  },
  listenShort: [
    {
      contextVi: 'Bạn nghe một người gọi điện cho thợ sửa ống nước.',
      lines: [
        man('Hello, it’s Mr Osborne from Hill Street. You came round on Tuesday to see to the kitchen tap. Well, the tap’s fine, no complaints there at all. It’s just that ever since, the washing machine’s been making the most peculiar noise when it fills up. I’m not suggesting it’s your fault, but it does seem a bit of a coincidence. Would you mind having a look when you’re next in the area? There’s no great rush.'),
      ],
      q: ['Why is the man calling?', 'Another problem has appeared since the visit.', 'The repair to the tap has failed.', 'He has been charged more than he expected.', 'He wants to cancel an appointment.', 'Vòi nước đã ổn, nhưng từ hôm đó máy giặt kêu lạ.'],
    },
    {
      contextVi: 'Bạn nghe hai đồng nghiệp nói chuyện sau buổi phỏng vấn tuyển dụng.',
      lines: [
        woman('So, what did you make of the last candidate?'),
        man('Impressive on paper. And she clearly knows the subject inside out.'),
        woman('But?'),
        man('She never once asked us anything. We gave her three chances. I don’t mind if somebody’s nervous, or if they’ve got gaps in their experience, we can deal with that. But someone who isn’t curious about the place they’re going to work? That worries me.'),
      ],
      q: ['What concerns the man about the candidate?', 'She showed little interest in the organisation.', 'She did not have enough experience for the job.', 'She was too nervous to answer.', 'She did not know the subject well.', 'Chị không hỏi câu nào dù có ba cơ hội, tức là không tò mò về nơi mình sẽ làm.'],
    },
    {
      contextVi: 'Bạn nghe bản tin thời tiết.',
      lines: [
        woman('After a week of storms, I’m pleased to say that things are finally settling down. The wind will drop overnight, and most of us will wake up to clear blue skies. Don’t be fooled, though. With no cloud to keep the warmth in, temperatures will fall well below zero, so the roads could be treacherous first thing. By lunchtime the ice will have gone, and it should stay dry right through until Sunday.'),
      ],
      q: ['What should people be careful about tomorrow morning?', 'ice on the roads', 'heavy rain', 'strong winds', 'thick fog', 'Trời quang nên lạnh dưới không độ, sáng sớm đường đóng băng.'],
    },
    {
      contextVi: 'Bạn nghe một vận động viên được phỏng vấn sau khi giải nghệ.',
      lines: [
        man('Everyone asks if I miss the crowds, the medals, all that. And I suppose I expected to. But you know what really caught me out? Breakfast. For eighteen years somebody told me what to eat, when to sleep, when to train. Then suddenly it’s Monday morning, and nobody cares what I do. I stood in my kitchen for about an hour. It’s taken me two years to learn how to organise a day by myself.'),
      ],
      q: ['What did the athlete find difficult after retiring?', 'making his own daily decisions', 'losing the attention of the public', 'keeping his body in good condition', 'finding a new source of income', 'Anh mất hai năm mới biết tự sắp xếp một ngày, vì trước đây luôn có người bảo phải làm gì.'],
    },
    {
      contextVi: 'Bạn nghe một phụ nữ nói về cuốn sách vừa đọc.',
      lines: [
        woman('I nearly gave up after the first fifty pages, I’ll be honest. It’s slow, there are about thirty characters, and half of them have the same surname. But my brother kept telling me to stick with it, and I’m so glad I did. Once all the threads come together, you realise that every tiny detail at the start was there for a reason. I finished it at two in the morning and then went straight back to page one.'),
      ],
      q: ['What does the woman say about the book?', 'It rewards readers who are patient.', 'It is easy to follow from the start.', 'It has a disappointing ending.', 'It is shorter than she expected.', 'Mở đầu chậm và rối, nhưng kiên trì thì mọi chi tiết đều có lý do.'],
    },
  ],
  listenTalks: [
    {
      contextVi: 'Một đầu bếp nói về việc đóng cửa nhà hàng nổi tiếng của mình.',
      lines: [
        man('When I closed the restaurant, the newspapers decided I must have been bankrupt. We weren’t. We were full every night until the last one, with a waiting list of three months. The truth is that I’d stopped cooking. I had forty staff, I had accountants, I had meetings about napkins, and I realised one evening that I hadn’t touched a knife for eleven days. So now I’ve got a van and a tiny kitchen, and I cook lunch for whoever turns up. It’s one dish a day, and when it’s gone, it’s gone. Financially it’s madness. My old business partner thinks I’ve lost my mind. But something interesting has happened. When I had the restaurant, people used to photograph the food. Now they talk to me about it. An old man told me last week that my soup tasted like his mother’s, only with less salt, and he was right about the salt, so I changed it. In twenty years of fine dining, nobody ever dared to tell me anything like that.'),
      ],
      qs: [
        ['Why did the chef close his restaurant?', 'He was no longer doing what he loved.', 'It was losing money.', 'He had fallen out with his business partner.', 'Anh nhận ra đã mười một ngày không chạm vào dao, chỉ họp hành.'],
        ['What does he value about his new business?', 'honest comments from customers', 'the chance to make higher profits', 'photographs of his food', 'Khách nói thẳng món canh hơi mặn; hai mươi năm trước không ai dám nói.'],
      ],
    },
    {
      contextVi: 'Một nhà ngôn ngữ học nói về các ngôn ngữ sắp mất.',
      lines: [
        woman('People often imagine my work as a kind of rescue mission. I arrive in a village with a microphone, I record the last two speakers of a language, and the language is saved. I wish it were that simple. A recording is a wonderful thing to have, but it’s a bit like having a photograph of somebody. It isn’t the person. A language is only alive if children are using it to argue about whose turn it is to wash up. So these days I spend less time with the grandparents and far more with the parents, and I’ve learned not to lecture them. If you tell a young mother that it’s her duty to preserve her culture, she’ll nod politely and carry on using the national language, because that’s what gets her child a job. What does work is making the old language useful. In one community we helped teenagers to set up a radio station, mostly pop music and jokes. It’s terrible, to be frank. But for the first time in forty years, thirteen-year-olds are inventing new slang, and that’s the best sign I could ask for.'),
      ],
      qs: [
        ['What does the speaker say about recordings?', 'They cannot keep a language alive on their own.', 'They have become the most important part of her work.', 'They are too expensive to make.', 'Bản ghi như tấm ảnh của một người, không phải chính người đó.'],
        ['Why is she pleased with the radio station?', 'Young people are using the language creatively.', 'It has introduced teenagers to traditional music.', 'It attracts a large audience.', 'Trẻ mười ba tuổi đang tự nghĩ ra tiếng lóng mới, dù chương trình thì dở.'],
      ],
    },
    {
      contextVi: 'Một quản lý nói về thử nghiệm bỏ họp nội bộ.',
      lines: [
        man('Last spring we banned internal meetings for a month. The idea came from a junior designer, who’d worked out that she’d spent eleven hours that week listening to people talk about work and nine hours actually doing any. For the first few days it was bliss. By the second week, though, my inbox had exploded. Every question that used to take thirty seconds now took six emails. People weren’t meeting less, really. They were just doing it badly, in writing. So was the experiment a failure? Not at all. When the month was over, we didn’t simply go back to the old calendar. We made people apply for each meeting, one by one, explaining what decision it was supposed to produce. About a third of them never came back, and nobody has missed them. The weekly update went. The thing we call “stand-up” survived, because it’s short and because, to my surprise, the team fought for it. If I’d just asked them what to cut, they’d have said everything. Taking it all away was the only way of finding out what we needed.'),
      ],
      qs: [
        ['What problem did the ban on meetings cause?', 'an increase in written messages', 'a fall in the quality of the designs', 'arguments between departments', 'Hộp thư "nổ tung": câu hỏi ba mươi giây thành sáu email.'],
        ['What was the main benefit of the experiment?', 'It showed which meetings were useful.', 'It reduced everybody’s working hours.', 'It proved that meetings are unnecessary.', 'Bỏ hết là cách duy nhất để biết mình thực sự cần cuộc họp nào.'],
      ],
    },
  ],
  listenOpinions: {
    contextVi: 'Hai người bạn có con nhỏ nói về việc trường cấm điện thoại.',
    lines: [
      woman('Did you see the letter from school? No phones at all from September, not even at lunchtime.'),
      man('I did, and I nearly cheered. When I collect Leo, there are thirty children standing in a playground, and it’s completely silent. It’s unnatural.'),
      woman('It is a sad sight, I agree. We used to come home with our knees covered in mud.'),
      man('Exactly. I just wish they’d done it two years ago.'),
      woman('I’m less keen on “not at all”, though. Maya takes two buses, and if one of them’s cancelled, I want her to be able to ring me.'),
      man('We managed without them. You asked at the office, or you walked.'),
      woman('We did, but there were phone boxes on every corner in those days. I think they should be allowed to keep them switched off in their bags.'),
      man('They tried that at my nephew’s school. The teachers ended up spending half the day as detectives.'),
      woman('Hm. That I can believe. What annoys me more is that nobody asked the parents. It simply landed in our inbox as if it had all been decided.'),
      man('To be fair, if they’d consulted everybody, we’d still be discussing it at Christmas.'),
      woman('Perhaps. You know who really needs a ban, though? Us. I told Maya off for scrolling at dinner last night, and she pointed at my hand.'),
      man('Ouch. I’m exactly the same. I’ve checked mine twice since we sat down. We can hardly expect them to behave better than we do.'),
      woman('And I do worry that they’ll simply make up for it in the evening.'),
      man('I doubt it. When we took Leo’s away for a week in the summer, he complained for two days and then forgot all about it.'),
    ],
    statements: [
      ['It is a pity that children no longer play together at break time.', 'Both', 'Anh thấy sân chơi im lặng là "unnatural"; chị đồng ý "It is a sad sight".'],
      ['Children should be able to contact their parents in an emergency.', 'Woman', 'Chị muốn con gọi được khi xe buýt bị hủy; anh nói ngày xưa vẫn ổn.'],
      ['A partial ban creates extra work for teachers.', 'Man', 'Anh kể ở trường của cháu mình, thầy cô thành "detectives".'],
      ['The school should have asked for families’ opinions.', 'Woman', 'Chị bực vì không ai hỏi phụ huynh; anh cho rằng hỏi thì bàn mãi không xong.'],
      ['Adults do not set a good example.', 'Both', 'Chị bị con chỉ vào tay đang cầm điện thoại; anh nói "I’m exactly the same".'],
      ['Children will quickly get used to the new rule.', 'Man', 'Leo chỉ phàn nàn hai ngày rồi quên; chị thì lo bọn trẻ bù lại buổi tối.'],
    ],
  },
  listenTables: [
    {
      contextVi: 'Một nhà tâm lý nói về các thói quen được cho là giúp nhớ lâu.',
      title: 'What really helps us remember',
      lines: [
        woman('I’d like to go through some popular study habits and tell you what the evidence says. Let’s begin with the one that nearly everybody uses, namely highlighting. I’m afraid it does very little. The page becomes colourful, you feel that you’ve worked hard, and that feeling is precisely the danger, because you stop too soon. Compare that with testing yourself. Closing the book and trying to write down what you remember is unpleasant. You’ll get things wrong. But the effort of pulling information out of your head is what strengthens it, far more than putting it in again. Then there’s the question of music. Students always want me to say yes, and the answer is that it depends on the words. Songs in a language you understand compete for the same part of your attention as the text. Instrumental music, on the whole, does no harm. And finally sleep, which is the only method I know that requires no effort whatsoever. During the night the brain goes over what you learned in the day and decides what to keep. If you study until three in the morning, you’re filling the basket and throwing it away at the same time.'),
      ],
      rows: [
        ['Highlighting', 'gives a false sense of progress', 'works best when several colours are used', 'is useful before an exam', 'Tô màu khiến ta tưởng đã học chăm nên dừng quá sớm.'],
        ['Sleep', 'helps the brain select information', 'is less important than regular revision', 'should be short but frequent', 'Ban đêm não xem lại và quyết định giữ gì.'],
        ['Music', 'can distract if it has lyrics', 'always improves concentration', 'should be loud enough to hide noise', 'Lời hát hiểu được sẽ giành sự chú ý với bài đọc.'],
        ['Self-testing', 'feels hard but is effective', 'is mainly for young children', 'often causes lasting mistakes', 'Khó chịu nhưng chính nỗ lực lục lại trí nhớ mới làm nhớ lâu.'],
      ],
    },
    {
      contextVi: 'Một kiến trúc sư nói về việc cải tạo một tòa nhà cũ.',
      title: 'Restoring an old building',
      lines: [
        man('The old post office had been empty for sixteen years when we were asked to turn it into a library. I’ll take you through it more or less as you’d walk round. You come in through the main hall, and the first thing people say is that we’ve been lucky with the light. Luck had nothing to do with it. The windows had been painted black during the war, and three people spent four months scraping them by hand. Upstairs, the wooden floor looks original, and I’m often congratulated on saving it. I hate to disappoint anyone, but it came from a school that was being pulled down in the next street. The real floor had rotted away completely. Now, the staircase we did keep, though it nearly drove me to despair. It’s too steep for modern regulations, so officially it’s a piece of sculpture, and everyone uses the lift beside it. And the clock on the front of the building? We had the money to repair it, and we chose not to. It stopped at ten past four on the day the post office closed, and local people asked us to leave it as it was. I think that’s my favourite detail of all.'),
      ],
      rows: [
        ['The staircase', 'is not meant to be used', 'was made by a sculptor', 'has been moved outside', 'Dốc quá quy định nên chính thức chỉ là tác phẩm trưng bày, mọi người đi thang máy.'],
        ['The clock', 'was deliberately left broken', 'was too expensive to repair', 'was stolen when the post office closed', 'Có đủ tiền sửa nhưng chọn không sửa theo ý người dân.'],
        ['The windows', 'were cleaned with great effort', 'were replaced with new glass', 'were made larger than before', 'Ba người cạo sơn đen bằng tay suốt bốn tháng.'],
        ['The wooden floor', 'comes from a different building', 'is the original one', 'is a modern copy', 'Sàn lấy từ một ngôi trường bị phá; sàn gốc đã mục hết.'],
      ],
    },
  ],
});
