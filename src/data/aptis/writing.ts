import type { WritingPrompt } from '../../types/aptis';

/**
 * Đề Viết tự soạn, đúng cấu trúc bản Advanced: ba tin nhắn 30–40 từ, email 120–150 từ,
 * bài báo 180–220 từ. Đề thứ n của mỗi phần ghép lại thành bài viết trọn bộ số n.
 */
export const WRITING_PROMPTS: WritingPrompt[] = [
  /* ---------- Phần 1 ---------- */
  {
    id: 'w1-film',
    part: 1,
    title: 'Câu lạc bộ phim',
    situation:
      'You are a member of a film club. You are talking to three other members in the film club chat room. Talk to them using sentences. Use 30–40 words per answer.',
    chats: [
      { name: 'Priya', text: 'Hi, and welcome to the club! What kind of films do you usually watch, and why do you enjoy them?' },
      { name: 'Daniel', text: 'Do you prefer going to the cinema or watching films at home?' },
      { name: 'Elena', text: 'We need ideas for next month. Which film should we all watch together?' },
    ],
    models: [
      'Thanks, Priya! I mostly watch documentaries, although I have a weakness for clever crime dramas too. What draws me to them is the feeling that I have learned something about people by the time the credits roll.',
      'It depends on the film, to be honest. For anything visually spectacular, nothing beats a big screen and a silent audience. For slower stories, however, I would much rather be at home with a cup of tea.',
      'How about a film none of us has heard of, perhaps an independent one from Iceland or Korea? If everybody comes to it without expectations, the discussion afterwards is bound to be livelier than usual.',
    ],
    modelNotesVi: [
      'Mỗi câu trả lời đi thẳng vào câu hỏi rồi thêm một lý do cụ thể, không mở bài dài.',
      'Giọng thân mật nhưng vẫn có cấu trúc khó: "What draws me to them is…", "is bound to be".',
    ],
  },
  {
    id: 'w1-cooking',
    part: 1,
    title: 'Câu lạc bộ nấu ăn',
    situation:
      'You are a member of a cooking club. You are talking to three other members in the cooking club chat room. Talk to them using sentences. Use 30–40 words per answer.',
    chats: [
      { name: 'Marcus', text: 'Hello! How did you become interested in cooking?' },
      { name: 'Yuki', text: 'Tell us about a dish from your country that we should try.' },
      { name: 'Hannah', text: 'Do you think children should learn to cook at school?' },
    ],
    models: [
      'Hi, Marcus! It was sheer necessity at first. When I moved away for university, I could barely boil an egg, so I started phoning my mother for recipes. Before long, cooking had become my favourite way to unwind.',
      'You should definitely try bun cha, which is grilled pork served with noodles, fresh herbs and a slightly sweet dipping sauce. It looks simple, yet getting the balance of flavours right takes a surprising amount of practice.',
      'Absolutely. Not only would it encourage healthier habits, but it would also teach children to plan, measure and work together. Had I learned at school, I would not have lived on instant noodles for a year!',
    ],
    modelNotesVi: [
      'Có đảo ngữ tự nhiên: "Not only would it…", "Had I learned…". Mỗi phần chỉ cần một cấu trúc khó như vậy.',
      'Trả lời về món ăn vẫn có so sánh, đánh giá chứ không chỉ liệt kê nguyên liệu.',
    ],
  },
  {
    id: 'w1-walking',
    part: 1,
    title: 'Câu lạc bộ đi bộ đường dài',
    situation:
      'You are a member of a walking club. You are talking to three other members in the walking club chat room. Talk to them using sentences. Use 30–40 words per answer.',
    chats: [
      { name: 'Oliver', text: 'Welcome! Where do you like to go walking, and what is special about that place?' },
      { name: 'Farah', text: 'Do you prefer walking alone or in a group?' },
      { name: 'Tomas', text: 'What can we do to attract more young people to the club?' },
    ],
    models: [
      'Hi, Oliver! My favourite route follows a river just outside the city. It is hardly dramatic, but early in the morning, when mist is still rising from the water, you forget that the ring road is nearby.',
      'In a group, on the whole. Conversation makes the steep sections seem shorter, and it is safer if somebody twists an ankle. That said, I do set aside one solitary walk a month to clear my head.',
      'Perhaps we should stop calling them walks! Themed events, such as photography trails or sunrise climbs followed by breakfast, would appeal to younger people far more. We could also let members bring a friend for free.',
    ],
    modelNotesVi: [
      'Câu trả lời thứ hai nêu lập trường rồi nhượng bộ bằng "That said": cách ngắn nhất để thể hiện suy nghĩ hai chiều.',
      '"It is hardly dramatic, but…" là lối nói giảm, nghe tự nhiên hơn "It is not very beautiful".',
    ],
  },
  {
    id: 'w1-volunteer',
    part: 1,
    title: 'Nhóm tình nguyện',
    situation:
      'You are a member of a volunteering group. You are talking to three other members in the group chat room. Talk to them using sentences. Use 30–40 words per answer.',
    chats: [
      { name: 'Grace', text: 'Hi! What made you decide to join our volunteering group?' },
      { name: 'Ahmed', text: 'What skills do you have that could be useful for our projects?' },
      { name: 'Sofia', text: 'Some people say volunteers should be paid. What do you think?' },
    ],
    models: [
      'Hello, Grace! I had been meaning to volunteer for years, but work always got in the way. Then a neighbour told me how rewarding she found your reading scheme, and I finally ran out of excuses.',
      'I am fairly organised, so I could draw up schedules or keep track of donations. I have also given quite a few presentations at work, which might come in handy when we need to approach local businesses.',
      'I would be reluctant to go that far, Sofia. Once money is involved, it becomes a job like any other. Covering travel costs, on the other hand, seems only fair, since nobody should lose out by helping.',
    ],
    modelNotesVi: [
      'Không đồng ý một cách lịch sự: "I would be reluctant to go that far".',
      'Cụm động từ tự nhiên: "get in the way", "come in handy", "lose out", "run out of excuses".',
    ],
  },
  {
    id: 'w1-music',
    part: 1,
    title: 'Câu lạc bộ âm nhạc',
    situation:
      'You are a member of a music club. You are talking to three other members in the music club chat room. Talk to them using sentences. Use 30–40 words per answer.',
    chats: [
      { name: 'Lucia', text: 'Welcome! What kind of music do you listen to, and when do you listen to it?' },
      { name: 'Kwame', text: 'Have you ever played a musical instrument, or would you like to learn one?' },
      { name: 'Ingrid', text: 'Our end-of-year concert is coming up. What should we do to make it special?' },
    ],
    models: [
      'Hi, Lucia! Mostly jazz, and mostly in the kitchen. There is something about chopping onions to an old trumpet solo that makes even a Monday bearable. On longer journeys, though, I tend to go for film music.',
      'I took piano lessons for two years, during which my poor neighbours learned to dread five o’clock. I have always regretted giving up, so if you know a patient teacher who accepts adults, please send me the number.',
      'What about asking each of us to bring one song that means something to us, and to say a few words about why? People remember stories far longer than they remember perfect performances, and it would cost nothing.',
    ],
    modelNotesVi: [
      'Chi tiết nhỏ và thật (thái hành, hàng xóm sợ lúc năm giờ) làm câu trả lời có giọng riêng mà vẫn ngắn.',
      '"during which…" nối hai ý bằng mệnh đề quan hệ thay cho "and".',
    ],
  },
  {
    id: 'w1-gardening',
    part: 1,
    title: 'Nhóm làm vườn',
    situation:
      'You are a member of a gardening group. You are talking to three other members in the group chat room. Talk to them using sentences. Use 30–40 words per answer.',
    chats: [
      { name: 'Beatriz', text: 'Hello and welcome! Do you have a garden, or do you grow plants indoors?' },
      { name: 'Samir', text: 'What do you find most enjoyable, or most annoying, about growing things?' },
      { name: 'Nora', text: 'The council has offered us a piece of empty land. What should we do with it?' },
    ],
    models: [
      'Hello, Beatriz! All I have is a narrow balcony on the ninth floor, yet you would be surprised by how much fits on it. At the last count, there were eleven pots, two of which are still alive.',
      'It is the waiting, on both counts. Nothing you do will persuade a tomato to hurry, which drives me mad in May. By August, however, I am boasting about it to anybody who will listen.',
      'I would love to see an orchard there, Nora. Fruit trees need little attention once they are established, and children could help themselves on the way home from school. Vegetables, by contrast, would keep us busy every weekend.',
    ],
    modelNotesVi: [
      'Hài hước nhẹ bằng mệnh đề quan hệ ở cuối câu: "two of which are still alive".',
      'Câu trả lời thứ ba có đủ ba bước trong 38 từ: đề xuất, lý do, so sánh với phương án khác.',
    ],
  },

  /* ---------- Phần 2 ---------- */
  {
    id: 'w2-course',
    part: 2,
    title: 'Khóa học đổi giờ',
    situation:
      'You are taking an evening course at Riverside College. You received this email from the course manager. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Ms Helen Archer, Course Manager',
      subject: 'Changes to your evening course',
      body: [
        'Dear student,',
        'From next month, your evening class will start at 4.30 pm instead of 6.30 pm. We believe most students will find this more convenient.',
        'The last three lessons will also be taught online by a different teacher.',
        'We are always looking for ways to improve. If you have any suggestions, please let me know.',
      ],
    },
    notes: [
      { about: 'New starting time', note: 'Not convenient – explain why' },
      { about: 'Online lessons with a different teacher', note: 'Disappointed – give a reason' },
      { about: 'Suggestions', note: 'Suggest an alternative' },
    ],
    models: [
      'Dear Ms Archer,\n\nThank you for informing me about the forthcoming changes to the evening course. While I appreciate that timetables occasionally need to be revised, I am writing to express my concerns.\n\nFirst of all, a 4.30 start would make it impossible for me to attend. Like many of my classmates, I work until 5.30, which is precisely why I chose an evening class.\n\nI was equally disappointed to learn that the final lessons will be taught online by somebody else. These sessions are devoted to exam preparation, and our current teacher is the only person who is familiar with our individual weaknesses.\n\nMight I suggest keeping the existing timetable but moving the class to a smaller room, should space be the problem? Alternatively, a Saturday morning session would suit most of us.\n\nI look forward to hearing from you.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Mỗi ghi chú thành một đoạn riêng, theo đúng thứ tự trong email, nên giám khảo thấy ngay là đã trả lời đủ.',
      'Phàn nàn lịch sự: "While I appreciate that…, I am writing to express my concerns".',
      'Đề nghị trang trọng: "Might I suggest…", "should space be the problem" (đảo ngữ thay cho if).',
    ],
  },
  {
    id: 'w2-conference',
    part: 2,
    title: 'Lời mời phát biểu ở hội nghị',
    situation:
      'You received this email from a conference organiser. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Mr Peter Lindqvist, Conference Organiser',
      subject: 'Invitation to speak',
      body: [
        'Dear colleague,',
        'We would be delighted if you could give a 40-minute talk at our annual conference on international cooperation in May.',
        'We have provisionally placed you on the programme for Friday afternoon at 3 pm.',
        'Please let me know the topic of your talk, and whether you will need anything from us on the day.',
      ],
    },
    notes: [
      { about: 'The invitation', note: 'Accept – say why you are pleased' },
      { about: 'Friday afternoon', note: 'Not possible – explain and offer another time' },
      { about: 'Topic and requirements', note: 'Give topic and ask for something you need' },
    ],
    models: [
      'Dear Mr Lindqvist,\n\nThank you very much for your kind invitation. I would be honoured to speak at the conference, having followed its work with great interest for several years.\n\nUnfortunately, I will be unable to attend on Friday afternoon, as I have a long-standing commitment to chair a meeting in another city that day. I would, however, be available at any point on Thursday or on Friday morning before 11 o’clock, provided that this does not cause you too much inconvenience.\n\nI would like to talk about how small organisations can build lasting partnerships abroad despite limited budgets. As the session will include a short group activity, I would be grateful if you could arrange a room with movable chairs and a wireless microphone.\n\nPlease do not hesitate to contact me should you require any further details.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Mệnh đề phân từ hoàn thành "having followed its work…" vừa gọn vừa nâng mức ngữ pháp.',
      'Từ chối kèm phương án thay thế ngay trong cùng một đoạn.',
      'Không viết tắt (I’m, can’t) trong cả bài: giám khảo chấm văn phong ở phần này.',
    ],
  },
  {
    id: 'w2-gym',
    part: 2,
    title: 'Trung tâm thể thao tăng phí',
    situation:
      'You are a member of a sports centre. You received this email from the manager. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Mr Alan Whitcombe, Centre Manager',
      subject: 'Important news for members',
      body: [
        'Dear member,',
        'To pay for our new swimming pool, monthly fees will rise by 40% from next month.',
        'While the pool is being built, the car park will be closed for six weeks.',
        'We would welcome your opinion on what other facilities the centre should offer in future.',
      ],
    },
    notes: [
      { about: '40% increase in fees', note: 'Unfair – say why' },
      { about: 'Car park closed for six weeks', note: 'Ask what members should do instead' },
      { about: 'Future facilities', note: 'Suggest one and explain the benefit' },
    ],
    models: [
      'Dear Mr Whitcombe,\n\nI am writing in response to your recent email regarding the new swimming pool. Although I welcome investment in the centre, I have several concerns about the way in which it is being financed.\n\nAn increase of 40% strikes me as excessive, particularly for those of us who joined for the gym alone and have no intention of using the pool. A separate swimming membership would surely be a fairer solution.\n\nI would also be grateful if you could clarify what arrangements will be made while the car park is closed. Will members be offered discounted parking nearby, for instance?\n\nAs for future facilities, I would strongly recommend a supervised play area. It would enable parents of young children, many of whom currently stay away, to exercise regularly.\n\nI look forward to your reply.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      '"strikes me as excessive" thay cho "is too expensive": nêu ý kiến cứng rắn mà không gay gắt.',
      'Câu hỏi gián tiếp "I would also be grateful if you could clarify…" đúng văn phong thư trang trọng.',
      'Mệnh đề quan hệ có số lượng: "many of whom currently stay away".',
    ],
  },
  {
    id: 'w2-hotel',
    part: 2,
    title: 'Tiệc công ty ở khách sạn',
    situation:
      'You are organising a dinner for your company at the Grand Vale Hotel. You received this email from the events manager. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Ms Carla Mendes, Events Manager',
      subject: 'Your booking on 14 March',
      body: [
        'Dear customer,',
        'I am sorry to tell you that the Garden Room you booked is no longer available. We have moved your group to the Lower Hall, which is in the basement.',
        'As you requested, we have ordered a fixed menu of steak for all 60 guests.',
        'Please pay the full amount by the end of this week.',
      ],
    },
    notes: [
      { about: 'Change of room', note: 'Not acceptable – explain why' },
      { about: 'Steak for everybody', note: 'Mistake – say what you asked for' },
      { about: 'Full payment this week', note: 'Refuse – suggest different terms' },
    ],
    models: [
      'Dear Ms Mendes,\n\nThank you for your email concerning our dinner on 14 March. I must say, however, that I was surprised by its contents.\n\nI am afraid that the Lower Hall is not acceptable. Several of our guests use wheelchairs, and it was the step-free access to the Garden Room that persuaded us to choose your hotel. I would therefore ask you to offer us a room on the ground floor.\n\nThere also appears to have been a misunderstanding over the menu. I requested a choice of three main courses, including at least one vegetarian option, rather than steak for everyone.\n\nUntil these matters have been resolved, I am not in a position to pay the full amount. I would, however, be willing to transfer a 20% deposit, with the balance payable after the event.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Câu chẻ "it was the step-free access… that persuaded us" nhấn đúng lý do quan trọng nhất.',
      '"There appears to have been a misunderstanding" chỉ ra lỗi của bên kia mà không đổ lỗi trực tiếp.',
      'Từ chối trả tiền nhưng vẫn đưa điều kiện: "I would, however, be willing to…".',
    ],
  },
  {
    id: 'w2-library',
    part: 2,
    title: 'Thư viện sắp đóng cửa',
    situation:
      'You live in a small town. You received this email from the town council. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Mr Robert Hale, Town Council',
      subject: 'Your views on the town library',
      body: [
        'Dear resident,',
        'Because fewer people are borrowing books, the council is planning to close the town library in September.',
        'We are thinking of using the building as a car park for visitors.',
        'Before we make a final decision, we would like to hear from residents who have other ideas.',
      ],
    },
    notes: [
      { about: 'Closing the library', note: 'Against it – describe who still uses it' },
      { about: 'Car park', note: 'Bad idea – give a reason' },
      { about: 'Other ideas', note: 'Suggest how to keep it open, and offer help' },
    ],
    models: [
      'Dear Mr Hale,\n\nI am writing to object to the proposed closure of the town library.\n\nWhile it may be true that fewer books are being borrowed, this figure gives a misleading picture. Every afternoon the reading room is full of schoolchildren who have nowhere quiet to study at home, and many older residents rely on the staff for help with online forms.\n\nReplacing the building with a car park would, in my view, be a serious mistake. It would attract yet more traffic to streets that are already congested, while offering residents nothing in return.\n\nA more constructive approach would be to share the building with a café or a local charity, whose rent could cover part of the running costs. I would be more than happy to help recruit volunteers were the council to consider this option.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Thừa nhận lập luận của bên kia rồi bác lại: "While it may be true that…, this figure gives a misleading picture".',
      '"were the council to consider this option" là đảo ngữ điều kiện loại 2, rất hợp thư trang trọng.',
    ],
  },
  {
    id: 'w2-exchange',
    part: 2,
    title: 'Chương trình trao đổi nhân viên',
    situation:
      'You have applied for a staff exchange programme abroad. You received this email from the programme coordinator. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Dr Ingrid Solheim, Programme Coordinator',
      subject: 'Your application',
      body: [
        'Dear applicant,',
        'Congratulations! We are pleased to offer you a place on our six-month exchange programme.',
        'The programme begins on 1 April, and we expect all participants to share a flat with two colleagues.',
        'Before we confirm your place, please tell us what you hope to gain from the experience.',
      ],
    },
    notes: [
      { about: 'The offer', note: 'Accept with thanks' },
      { about: 'Start date and shared flat', note: 'One is a problem – explain and make a request' },
      { about: 'What you hope to gain', note: 'Mention two things' },
    ],
    models: [
      'Dear Dr Solheim,\n\nI was delighted to receive your email, and I am very pleased to accept your offer of a place on the exchange programme.\n\nThe starting date suits me perfectly. The accommodation, on the other hand, presents a slight difficulty, since my family will be joining me for the whole six months. I wonder whether it would be possible for us to rent a small flat independently instead, for which we would of course cover any additional cost.\n\nAs regards what I hope to gain, my main aim is to see at first hand how your organisation manages projects involving several countries, an area in which we still have much to learn. Beyond that, I am keen to build professional relationships that will outlast the programme itself.\n\nPlease let me know if you need any further information.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Yêu cầu rất lịch sự: "I wonder whether it would be possible for us to…".',
      'Hai mục tiêu được nối bằng "my main aim is… Beyond that…" thay cho "Firstly, Secondly".',
    ],
  },
  {
    id: 'w2-building',
    part: 2,
    title: 'Quy định mới ở chung cư',
    situation:
      'You live in a block of flats. You received this email from the building manager. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Mr Peter Lang, Building Manager',
      subject: 'Changes for residents',
      body: [
        'Dear resident,',
        'From 1 May, each flat will be allowed only one parking space, whatever its size.',
        'Please also note that the lift will be out of service for repairs from 3 to 14 May.',
        'Finally, we are thinking of holding regular meetings for residents. Please tell me whether you would find these useful.',
      ],
    },
    notes: [
      { about: 'One parking space', note: 'Unhappy – explain your situation' },
      { about: 'Lift out of service', note: 'Problem for somebody in your family – ask for help' },
      { about: 'Residents’ meetings', note: 'Good idea – suggest how to organise them' },
    ],
    models: [
      'Dear Mr Lang,\n\nThank you for letting us know about the forthcoming changes. There are, however, two points that I would ask you to reconsider.\n\nThe first concerns parking. My wife and I both start work before the buses are running, which means that we genuinely need two cars. Were a second space available for a reasonable monthly charge, we would gladly pay it.\n\nThe repairs to the lift worry me even more. My mother, who is eighty-one, lives with us on the seventh floor and cannot manage the stairs. Would it be possible to offer her a room on the ground floor for those eleven days?\n\nI am, on the other hand, wholeheartedly in favour of regular meetings. One evening every two months, with the agenda sent out in advance, would be ideal.\n\nI look forward to hearing from you.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Mở bài báo trước có hai điểm cần nói, nên người đọc biết thư sẽ đi đâu.',
      'Phàn nàn nhưng kèm đề nghị cụ thể: trả phí chỗ thứ hai, mượn một phòng ở tầng trệt.',
      'Chuyển từ hai ý chê sang một ý khen bằng "I am, on the other hand, wholeheartedly in favour of…".',
    ],
  },
  {
    id: 'w2-magazine',
    part: 2,
    title: 'Tạp chí muốn đăng bài của bạn',
    situation:
      'You sent an article about your town to a travel magazine. You received this email from the editor. Write an email in response, using all the notes. Write 120–150 words.',
    email: {
      from: 'Ms Joanna Reid, Editor',
      subject: 'Your article',
      body: [
        'Dear contributor,',
        'We enjoyed your article and would like to publish it in our July issue. However, we would have to cut it to half its present length.',
        'I am afraid that we are unable to pay new writers, but we will send you three free copies of the magazine.',
        'We are also planning next year’s issues. Do you have any ideas for a second article?',
      ],
    },
    notes: [
      { about: 'Cutting the article', note: 'Agree – but ask for one thing' },
      { about: 'No payment', note: 'Disappointed – suggest something else instead' },
      { about: 'Second article', note: 'Suggest a topic and say why readers would like it' },
    ],
    models: [
      'Dear Ms Reid,\n\nI was delighted to learn that you would like to publish my article in your July issue.\n\nI fully understand that space is limited, and I have no objection to the text being shortened. I would, however, appreciate the opportunity to make the cuts myself, since the closing paragraphs mean little without the story of the ferry.\n\nAs regards payment, I must admit to being slightly disappointed. If a fee is out of the question, might you consider printing a link to my website beneath the article instead?\n\nFor next year, I would like to propose a piece on night markets in small towns. Most guidebooks overlook them, and yet nowhere else will visitors find so much of a place, its food, its gossip and its music, in a single street.\n\nI look forward to your thoughts.\n\nYours sincerely,\nLinh Tran',
    ],
    modelNotesVi: [
      'Đồng ý trước, xin một điều sau: "I have no objection to… I would, however, appreciate the opportunity to…".',
      '"have no objection to the text being shortened": sau "to" là danh từ + V-ing, một cấu trúc rất C1.',
      'Nêu thất vọng thật nhẹ: "I must admit to being slightly disappointed", rồi đưa ngay phương án khác.',
    ],
  },

  /* ---------- Phần 3 ---------- */
  {
    id: 'w3-remote',
    part: 3,
    title: 'Làm việc tại nhà',
    situation:
      'You are going to write an article for a website about careers. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Working from home', points: ['more common than ten years ago', 'offices half empty on Fridays'] },
      { heading: 'Good points', points: ['no travelling', 'fewer interruptions'] },
      { heading: 'Problems', points: ['loneliness', 'hard to stop working'] },
      { heading: 'Advice', points: ['fixed hours', 'meet colleagues regularly'] },
    ],
    models: [
      'Is Your Kitchen Table Your New Office?\n\nWalk into almost any office on a Friday and you could be forgiven for thinking it was a public holiday. What was a rare privilege a decade ago has become part of ordinary working life, and few employees seem eager to turn back the clock.\n\nIt is not difficult to see why. An hour that used to be wasted in traffic can now be spent asleep, with the family or out running. Many people also find that, freed from chatty colleagues, they finish by lunchtime what once took a whole day.\n\nYet the picture is not entirely rosy. The same silence that helps us concentrate can, after several weeks, start to feel like isolation. Worse still, when the office is only three steps from the sofa, the working day has a habit of never quite ending.\n\nSo how can you enjoy the freedom without paying the price? Those who thrive tend to follow two simple rules. They switch off the laptop at the same time every evening, however tempting “one last email” may be, and they make a point of seeing colleagues in person at least once a week. After all, nobody has ever shared a good joke with a spreadsheet.',
    ],
    modelNotesVi: [
      'Có tiêu đề và câu mở gây tò mò. Bản nháp C1 hay thiếu đúng hai thứ này.',
      'Ý trong ghi chú được viết lại hoàn toàn: "hard to stop working" thành "the working day has a habit of never quite ending".',
      'Mỗi nhóm ghi chú một đoạn, nối bằng câu chuyển ý ("Yet the picture is not entirely rosy").',
    ],
  },
  {
    id: 'w3-cars',
    part: 3,
    title: 'Trung tâm thành phố không ô tô',
    situation:
      'You are going to write an article for a website about modern cities. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'City centres without cars', points: ['several European cities have tried it', 'shop owners worried at first'] },
      { heading: 'Benefits', points: ['cleaner air', 'more people in cafés and shops'] },
      { heading: 'Difficulties', points: ['deliveries', 'elderly and disabled people'] },
      { heading: 'How to do it', points: ['start with one day a week', 'improve buses first'] },
    ],
    models: [
      'What Happens When the Cars Disappear?\n\nImagine stepping out of a shop in the middle of a capital city and hearing nothing but footsteps and conversation. In a growing number of European towns, this is no longer a fantasy. Private cars have been banned from the centre, often in the face of furious opposition from shopkeepers who were convinced that their customers would vanish with them.\n\nIn most cases, precisely the opposite has happened. People who are not hunting for a parking space tend to stroll, stop and spend, and café tables now stand where lorries used to queue. The air, needless to say, is noticeably fresher too.\n\nThat is not to say that the change is painless. Shops still have to be supplied, and a ten-minute walk that is pleasant for a student may be impossible for somebody of eighty. Unless such needs are planned for from the outset, a car-free centre can quickly become an unfair one.\n\nThe cities that have succeeded share a common approach. Rather than closing every street overnight, they began with a single Sunday each month, and only once buses had become frequent and reliable did they go any further. Perhaps the real lesson is that people will happily leave their cars at home, provided that somebody gives them a good reason.',
    ],
    modelNotesVi: [
      'Mở bài bằng cảnh tượng người đọc hình dung được ("Imagine stepping out of…").',
      'Đảo ngữ sau "only once…": "only once buses had become frequent… did they go any further".',
      'Phần khó khăn mở bằng "That is not to say that the change is painless" thay cho "However, there are disadvantages".',
    ],
  },
  {
    id: 'w3-learning',
    part: 3,
    title: 'Học điều mới khi đã lớn tuổi',
    situation:
      'You are going to write an article for a website about education. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Adults who return to learning', points: ['numbers rising', 'languages, music and computers most popular'] },
      { heading: 'Why they do it', points: ['new job', 'keep the brain active'] },
      { heading: 'Difficulties', points: ['little free time', 'afraid of making mistakes'] },
      { heading: 'Advice', points: ['short, regular practice', 'learn with a friend'] },
    ],
    models: [
      'It Is Never Too Late to Be a Beginner\n\nWhen was the last time you were truly hopeless at something? For more and more adults, the answer is “last Tuesday evening”. Classes in languages, music and computing are filling up with people whose schooldays are a distant memory, and most of them seem to be having a wonderful time.\n\nTheir motives vary enormously. Some need new skills because the career they trained for has changed beyond recognition. Others have read that a challenged brain ages more slowly, and would sooner struggle with a guitar than with another crossword.\n\nNone of this comes easily, of course. Between work and family, an uninterrupted hour can feel like a luxury. The greater obstacle, though, is often pride. Children fall over and laugh, whereas adults, who are used to being competent, would rather stay silent than say something wrong.\n\nWhat, then, separates those who persevere from those who give up by February? Teachers tend to give the same answer: little and often. Fifteen minutes a day achieves far more than a heroic three-hour session on Sunday. It also helps to sign up with a friend, for it is much harder to skip a lesson when somebody is saving you a seat.',
    ],
    modelNotesVi: [
      'Câu hỏi mở bài kèm câu trả lời bất ngờ tạo giọng văn riêng, điều phân biệt C1 với B2 ở phần này.',
      '"would sooner… than", "would rather… than" thay cho "prefer" lặp lại.',
      'Kết bài bằng hình ảnh cụ thể ("somebody is saving you a seat"), không tóm tắt lại từng ý.',
    ],
  },
  {
    id: 'w3-fashion',
    part: 3,
    title: 'Thời trang giá rẻ',
    situation:
      'You are going to write an article for a website about modern life. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Cheap clothes', points: ['people buy more than their parents did', 'many items worn only a few times'] },
      { heading: 'Why people like them', points: ['low prices', 'new styles every week'] },
      { heading: 'Hidden costs', points: ['waste and pollution', 'low pay for workers'] },
      { heading: 'What to do', points: ['buy less but better', 'repair or swap clothes'] },
    ],
    models: [
      'The True Price of a Five-Pound T-Shirt\n\nOpen your wardrobe and be honest: how many of the things inside have you worn more than twice? If the answer makes you uncomfortable, you are in good company. We buy far more clothes than our parents ever did, and we part with them just as quickly.\n\nThe attraction is obvious. When a shirt costs less than lunch and the window display changes every week, shopping becomes a form of entertainment rather than a necessity. For anyone on a tight budget, moreover, it would be unfair to dismiss low prices as a mere temptation.\n\nNevertheless, somebody always pays. Producing cotton consumes enormous quantities of water, and mountains of unwanted clothing end up being buried or burned. Behind many bargains, too, stand workers whose wages would shock the very customers who benefit from them.\n\nFortunately, looking good does not have to come at such a cost. One well-made jacket will outlive five cheap ones, which means it often proves cheaper in the long run. Swapping parties, where friends exchange what they no longer wear, are also becoming fashionable in their own right. And before you throw anything away, consider learning to sew on a button. It takes three minutes, and it might just change the way you shop.',
    ],
    modelNotesVi: [
      'Nói thẳng với người đọc ("Open your wardrobe and be honest") là cách rẻ nhất để bài thành "interesting".',
      'Có nhượng bộ công bằng: "it would be unfair to dismiss low prices as a mere temptation".',
      'Từ vựng thay thế: "bargains", "outlive", "in the long run", "on a tight budget".',
    ],
  },
  {
    id: 'w3-museums',
    part: 3,
    title: 'Những bảo tàng nhỏ',
    situation:
      'You are going to write an article for a website about travel and culture. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Small museums', points: ['often forgotten by tourists', 'sometimes only one or two rooms'] },
      { heading: 'Why visit', points: ['no crowds', 'talk to people who love the subject'] },
      { heading: 'Problems', points: ['short opening hours', 'not enough money'] },
      { heading: 'How to help', points: ['leave a donation', 'tell others about them'] },
    ],
    models: [
      'Small Rooms, Big Stories\n\nEvery summer, thousands of visitors queue for two hours in order to glimpse a famous painting over the heads of other visitors. Meanwhile, only a few streets away, a museum of clocks, buttons or fishing boats stands practically empty. If you have never set foot in one of these places, you are missing something special.\n\nTheir greatest strength is precisely that nobody goes there. You can stand in front of an object for as long as you like, and the person at the desk may well turn out to have built half the collection. Ask one question and you will probably be given a private tour, delivered with the kind of enthusiasm that no audio guide can match.\n\nSadly, enthusiasm does not pay for heating. Many small museums survive on tiny budgets, open for just a few hours a week, and would close altogether were it not for their volunteers.\n\nKeeping them alive requires surprisingly little of us. Drop a few coins into the box by the door, buy a postcard you do not need, and above all, spread the word. A single photograph shared online can bring in more visitors than a year of leaflets. The great galleries will manage perfectly well without you. The button museum might not.',
    ],
    modelNotesVi: [
      'Tạo tương phản ngay câu đầu (đám đông và căn phòng trống) để dẫn vào chủ đề.',
      '"would close altogether were it not for their volunteers": đảo ngữ thay cho "if it were not for".',
      'Hai câu kết rất ngắn, đối nhau, tạo nhịp.',
    ],
  },
  {
    id: 'w3-screens',
    part: 3,
    title: 'Bớt nhìn màn hình',
    situation:
      'You are going to write an article for a website about health. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Phones in our lives', points: ['first thing we see in the morning', 'checked many times an hour'] },
      { heading: 'Why we cannot stop', points: ['fear of missing news', 'apps designed to hold attention'] },
      { heading: 'Effects', points: ['poor sleep', 'less real conversation'] },
      { heading: 'Advice', points: ['phone outside the bedroom', 'one free evening a week'] },
    ],
    models: [
      'Who Is in Charge, You or Your Phone?\n\nBefore you have even got out of bed this morning, you have probably read three headlines, two messages and a stranger’s opinion about breakfast. There is nothing unusual in that. For most of us the phone is the first thing we touch and the last thing we put down, and in between we reach for it dozens of times without so much as noticing.\n\nIt would be a mistake to blame weak willpower alone. We dread being the only person who has not heard the news, and some of the cleverest designers in the world are paid to make sure that there is always something else to see.\n\nThe consequences, however, are difficult to ignore. A bright screen at midnight tells the brain that it is noon, which goes a long way towards explaining why so many of us sleep badly. Nor is it only sleep that suffers. A dinner at which everybody is half listening is hardly a conversation.\n\nThrowing the thing into a river is not the answer. Buy an old-fashioned alarm clock instead, and let your phone spend the night in the kitchen. Once that feels normal, try giving it an evening off every week. You may discover that the world carries on remarkably well without you.',
    ],
    modelNotesVi: [
      'Hài hước nhẹ giúp bài "interesting" mà vẫn đủ thông tin.',
      'Đảo ngữ "Nor is it only sleep that suffers" vừa nối ý vừa thể hiện ngữ pháp C1.',
      '"goes a long way towards explaining why" thay cho "is the reason why".',
    ],
  },
  {
    id: 'w3-volunteering',
    part: 3,
    title: 'Đi làm tình nguyện',
    situation:
      'You are going to write an article for a website about community life. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Volunteering today', points: ['many people want to help', 'few actually start'] },
      { heading: 'What stops them', points: ['no free time', 'not sure they have the right skills'] },
      { heading: 'What volunteers gain', points: ['new friends', 'experience for a future job'] },
      { heading: 'How to begin', points: ['start with one hour a month', 'choose something you enjoy'] },
    ],
    models: [
      'One Hour Is Enough\n\nAsk a roomful of people whether they would like to do some good in their neighbourhood, and nearly every hand goes up. Ask how many of them did so last month, and the room suddenly becomes interested in its shoes.\n\nThe usual explanation is that life is too busy, and for some of us that is perfectly true. More often, though, it is a lack of confidence that holds us back. We picture doctors and engineers, and wonder what use anybody could possibly have for us. The answer is plenty. Someone has to drive the van, answer the telephone and make the tea.\n\nWhat surprises most newcomers is how much they receive in return. You will meet people you would never have come across at work, and you may well discover a talent for organising that looks extremely good on an application form.\n\nSo how do you begin? Modestly. Promise sixty minutes a month, not every Saturday until you retire. And forget about duty: if you hate gardening, do not volunteer to dig. Find the task that you would happily do for nothing, because that, after all, is exactly what you will be doing. The hands are already up. All that remains is to use them.',
    ],
    modelNotesVi: [
      'Ghi chú "many people want to help, few actually start" thành một cảnh trong phòng họp, không chép lại chữ nào.',
      'Câu trả lời một từ "Modestly." đổi nhịp bài, hợp với bài báo cho website.',
      'Câu kết quay lại hình ảnh những cánh tay giơ lên ở đoạn đầu: bài khép kín.',
    ],
  },
  {
    id: 'w3-trees',
    part: 3,
    title: 'Cây xanh trong thành phố',
    situation:
      'You are going to write an article for a website about city life. The article should be informative and interesting. Use the notes to help you. Write 180–220 words.',
    outline: [
      { heading: 'Trees in cities', points: ['often cut down for new buildings', 'nobody notices until they are gone'] },
      { heading: 'Why they matter', points: ['cooler streets in summer', 'people feel calmer'] },
      { heading: 'Difficulties', points: ['roots damage pavements', 'young trees often die'] },
      { heading: 'What residents can do', points: ['water the tree outside their door', 'ask the council to plant more'] },
    ],
    models: [
      'The Quietest Neighbour on Your Street\n\nThere is somebody outside your house who works all day, never complains and has probably been there longer than you. Most of us become aware of a tree only on the morning when a machine arrives to make room for another block of flats.\n\nIts departure is felt soon enough. On a hot afternoon, a shaded road can be several degrees cooler than a bare one, a difference that no resident with a pram or a walking stick will underestimate. Leaves are good for our nerves as well: a few minutes among them is often enough to slow a racing mind.\n\nIt would be dishonest to pretend that such neighbours cause no trouble. Their roots lift paving stones, and lifting paving stones costs money. Moreover, planting is the easy part. Many a young tree has been photographed with the mayor in spring, only to die of thirst by September.\n\nThis is where you come in. A bucket of water twice a week in summer is all it takes to see a newcomer through its difficult early years. And if your street has none at all, write to the council. Ask for shade, not for decoration. You will be amazed how seriously they take it.',
    ],
    modelNotesVi: [
      'Mở bài như một câu đố: tả cái cây như một người hàng xóm rồi mới nói tên.',
      '"Many a young tree has been photographed…, only to die…": hai cấu trúc C1 trong một câu.',
      'Lời khuyên cụ thể tới mức làm được ngay: một xô nước, hai lần một tuần.',
    ],
  },
];

/** Số bài viết trọn bộ (ghép đề thứ n của ba phần). */
export const WRITING_FULL_SETS = 6;

export function getWritingFullSet(no: number): WritingPrompt[] {
  return ([1, 2, 3] as const)
    .map((part) => WRITING_PROMPTS.filter((p) => p.part === part)[no - 1])
    .filter((p): p is WritingPrompt => Boolean(p));
}
