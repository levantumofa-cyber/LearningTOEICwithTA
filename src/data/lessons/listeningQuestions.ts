import type { Question, QuestionGroup } from '../../types/toeic';
import { arrangeAnswerKey, merge, part1, part2, talk, type TrendTest } from '../trend2026/builders';

/**
 * Câu luyện cuối các bài học phần Nghe (Bài 1–4). Nội dung tự soạn, không sao chép đề nào.
 * Bài 1 dùng lại ảnh của Đề #5–#8 nhưng với bốn câu mô tả mới.
 */
const B1: TrendTest = { testId: 'lesson-pack', prefix: 'bh1' };
const B2: TrendTest = { testId: 'lesson-pack', prefix: 'bh2' };
const B3: TrendTest = { testId: 'lesson-pack', prefix: 'bh3' };
const B4: TrendTest = { testId: 'lesson-pack', prefix: 'bh4' };

// ---------------- Bài 1: Part 1, "is being" và "has been" ----------------
export const LESSON1_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part1(B1, {
      n: 1,
      scene: 'scene-factory-line',
      accent: 'US',
      opts: [
        'Boxes are being loaded onto a truck.',
        'Some boxes have been placed on a conveyor belt.',
        'A conveyor belt is being repaired.',
        'The workers are taking off their safety glasses.',
      ],
      ok: 1,
      vi: 'Các thùng hàng đang nằm trên băng chuyền. "have been placed" tả kết quả đã có nên đúng.',
      trap: 'Grammar & Tense',
      note: 'Có người và có băng chuyền, nhưng không ai sửa băng chuyền và không có xe tải. Hai người đang đeo kính bảo hộ, không phải đang tháo kính.',
      vocab: [
        ['conveyor belt', 'băng chuyền'],
        ['take off', 'cởi ra, tháo ra'],
      ],
    }),
    part1(B1, {
      n: 2,
      scene: 'scene-expo-booth',
      accent: 'UK',
      voice: 'W',
      opts: [
        'Some booklets are being printed.',
        'A banner is being hung on a wall.',
        'Booklets have been arranged in rows on a counter.',
        'Some chairs have been placed around a table.',
      ],
      ok: 2,
      vi: 'Các tập giấy được xếp thành hàng trên quầy. Đây là trạng thái đã xong, hợp với "have been arranged".',
      trap: 'Grammar & Tense',
      note: 'Không ai đang in hay treo băng-rôn, nên hai câu có "is/are being" đều sai. Trong ảnh không có ghế.',
      vocab: [
        ['booklet', 'tập sách mỏng'],
        ['in rows', 'thành hàng'],
      ],
    }),
    part1(B1, {
      n: 3,
      scene: 'scene-cargo-port',
      accent: 'AU',
      opts: [
        'Some containers are being unloaded from a ship.',
        'A crane is being assembled near the water.',
        'Some workers are standing on a dock.',
        'A ship has been tied up at a dock.',
      ],
      ok: 3,
      vi: 'Con tàu đang neo ở bến bằng dây buộc. Ảnh không có người, nên câu tả trạng thái "has been tied up" là đúng.',
      trap: 'Grammar & Tense',
      note: 'Ảnh cảng dễ làm ta nghĩ tới việc bốc dỡ hàng, nhưng không thấy ai làm và cần cẩu không nâng gì. Không thấy người thì loại luôn câu có "workers".',
      vocab: [
        ['tie up', 'buộc, neo lại'],
        ['unload', 'dỡ hàng xuống'],
      ],
    }),
    part1(B1, {
      n: 4,
      scene: 'scene-solar-roof',
      accent: 'US',
      opts: [
        'The workers are putting on hard hats.',
        'The workers are wearing safety vests.',
        'Solar panels are being installed on a roof.',
        'Some panels have been stacked against a wall.',
      ],
      ok: 1,
      vi: 'Hai người đang mặc áo phản quang. "are wearing" tả trạng thái mặc trên người nên đúng.',
      trap: 'Grammar & Tense',
      note: '"putting on" là hành động đang đội mũ vào, còn trong ảnh mũ đã ở trên đầu. Hai người chỉ đứng nhìn nên các tấm pin không phải đang được lắp.',
      vocab: [
        ['safety vest', 'áo phản quang, áo bảo hộ'],
        ['put on', 'mặc vào, đội vào'],
      ],
    }),
    part1(B1, {
      n: 5,
      scene: 'scene-hotel-checkin',
      accent: 'UK',
      voice: 'W',
      opts: [
        'A suitcase is being pulled across a lobby.',
        'A suitcase has been left beside a plant.',
        'A plant is being watered near a desk.',
        'Some guests have been seated in armchairs.',
      ],
      ok: 0,
      vi: 'Người đàn ông đang vừa đi vừa kéo vali, tức là có người làm đúng việc đó. Câu "is being pulled" vì thế đúng.',
      trap: 'Grammar & Tense',
      note: 'Đừng loại mọi câu có "being". Phải nhìn xem có ai đang làm việc đó không. Chậu cây có thật nhưng không ai tưới, ghế thì trống.',
      vocab: [
        ['lobby', 'sảnh'],
        ['water a plant', 'tưới cây'],
      ],
    }),
    part1(B1, {
      n: 6,
      scene: 'scene-courtroom-meeting',
      accent: 'AU',
      opts: [
        'Some chairs are being moved to a corner.',
        'Water is being poured into a glass.',
        'A laptop has been placed on a table.',
        'Some window blinds have been closed.',
      ],
      ok: 2,
      vi: 'Chiếc máy tính xách tay đang mở trên bàn họp. "has been placed" tả đúng trạng thái đó.',
      trap: 'Grammar & Tense',
      note: 'Trên bàn có cốc nước nhưng không ai đang rót. Đây là bẫy quen thuộc: danh từ có trong ảnh, còn hành động thì không.',
      vocab: [
        ['pour', 'rót'],
        ['window blinds', 'rèm sáo cửa sổ'],
      ],
    }),
  ],
  'bai-1'
);

