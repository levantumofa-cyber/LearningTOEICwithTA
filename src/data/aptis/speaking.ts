import type { SpeakingPrompt } from '../../types/aptis';

/**
 * Đề Nói tự soạn, đúng cấu trúc bản Advanced. Phần 3 và phần 4 đi liền nhau và chấm chung một điểm,
 * nên câu hỏi thêm (phần 4) nằm trong đề phần 3. Ảnh dùng lại từ kho ảnh của app.
 */
export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  /* ---------- Phần 1 ---------- */
  {
    id: 's1-work',
    part: 1,
    title: 'Hai nơi làm việc',
    photos: ['scene-construction-site', 'scene-courtroom-meeting'],
    questions: [
      'Tell me what you see in the two pictures.',
      'What would be difficult about working in these two places?',
      'Which of these two types of work do you think is more important for society, and why?',
    ],
    models: [
      'Both pictures show people studying documents together, although the settings could hardly be more different. In the first one, two builders wearing hard hats and high-visibility jackets are leaning over a large plan which has been spread out on a wooden table. Behind them there is some scaffolding, and the building looks half finished. In the second picture, by contrast, three people in suits are sitting around a table in a bright office. One of them is pointing at some papers, and they seem to be deep in discussion, possibly about a contract.',
      'I imagine the main challenge on the building site would be physical. You would have to be outdoors in all weathers, and there is always a risk of getting injured, so you could never afford to lose concentration. The office looks far more comfortable, but the pressure there is probably mental. If those three people are negotiating something important, they might have to deal with tight deadlines and difficult clients, and that kind of stress is much harder to leave behind when you go home in the evening.',
      'It is tempting to say that builders matter more, because without them we would have no homes, schools or hospitals. Having said that, nothing gets built unless somebody has organised the money, the permits and the contracts first. So, on balance, I would argue that the two depend on each other. If I were forced to choose, though, I would go for construction, simply because its results last for generations, and because the people who do it rarely get the recognition they deserve.',
    ],
    modelNotesVi: [
      'Câu đầu luôn nêu điểm chung của hai ảnh, rồi mới tả từng ảnh. Đừng tả ảnh một xong mới sang ảnh hai mà quên so sánh.',
      'Suy đoán bằng nhiều cách: "seem to be", "possibly", "I imagine", "might have to".',
      'Câu ba nêu hai phía rồi mới chọn: "It is tempting to say… Having said that… If I were forced to choose…".',
    ],
  },
  {
    id: 's1-shopping',
    part: 1,
    title: 'Hai kiểu mua sắm',
    photos: ['scene-farmers-market', 'scene-x-store-shelf'],
    questions: [
      'Tell me what you see in the two pictures.',
      'What are the advantages of shopping in each of these places?',
      'How do you think food shopping will change in the future?',
    ],
    models: [
      'These two pictures both have to do with buying food, but the atmosphere is completely different. In the first one, a man in an apron is handing a bag to a customer at a fruit stall. The fruit is displayed in wooden boxes under a striped cover, and judging by their coats, it must be quite cold. The second picture was taken in a supermarket. A woman is on her own between two long rows of shelves, reaching up for something on the top one. There is nobody around to help her, which makes it feel rather impersonal.',
      'The great thing about a market is the contact with the seller. You can ask where the fruit was grown, taste it before you buy, and maybe even negotiate the price. What is more, the money goes straight to a local business. A supermarket, on the other hand, wins on convenience. Everything is under one roof, the prices are clearly marked, and you can go there at nine in the evening if you have been working all day. For busy families, that probably outweighs the lack of personal service.',
      'I suspect that most of our everyday shopping will be done online, and that fridges may even order milk by themselves before we notice it is running out. Paradoxically, though, I think markets will survive and possibly become more popular. Once the boring part of shopping has been automated, people will have more time for the enjoyable part, such as choosing good bread or chatting to a farmer. So I would expect ordinary supermarkets, rather than markets, to be the ones that struggle.',
    ],
    modelNotesVi: [
      '"judging by their coats, it must be quite cold": suy luận từ chi tiết trong ảnh, ăn điểm hơn liệt kê đồ vật.',
      'Câu hai trả lời đủ cả hai nơi, nối bằng "on the other hand" và kết bằng một nhận xét chung.',
      'Câu ba dùng nhiều cách nói về tương lai: "will be done", "may even", "once… has been automated", "I would expect".',
    ],
  },
  {
    id: 's1-learning',
    part: 1,
    title: 'Hai cách học',
    photos: ['scene-library-study', 'scene-conference-talk'],
    questions: [
      'Tell me what you see in the two pictures.',
      'How do you think the people in these pictures are feeling?',
      'What is the best way for adults to learn something new?',
    ],
    models: [
      'What these pictures have in common is that everybody in them is learning something, but they are going about it in very different ways. In the first one, a young man and a young woman are sitting opposite each other in a library, reading by the light of an old-fashioned lamp. They are not talking at all. The second picture shows a lecture or a conference. A speaker is standing next to a lectern, pointing at a bar chart, while a large audience watches from rows of seats. It is a much more public, and more passive, kind of learning.',
      'The two students look absorbed in what they are doing. They might be a little tired, especially if they have exams coming up, but there is something quite peaceful about the scene. As for the conference, it is harder to tell, because we can only see the backs of people’s heads. Some of them are probably fascinated, whereas others may be secretly wondering when lunch is. The speaker, I would guess, is more nervous than he looks, since talking to so many strangers can be nerve-racking.',
      'In my experience, adults learn best when they can use the new skill immediately. You can listen to lectures about swimming for years, but you will not learn until you get into the water. That is not to say that theory is useless, because it does save you from making the same mistakes as everybody else. The ideal, I would say, is a short explanation followed by plenty of practice, preferably with somebody who can tell you honestly what you are doing wrong.',
    ],
    modelNotesVi: [
      'Mở bài bằng câu nhấn mạnh "What these pictures have in common is that…".',
      'Khi không nhìn rõ thì nói thẳng và suy đoán: "it is harder to tell, because…".',
      'Một ví dụ dễ hình dung (học bơi) thay cho ba lý do chung chung.',
    ],
  },
  {
    id: 's1-park',
    part: 1,
    title: 'Hai cách tận hưởng công viên',
    photos: ['scene-x-picnic-occupied', 'scene-x-outdoor-musicians'],
    questions: [
      'Tell me what you see in the two pictures.',
      'Why do people enjoy spending time in places like these?',
      'Should cities spend more money on parks? Why or why not?',
    ],
    models: [
      'Both of these photos were taken in a park, and in both of them people seem to be making the most of a quiet day. In the first picture, a man and a woman are chatting on folding chairs. There are four empty chairs around them, so perhaps they are waiting for some friends who are running late. The second picture is livelier. Three musicians are playing together near some benches, one on the cello, one on the guitar and one on the violin. Oddly enough, there does not appear to be an audience, so they may just be rehearsing.',
      'I think it comes down to contrast. Most of us spend the week indoors, staring at a screen, so simply sitting under a tree feels like a holiday. Parks are also one of the few places where nobody expects you to buy anything. You can meet friends, play an instrument or do absolutely nothing, and it does not cost a penny. For people who live in small flats without a balcony, a park is effectively their garden, which is why it matters so much to them.',
      'I would say yes, without hesitation. Parks are sometimes treated as a luxury, but if you consider how much is spent on treating stress and heart disease, they are actually remarkably good value. They also cool the city down in summer, which is going to become more and more important. The only condition I would add is that the money should be spread fairly. It makes little sense to plant another rose garden in a wealthy district while children elsewhere have nowhere to play.',
    ],
    modelNotesVi: [
      'Tự nêu câu hỏi từ chi tiết lạ trong ảnh (ghế trống, không có khán giả) rồi suy đoán: có thêm điều để nói cho đủ 45 giây.',
      '"I think it comes down to contrast" nêu một ý chính duy nhất rồi mới triển khai.',
      'Đồng ý kèm điều kiện: "The only condition I would add is that…".',
    ],
  },

  /* ---------- Phần 2 ---------- */
  {
    id: 's2-patience',
    part: 2,
    title: 'Sự kiên nhẫn',
    questions: [
      'Tell me about a time when you had to be very patient.',
      'How did you feel about it?',
      'Why do you think many people find it difficult to be patient nowadays?',
    ],
    models: [
      'The occasion that comes to mind is when I taught my father to use a smartphone. He had resisted the idea for years, but when my sister moved abroad, he suddenly wanted to be able to see her face when they talked. I assumed it would take an afternoon. In fact, it took the best part of two months. We would go through the same four steps every Sunday, and by the following Sunday he would have forgotten at least two of them.\n\nI have to admit that I was not a saint about it. At first I felt frustrated, particularly when he blamed the phone for his own mistakes. But at some point it dawned on me that he had once spent just as long teaching me to ride a bicycle, and I do not remember him ever raising his voice. From then on, I actually began to look forward to those Sundays. When he finally managed to call my sister on his own, I was prouder of him than I had been of my own degree.\n\nAs for why patience is so rare these days, I think we have simply got out of practice. If a film takes five seconds to load, we feel that something has gone wrong. We have built a world in which waiting is treated as a fault to be fixed, so naturally we struggle with the things that cannot be hurried, such as learning a language, raising a child or getting to know somebody. The irony is that those are precisely the things that turn out to be worth the wait.',
    ],
    modelNotesVi: [
      'Ba đoạn ứng với ba câu hỏi, mỗi đoạn khoảng 40 giây. Khi chuẩn bị chỉ ghi ba từ khóa cho ba đoạn.',
      'Kể chuyện bằng nhiều thì: "had resisted", "would go through", "would have forgotten".',
      'Đoạn ba khái quát lên xã hội, có một câu kết đáng nhớ ("The irony is that…").',
    ],
  },
  {
    id: 's2-promise',
    part: 2,
    title: 'Lời hứa',
    questions: [
      'Tell me about an important promise that you made.',
      'How did you feel while you were trying to keep it?',
      'Is it ever acceptable to break a promise?',
    ],
    models: [
      'A few years ago I promised a close friend that I would run a half marathon with her. She had just recovered from a serious illness, and she wanted to prove to herself that she was well again. I said yes before I had thought it through, because at that time I could not have run for a bus, let alone for twenty-one kilometres. We had five months to prepare.\n\nTo begin with, I regretted it bitterly. It was winter, it was dark at six in the morning, and every muscle in my body was complaining. There were days when I would have given anything for a decent excuse. What kept me going was the thought of explaining to her why I had stopped. Gradually, though, the feeling shifted from obligation to something closer to pride, and crossing that finishing line together was one of the happiest moments of my life. We came almost last, by the way, and neither of us cared in the slightest.\n\nAs to whether a promise can ever be broken, I believe it can, but only under certain conditions. Suppose you have promised to keep a secret, and you then find out that somebody is in danger. In a case like that, keeping your word would do more harm than breaking it. What I find hard to accept is when people break promises merely because they have become inconvenient. If you really cannot do what you said, the least you can do is say so early and honestly, rather than hoping that the other person will forget.',
    ],
    modelNotesVi: [
      '"could not have run for a bus, let alone for twenty-one kilometres": cấu trúc "let alone" rất C1.',
      'Cảm xúc thay đổi theo thời gian ("To begin with… Gradually, though…") giúp nói đủ dài mà không lặp.',
      'Câu trả lời ba có điều kiện, có ví dụ giả định ("Suppose you have promised…") và có giới hạn.',
    ],
  },
  {
    id: 's2-change',
    part: 2,
    title: 'Sự thay đổi',
    questions: [
      'Tell me about a big change in your life.',
      'How did you deal with it?',
      'Do you think people generally welcome change or avoid it?',
    ],
    models: [
      'The biggest change I have been through was moving from a small town to the capital when I was eighteen. Until then, I had lived in a place where everybody knew my grandparents, and where the most exciting event of the week was the Saturday market. Within a single day, I found myself sharing a room with three strangers, in a city where nobody would have noticed if I had disappeared.\n\nI wish I could say that I handled it well. For the first month I went home every weekend and complained to anyone who would listen. What eventually helped was something very small. I started having breakfast at the same noodle stall every morning, and after a couple of weeks the owner began to greet me by name. It sounds trivial, but having one familiar face made the whole city seem less hostile. After that I forced myself to say yes to every invitation for a month, however tired I was, and by the end of the year I could not imagine living anywhere else.\n\nIn general, I think people are far more afraid of change than they like to admit, but that what frightens us is not change itself so much as a lack of control. Hardly anyone complains about a change they have chosen, like a new home or a new job. It is when a decision is made over our heads that we dig our heels in. That is why I believe managers and politicians should spend less time announcing changes and more time explaining them.',
    ],
    modelNotesVi: [
      'Chi tiết nhỏ và thật (quán phở quen) thuyết phục hơn nhiều so với "I made many new friends".',
      '"not change itself so much as a lack of control": cấu trúc "not A so much as B".',
      'Thành ngữ dùng đúng chỗ: "made over our heads", "dig our heels in".',
    ],
  },
  {
    id: 's2-advice',
    part: 2,
    title: 'Lời khuyên',
    questions: [
      'Tell me about a piece of advice that was useful to you.',
      'How did it affect you?',
      'Why do people often ignore good advice?',
    ],
    models: [
      'The best advice I have ever been given came from my first boss. I had just made quite an embarrassing mistake: I had sent a report with the wrong figures to about fifty people. I went into her office expecting to be shouted at. Instead, she said, “Tell people about a problem before they discover it, and it becomes your problem to solve. Tell them afterwards, and it becomes your fault.” I wrote it down that evening, and I have still got the piece of paper.\n\nIt has shaped the way I work ever since. Before that, my instinct had always been to hide bad news and hope that I could fix it quietly. Now, as soon as something starts to go wrong, I let the people concerned know, and I try to offer at least one possible solution. It is never comfortable, but the reaction is almost always milder than I had feared. If anything, people trust me more because of it.\n\nWhy do we ignore good advice, then? Partly, I suppose, because it tends to come at the wrong moment, when we are too upset or too proud to listen. But I also think that advice only really makes sense once you have had the experience it is based on. My parents told me a hundred times to save some money every month, and I nodded every time. It was not until I had to borrow from a friend to pay my rent that I actually understood what they meant. So perhaps good advice is never completely wasted. It just takes a while to arrive.',
    ],
    modelNotesVi: [
      'Trích lời nói trực tiếp làm câu chuyện sống động và dễ kể hơn khi đang căng thẳng.',
      'Câu chẻ thời gian: "It was not until… that I actually understood".',
      'Tự đặt câu hỏi để chuyển đoạn: "Why do we ignore good advice, then?".',
    ],
  },
  {
    id: 's2-success',
    part: 2,
    title: 'Thành công',
    questions: [
      'Tell me about something you achieved that was not easy.',
      'What did you learn from the experience?',
      'Do you think society has the right idea about what success means?',
    ],
    models: [
      'Something I am quietly proud of is learning to speak in public. That may not sound like much, but at school I was the kind of student who would pretend to be ill in order to avoid giving a presentation. Then, about five years ago, I was asked to introduce a guest speaker in front of two hundred people, and there was no way of getting out of it. I practised in front of the mirror, in the shower and, I am sorry to say, on the bus.\n\nThe introduction lasted ninety seconds and I can hardly remember any of it, but nobody laughed and nobody left. What I took away from it was that confidence is not something you need to have before you start. It is something you are given afterwards, as a kind of reward. I also learned that an audience is generally on your side. People do not want you to fail, because it is just as painful for them.\n\nAs for how society sees success, I am not convinced that we have got it right. We tend to measure what is easy to count, like salaries, job titles or the number of followers somebody has. By that standard, a nurse who has comforted hundreds of frightened patients has achieved less than somebody who sells sports cars, which strikes me as absurd. Having said that, I do sense that attitudes are shifting, especially among younger people, who seem to value free time and a clear conscience more than their parents did. I hope that continues.',
    ],
    modelNotesVi: [
      'Chọn chuyện nhỏ nhưng kể được chi tiết, đừng chọn chuyện lớn mà chỉ nói chung chung.',
      '"What I took away from it was that…" dẫn vào bài học, hay hơn "I learned that…".',
      'Phê phán kèm ví dụ cụ thể rồi nhượng bộ: "which strikes me as absurd. Having said that…".',
    ],
  },
  {
    id: 's2-teamwork',
    part: 2,
    title: 'Làm việc cùng người khác',
    questions: [
      'Tell me about a time when you had to work with someone very different from you.',
      'How did you feel at the beginning, and how did that change?',
      'What makes people good at working together?',
    ],
    models: [
      'A couple of years ago I was put in charge of organising an event with a colleague who was my complete opposite. I like lists, deadlines and arriving ten minutes early. He carried everything in his head, answered messages at midnight and had what he called a flexible attitude to time. We had six weeks to prepare a conference for three hundred people.\n\nTo be perfectly honest, I was dreading it, and after the first meeting I even asked my manager whether I could do it by myself. I am very glad she said no. The turning point came when our main speaker cancelled two days before the event. While I was still staring at my beautiful schedule, he had already phoned five people and found a replacement who turned out to be better than the original. From then on I stopped trying to turn him into another version of me. He dealt with people and surprises, I dealt with plans and money, and it worked wonderfully.\n\nSo what makes people good at working together? Most would probably say communication, and that certainly matters. But I would put respect first, and by that I mean genuinely believing that the other person can see something you cannot. If you have that, you can disagree quite fiercely without falling out. If you do not, no amount of meetings will help. I would also say that a sense of humour is badly underrated. It is remarkably difficult to stay angry with somebody who has just made you laugh.',
    ],
    modelNotesVi: [
      'Tả hai người bằng hành động ("answered messages at midnight") thay cho tính từ.',
      '"The turning point came when…" là câu bản lề của mọi câu chuyện kể: nên thuộc.',
      'Câu ba nêu ý thường gặp rồi vượt lên: "Most would probably say… But I would put respect first".',
    ],
  },

  /* ---------- Phần 3 và 4 ---------- */
  {
    id: 's3-cooking',
    part: 3,
    title: 'Dạy nấu ăn ở trường',
    topic: 'All children should learn to cook at school.',
    forPoints: ['healthier eating habits', 'a useful skill for life', 'fun and practical', 'learn about other cultures'],
    againstPoints: ['expensive equipment', 'less time for other subjects', 'risk of accidents', 'parents can teach this'],
    questions: [
      'Give a short presentation on the topic for a group of people. Use at least two points from each side. You have one minute to prepare and one and a half minutes to speak.',
    ],
    followUp: 'Apart from cooking, what other practical skills do you think young people need?',
    models: [
      'Good morning, everyone. Today I would like to look at whether every child should learn to cook at school, and I will start with the case in favour.\n\nThe strongest argument, to my mind, is health. Children who know what goes into a meal are far less likely to live on fast food later on. Closely linked to that is the fact that cooking is a skill for life. Many of us leave school able to calculate the area of a circle, but unable to make a decent soup, and most of us need soup rather more often.\n\nThere are, however, some serious objections. The first is cost. Ovens, ingredients and safe kitchens are not cheap, and schools in poorer areas might simply not be able to afford them. What is more, the timetable is already full, so an hour of cooking would mean an hour less of something else, such as science or sport.\n\nWeighing up both sides, I believe that schools should teach cooking, but on a modest scale: perhaps one term, with simple equipment and the help of parents. That way, children would gain the essentials without missing out elsewhere. Thank you for listening. I would be happy to take any questions.',
      'The one I would put at the top of the list is managing money. Plenty of young people start their first job without knowing how interest works or what is written in a rental contract, and they often find out the hard way. I would also add basic repairs, because we throw away far too many things that could be fixed in ten minutes. Finally, though it may sound odd to call it practical, I think learning how to disagree politely is invaluable. You will use it in every job, every marriage and every family dinner for the rest of your life.',
    ],
    modelNotesVi: [
      'Có lời chào, câu giới thiệu bố cục, kết luận và lời cảm ơn: đề yêu cầu nói với một nhóm người.',
      'Mỗi phía đúng hai ý, mỗi ý kèm một lý do hoặc ví dụ. Nhồi bốn ý thì không kịp phát triển.',
      'Câu chuyển phía: "There are, however, some serious objections". Câu cân nhắc: "Weighing up both sides…".',
    ],
  },
  {
    id: 's3-transport',
    part: 3,
    title: 'Giao thông công cộng miễn phí',
    topic: 'Public transport in cities should be free for everyone.',
    forPoints: ['fewer cars on the road', 'helps people with low incomes', 'cleaner air', 'more visitors in the city centre'],
    againstPoints: ['higher taxes', 'overcrowded buses and trains', 'less money for repairs', 'people may not value it'],
    questions: [
      'Give a short presentation on the topic for a group of people. Use at least two points from each side. You have one minute to prepare and one and a half minutes to speak.',
    ],
    followUp: 'What else could be done to persuade people to use their cars less?',
    models: [
      'Good afternoon, and thank you for coming. The question I would like to discuss today is whether public transport ought to be free for everyone.\n\nLet me begin with the advantages. First and foremost, free buses and trains would tempt a good number of drivers out of their cars, which would ease congestion for everybody, including those who still have to drive. Secondly, it would make a real difference to people on low incomes. For somebody who cleans offices on the other side of the city, the cost of travel can swallow up an hour’s wages every day.\n\nOn the other side of the argument, nothing is ever truly free. If passengers do not pay, taxpayers will, and that includes people in the countryside who may not see a bus from one week to the next. There is also the danger that the system would become a victim of its own success. If trains are already packed at eight in the morning, removing the fare will hardly help.\n\nOn balance, then, I am in favour of making transport cheaper rather than completely free, starting with students, pensioners and those on low pay. In my view, comfort and reliability do more to change habits than price alone. Thank you very much.',
      'I think the key is to make the alternative more attractive rather than to punish drivers. If there were safe cycle lanes separated from traffic, for instance, many more parents would let their children cycle to school. Employers could also play a part by allowing staff to start at different times, so that not everybody is travelling at eight o’clock. Having said that, a small charge for driving into the centre does seem to work, as long as the money is visibly spent on better buses. People will accept paying more if they can see what they are getting in return.',
    ],
    modelNotesVi: [
      'Kết luận không chọn hẳn một phía mà đề xuất phương án giữa có điều kiện: đúng tinh thần "balanced argument".',
      '"become a victim of its own success", "swallow up an hour’s wages": hình ảnh ngắn, dễ nhớ.',
      'Câu trả lời phần 4 mở ngay bằng ý chính, không nhắc lại câu hỏi.',
    ],
  },
  {
    id: 's3-fourday',
    part: 3,
    title: 'Tuần làm việc bốn ngày',
    topic: 'Companies should introduce a four-day working week.',
    forPoints: ['more time for family and hobbies', 'staff less tired', 'saves energy', 'attracts good employees'],
    againstPoints: ['longer working days', 'customers cannot contact the company', 'not possible in every job', 'less money earned'],
    questions: [
      'Give a short presentation on the topic for a group of people. Use at least two points from each side. You have one minute to prepare and one and a half minutes to speak.',
    ],
    followUp: 'Do you think people will work more or less in the future than they do now?',
    models: [
      'Hello, everyone. I am here to talk about an idea that sounds almost too good to be true: working four days a week instead of five.\n\nThose in favour generally make two points. The first is that employees come back rested. A tired person can easily spend a whole Friday doing two hours of real work, so the company may be losing less than it thinks. The second concerns recruitment. When good candidates can choose between several employers, an extra free day may well be more persuasive than a slightly higher salary.\n\nNevertheless, there are practical drawbacks that cannot be ignored. If the same number of hours has to be squeezed into four days, people may end up working until eight in the evening, and that rather defeats the purpose. In addition, the idea simply does not fit every profession. A software company can close on Fridays, but a hospital obviously cannot, and it would be unfair if only office workers benefited.\n\nTaking everything into account, I would encourage companies to try it for six months and to measure the results honestly, instead of either rejecting it or introducing it overnight. If output stays the same and people are happier, it would be hard to argue against. Thank you for your attention.',
      'History suggests that we will work fewer hours, because that has been the general trend for over a century. On the other hand, technology has blurred the line between work and free time. My grandfather never answered a customer while he was on the beach, whereas plenty of people do exactly that today. So my guess is that the official working week will get shorter, but that we will have to learn to protect our free time much more actively. Otherwise, we will be on holiday in theory and at work in practice.',
    ],
    modelNotesVi: [
      'Câu mở gây chú ý: "an idea that sounds almost too good to be true".',
      '"that rather defeats the purpose", "it would be hard to argue against": cụm tự nhiên, dùng lại được cho nhiều đề.',
      'So sánh ông mình với hiện tại là cách dễ nhất để kéo dài câu trả lời phần 4.',
    ],
  },
  {
    id: 's3-tourism',
    part: 3,
    title: 'Thuế du lịch',
    topic: 'Tourists should pay a daily tax in popular cities.',
    forPoints: ['money for repairs and cleaning', 'fewer crowds', 'fairer for local people', 'protects old buildings'],
    againstPoints: ['fewer visitors for shops and hotels', 'unfair on poorer travellers', 'difficult to collect', 'tourists already spend a lot'],
    questions: [
      'Give a short presentation on the topic for a group of people. Use at least two points from each side. You have one minute to prepare and one and a half minutes to speak.',
    ],
    followUp: 'How can tourists make sure that their visit benefits the people who live there?',
    models: [
      'Good morning, ladies and gentlemen. In the next minute and a half I would like to consider whether visitors to popular cities should be charged a daily tax.\n\nThere are two main reasons for supporting the idea. To start with, tourists use the streets, the water and the rubbish collection just as residents do, yet it is the residents who pay for them. A small daily charge would share that burden more fairly. Beyond that, the money could be set aside for old buildings, which suffer visibly when millions of feet pass over their floors every year.\n\nThe opposing arguments deserve to be heard as well. Hotel and restaurant owners fear that visitors will simply go elsewhere, and in some towns practically every family depends on tourism in one way or another. There is also a question of fairness. Five euros a day means nothing to somebody in a luxury hotel, but it might put a family with three children off altogether.\n\nMy own view is that such a tax is justified provided that two conditions are met: children should be exempt, and every euro collected should be spent openly on the city itself. If visitors can see what they are paying for, I doubt that many will object. Thank you.',
      'The simplest thing is to spend money where it stays in the community. A room in a family-run guesthouse or a meal in a small restaurant does far more good than the same amount spent in an international chain. It also helps to travel outside the busiest months, when businesses are struggling and the streets are not yet full. Above all, though, I think it is a matter of attitude. If you remember that you are walking through somebody’s neighbourhood rather than through a theme park, you will probably behave in a way that makes people glad you came.',
    ],
    modelNotesVi: [
      'Nêu điều kiện cho ý kiến của mình: "justified provided that two conditions are met".',
      'Từ thay cho "tourists": visitors, travellers, millions of feet. Đổi từ liên tục là tiêu chí từ vựng C1.',
      'Kết phần 4 bằng tương phản "somebody’s neighbourhood rather than a theme park".',
    ],
  },
  {
    id: 's3-homework',
    part: 3,
    title: 'Bỏ bài tập về nhà',
    topic: 'Schools should stop giving homework to young children.',
    forPoints: ['more time to play', 'less stress at home', 'better sleep', 'parents often do it for them'],
    againstPoints: ['learn to work alone', 'practise what was taught', 'parents see what children learn', 'prepares them for secondary school'],
    questions: [
      'Give a short presentation on the topic for a group of people. Use at least two points from each side. You have one minute to prepare and one and a half minutes to speak.',
    ],
    followUp: 'What can parents do to help their children enjoy learning?',
    models: [
      'Good evening, everybody, and thank you for giving up your evening. We are here to discuss a proposal that will probably divide this room: abolishing homework for young children.\n\nSupporters of the idea point out, first of all, that childhood is short. After six hours in a classroom, a seven-year-old needs to run, build and imagine, all of which teach just as much as a worksheet does. They also remind us what homework does to family life. In many homes, the hour between dinner and bedtime has turned into a daily battle, and nobody learns much in the middle of an argument.\n\nTeachers who disagree make some valid points too. Homework, they say, is where children first discover how to work on their own, without somebody standing beside them. Moreover, skills such as reading and multiplication need regular practice, and there is only so much that can be done in a class of thirty-five.\n\nHaving considered both positions, I would suggest a compromise. Let us replace written homework with fifteen minutes of reading at bedtime. Children would still practise every day, parents would still see their progress, and the battle might finally come to an end. Thank you.',
      'More than anything else, I would say they should show some curiosity themselves. Children copy what we do, not what we tell them to do, so a parent who reads will usually raise a child who reads. It also helps to change the question at dinner. Instead of asking what mark they got, you could ask what surprised them that day. And when they do make a mistake, it is worth pausing before correcting it, because working out what went wrong is often the most interesting part of learning. Unfortunately, it is also the part that we tend to take away from them.',
    ],
    modelNotesVi: [
      'Nói đúng vai: họp phụ huynh buổi tối, nên có "thank you for giving up your evening".',
      'Tường thuật ý người khác để giữ cân bằng: "Supporters point out…", "Teachers who disagree…".',
      'Kết bằng một đề xuất cụ thể đáp ứng cả hai phía.',
    ],
  },
];

/** Số bài nói trọn bộ (ghép đề thứ n của các phần). */
export const SPEAKING_FULL_SETS = 4;

export function getSpeakingFullSet(no: number): SpeakingPrompt[] {
  return ([1, 2, 3] as const)
    .map((part) => SPEAKING_PROMPTS.filter((p) => p.part === part)[no - 1])
    .filter((p): p is SpeakingPrompt => Boolean(p));
}