// ---------------- Bài 2: Part 2, câu trả lời gián tiếp ----------------
export const LESSON2_QUESTIONS: Question[] = arrangeAnswerKey(
  [
    part2(B2, {
      n: 1,
      v: ['W', 'UK', 'M', 'US'],
      q: 'When will the new price list be ready?',
      opts: ['They raised the price twice.', 'Ms. Ortega is still checking it.', 'Yes, it is a long list.'],
      ok: 1,
      vi: 'Câu đáp cho biết bảng giá còn đang được kiểm tra, tức là chưa biết ngày nào xong.',
      trap: 'Indirect Answer',
      note: 'Hai câu kia lặp lại "price" và "list". Câu hỏi bắt đầu bằng "When" thì không trả lời bằng "Yes".',
      vocab: [['price list', 'bảng giá']],
    }),
    part2(B2, {
      n: 2,
      v: ['M', 'US', 'W', 'AU'],
      q: 'Who’s going to lead the training session on Monday?',
      opts: ['Didn’t you get the e-mail about it?', 'The train leaves at nine.', 'In the main conference room.'],
      ok: 0,
      vi: 'Người đáp hỏi lại, ý là tên người dạy đã có trong e-mail.',
      trap: 'Indirect Answer',
      note: '"train" nghe giống "training". Câu còn lại trả lời cho "Where", không phải "Who".',
      vocab: [['lead a session', 'phụ trách một buổi học hoặc họp']],
    }),
    part2(B2, {
      n: 3,
      v: ['M', 'AU', 'W', 'UK'],
      q: 'Why don’t we hire another driver for the holiday season?',
      opts: ['Because he drove to work.', 'The season starts in November.', 'We’ve already spent this year’s budget.'],
      ok: 2,
      vi: '"Why don’t we...?" là lời đề nghị. Nói đã tiêu hết ngân sách là cách từ chối lịch sự.',
      trap: 'Indirect Answer',
      note: 'Nghe "Why" rồi chọn ngay câu có "Because" là mắc bẫy, vì đây không phải câu hỏi lý do.',
      vocab: [['budget', 'ngân sách']],
    }),
    part2(B2, {
      n: 4,
      v: ['W', 'US', 'M', 'UK'],
      q: 'Is the copier on this floor working again?',
      opts: ['Two hundred copies, please.', 'I just printed my report on it.', 'She works on another floor.'],
      ok: 1,
      vi: 'Vừa in xong báo cáo bằng máy đó nghĩa là máy đã chạy lại. Người nghe tự suy ra câu "Yes".',
      trap: 'Indirect Answer',
      note: 'Hai câu kia chỉ lặp "copies", "works" và "floor" chứ không nói gì về tình trạng máy.',
      vocab: [['copier', 'máy photocopy']],
    }),
    part2(B2, {
      n: 5,
      v: ['W', 'AU', 'M', 'US'],
      q: 'Would you like to meet on Tuesday or Wednesday?',
      opts: ['I’m out of town until Thursday.', 'Yes, it was nice to meet her.', 'The meeting went very well.'],
      ok: 0,
      vi: 'Đi vắng tới thứ Năm nghĩa là cả hai ngày được hỏi đều không được.',
      trap: 'Indirect Answer',
      note: 'Câu hỏi chọn một trong hai không trả lời bằng "Yes". Câu còn lại lặp họ từ "meet" và nói về việc đã qua.',
      vocab: [['out of town', 'đi vắng, đi xa']],
    }),
    part2(B2, {
      n: 6,
      v: ['M', 'UK', 'W', 'US'],
      q: 'I can’t find the key to the supply closet.',
      opts: ['The shelves are fully supplied.', 'They close at six o’clock.', 'Have you checked with the front desk?'],
      ok: 2,
      vi: 'Đây là câu kể một rắc rối, không phải câu hỏi. Lời gợi ý hỏi quầy lễ tân là câu đáp hợp lý.',
      trap: 'Indirect Answer',
      note: '"supplied" lặp "supply", còn "close" nghe giống "closet".',
      vocab: [
        ['supply closet', 'tủ hoặc phòng để vật tư'],
        ['front desk', 'quầy lễ tân'],
      ],
    }),
  ],
  'bai-2'
);

// ---------------- Bài 3: Part 3–4, câu hỏi có bảng biểu ----------------
const LESSON3 = merge(
  talk(B3, 3, {
    first: 1,
    title: 'Bài 3, hội thoại: Đặt phòng họp',
    contextVi: 'Hai đồng nghiệp chọn phòng họp theo số người và thiết bị cần dùng.',
    intro: 'conversation and list of rooms',
    accents: { N: 'US', W: 'US', M: 'UK' },
    graphic: {
      kind: 'table',
      title: 'Harbor Building — Meeting Rooms',
      headers: ['Room', 'Seats', 'Equipment'],
      rows: [
        ['Room 110', '8', 'Screen'],
        ['Room 204', '15', 'Screen'],
        ['Room 305', '15', 'Screen, video camera'],
        ['Room 412', '30', 'Screen, video camera'],
      ],
    },
    lines: [
      ['W', 'I’m booking a room for Monday’s product review. How many people are coming?'],
      ['M', 'Twelve from our team, and the designers in Toronto will join us by video.'],
      ['W', 'So we need a camera as well as a screen. The largest room has one, but it’s reserved all day.'],
      ['M', 'Then there’s only one room that fits. Could you book it from ten to noon?'],
      ['W', 'Sure. I’ll send the Toronto team the video link this afternoon.'],
    ],
    qs: [
      {
        q: 'What is the purpose of Monday’s meeting?',
        opts: ['To interview designers', 'To review a product', 'To plan a trip to Toronto', 'To train new employees'],
        ok: 1,
        vi: '"Monday’s product review" ở câu đầu.',
        trap: 'Distractor Detail',
        note: 'Nhóm thiết kế ở Toronto chỉ tham dự qua video, không ai đi Toronto và không ai được phỏng vấn.',
      },
      {
        q: 'Look at the graphic. Which room will the woman most likely book?',
        opts: ['Room 110', 'Room 204', 'Room 305', 'Room 412'],
        ok: 2,
        vi: 'Cần từ 12 chỗ và có máy quay. Phòng 30 chỗ đã có người đặt, nên chỉ còn phòng 15 chỗ có máy quay là Room 305.',
        trap: 'Cross-Reference',
        note: 'Lời thoại không nhắc số phòng nào. Hai điều kiện nằm ở cột số ghế và cột thiết bị.',
        vocab: [['reserve', 'đặt trước']],
      },
      {
        q: 'What will the woman do this afternoon?',
        opts: ['Send a link', 'Test a camera', 'Contact a hotel', 'Print some designs'],
        ok: 0,
        vi: '"I’ll send the Toronto team the video link this afternoon."',
        trap: 'Distractor Detail',
        note: 'Máy quay chỉ là điều kiện chọn phòng, không ai nói sẽ thử máy.',
      },
    ],
  }),
  talk(B3, 4, {
    first: 4,
    title: 'Bài 3, bài nói: Chương trình thay đổi ở bảo tàng',
    contextVi: 'Nhân viên bảo tàng thông báo một thay đổi trong chương trình thứ Bảy.',
    intro: 'announcement and program',
    accents: { N: 'UK', W: 'AU' },
    graphic: {
      kind: 'schedule',
      title: 'Riverside Museum — Saturday Program',
      headers: ['Time', 'Event', 'Place'],
      rows: [
        ['10:00 A.M.', 'Guided tour', 'Main entrance'],
        ['11:30 A.M.', 'Pottery workshop', 'Studio B'],
        ['1:30 P.M.', 'Film screening', 'Auditorium'],
        ['3:00 P.M.', 'Talk by the artist', 'Gallery 4'],
      ],
    },
    lines: [
      ['W', 'Good morning, and welcome to the Riverside Museum. Before you go in, I have one change to today’s program.'],
      ['W', 'Because of a problem with the sound system, the auditorium is closed today, so the event there has been canceled. Everything else will go ahead as planned.'],
      ['W', 'If you have already bought a ticket for the canceled event, you can exchange it at the information desk for a free audio guide.'],
      ['W', 'And don’t forget that the museum shop is offering twenty percent off all books until noon.'],
    ],
    qs: [
      {
        q: 'Look at the graphic. When was the canceled event scheduled to begin?',
        opts: ['10:00 A.M.', '11:30 A.M.', '1:30 P.M.', '3:00 P.M.'],
        ok: 2,
        vi: 'Bài nói chỉ nhắc "auditorium". Dò cột địa điểm thấy Auditorium ứng với 1:30 P.M.',
        trap: 'Cross-Reference',
        note: 'Bốn đáp án là giờ, nên người nói sẽ không đọc giờ mà nhắc tới cột khác.',
        vocab: [['auditorium', 'khán phòng']],
      },
      {
        q: 'Why has the program been changed?',
        opts: ['An artist is ill.', 'A tour guide is late.', 'A gallery is being painted.', 'Some equipment is not working.'],
        ok: 3,
        vi: '"a problem with the sound system" được viết lại thành thiết bị không hoạt động.',
        trap: 'Paraphrase',
        note: 'Buổi nói chuyện của nghệ sĩ vẫn diễn ra như kế hoạch.',
        vocab: [['go ahead as planned', 'diễn ra theo kế hoạch']],
      },
      {
        q: 'What can some ticket holders receive?',
        opts: ['A free audio guide', 'A full refund', 'A signed book', 'A ticket for tomorrow'],
        ok: 0,
        vi: 'Ai đã mua vé sự kiện bị hủy thì đổi được "a free audio guide".',
        trap: 'Distractor Detail',
        note: 'Sách được giảm giá 20% cho mọi khách, không phải quà cho người giữ vé.',
        vocab: [['exchange', 'đổi']],
      },
    ],
  })
);
export const LESSON3_QUESTIONS: Question[] = arrangeAnswerKey(LESSON3.questions, 'bai-3');
export const LESSON3_GROUPS: QuestionGroup[] = LESSON3.groups;

// ---------------- Bài 4: Part 3, câu hỏi ý định ----------------
const LESSON4 = merge(
  talk(B4, 3, {
    first: 1,
    title: 'Bài 4, hội thoại 1: Tờ giới thiệu in sai số điện thoại',
    contextVi: 'Hai đồng nghiệp bàn cách xử lý tờ giới thiệu bị in sai trước ngày mở cửa đón khách.',
    intro: 'conversation',
    accents: { N: 'US', W: 'UK', M: 'US' },
    lines: [
      ['W', 'Hi, Daniel. The brochures for our open house just arrived, and the phone number on the back is wrong.'],
      ['M', 'Oh no. Can the print shop redo them?'],
      ['W', 'They can, but the new ones won’t be finished until Friday.'],
      ['M', 'The open house is on Thursday.'],
      ['W', 'I know. I was thinking we could print small stickers with the correct number and put them over the mistake. We have a label printer here.'],
      ['M', 'That should work. There are only two hundred brochures. I’ll ask the interns to help us tomorrow morning.'],
    ],
    qs: [
      {
        q: 'What problem does the woman mention?',
        opts: ['Some contact information is incorrect.', 'A delivery has not arrived.', 'A printer is out of order.', 'Some staff members are absent.'],
        ok: 0,
        vi: '"the phone number on the back is wrong" được viết lại thành thông tin liên hệ bị sai.',
        trap: 'Paraphrase',
        note: 'Hàng đã tới ("just arrived"). Máy in nhãn được nhắc sau đó và vẫn dùng được.',
        vocab: [['contact information', 'thông tin liên hệ']],
      },
      {
        q: 'What does the man imply when he says, “The open house is on Thursday”?',
        opts: ['He forgot to send invitations.', 'A schedule should be changed.', 'A suggested solution will be too late.', 'He will not be able to attend.'],
        ok: 2,
        vi: 'Ngay trước đó người phụ nữ nói bản in lại tới thứ Sáu mới xong. Nhắc rằng sự kiện là thứ Năm nghĩa là cách đó không kịp.',
        trap: 'Inference',
        note: 'Anh ấy không đòi đổi lịch. Câu này chỉ có nghĩa khi ghép với "until Friday" ở câu trước.',
        vocab: [['open house', 'ngày mở cửa đón khách tham quan']],
      },
      {
        q: 'What does the man say he will do?',
        opts: ['Call the print shop again', 'Ask some interns for help', 'Order a new label printer', 'Invite fewer guests'],
        ok: 1,
        vi: '"I’ll ask the interns to help us tomorrow morning."',
        trap: 'Distractor Detail',
        note: 'Cửa hàng in và máy in nhãn đều được nhắc, nhưng không gắn với việc anh ấy sẽ làm.',
        vocab: [['intern', 'thực tập sinh']],
      },
    ],
  }),
  talk(B4, 3, {
    first: 4,
    title: 'Bài 4, hội thoại 2: Nhờ xem giúp bài thuyết trình',
    contextVi: 'Một nhân viên nhờ đồng nghiệp xem qua bài trình bày cho khách hàng.',
    intro: 'conversation',
    accents: { N: 'UK', M: 'AU', W: 'US' },
    lines: [
      ['M', 'Priya, I have to give the sales presentation to the Harmon Group tomorrow. I was hoping someone could look over my slides.'],
      ['W', 'My next call isn’t until three.'],
      ['M', 'Great, thank you. There are about thirty slides.'],
      ['W', 'Thirty? That sounds like a lot for a twenty-minute talk. The Harmon people always have questions, so you should leave time for those.'],
      ['M', 'Good point. I could take out the section on our company history.'],
      ['W', 'Yes, they already know us. Send me the file, and I’ll mark anything else you could cut.'],
    ],
    qs: [
      {
        q: 'What is the man preparing for?',
        opts: ['A job interview', 'A staff training session', 'A client presentation', 'A factory tour'],
        ok: 2,
        vi: '"the sales presentation to the Harmon Group" là buổi thuyết trình cho khách hàng.',
        trap: 'Paraphrase',
        note: 'Tên công ty khách nằm ngay câu đầu, nên phải nghe từ câu đầu.',
      },
      {
        q: 'Why does the woman say, “My next call isn’t until three”?',
        opts: ['To offer some help', 'To correct a schedule', 'To explain a delay', 'To decline a request'],
        ok: 0,
        vi: 'Người đàn ông đang cần ai đó xem giúp. Nói tới ba giờ mới có cuộc gọi tức là cô ấy đang rảnh và nhận lời.',
        trap: 'Inference',
        note: 'Câu đáp "Great, thank you" ngay sau đó xác nhận cô ấy đồng ý chứ không từ chối.',
        vocab: [['look over', 'xem qua, đọc soát']],
      },
      {
        q: 'What does the woman recommend?',
        opts: ['Postponing a meeting', 'Shortening a presentation', 'Adding more pictures', 'Bringing printed copies'],
        ok: 1,
        vi: 'Cô ấy thấy 30 trang là nhiều và sẽ đánh dấu phần nào có thể cắt, tức là nên làm ngắn lại.',
        trap: 'Paraphrase',
        note: '"cut" và "take out" được viết lại thành "shortening".',
        vocab: [['take out', 'bỏ bớt ra']],
      },
    ],
  })
);
export const LESSON4_QUESTIONS: Question[] = arrangeAnswerKey(LESSON4.questions, 'bai-4');
export const LESSON4_GROUPS: QuestionGroup[] = LESSON4.groups;
