import type { VocabCard } from '../../types/toeic';

/** Từ vựng C1 để nói và viết. Phát âm ghi theo giọng Anh. Chỉ thêm thẻ ở cuối mỗi nhóm (id theo thứ tự). */
export const C1_CATEGORIES = [
  'C1: Nêu ý kiến',
  'C1: Nguyên nhân, kết quả',
  'C1: Công việc, tổ chức',
  'C1: Con người, cảm xúc',
  'C1: Xã hội, môi trường',
] as const satisfies readonly VocabCard['category'][];

type Row = [term: string, ipa: string, pos: string, meaningVi: string, exampleEn: string, exampleVi: string, tip: string];

const deck = (key: string, category: VocabCard['category'], rows: Row[]): VocabCard[] =>
  rows.map(([term, ipa, pos, meaningVi, exampleEn, exampleVi, tip], i) => ({
    id: `c1-${key}-${i + 1}`,
    category,
    term,
    ipa,
    pos,
    meaningVi,
    exampleEn,
    exampleVi,
    toeicTipVi: tip,
  }));

export const C1_VOCAB_CARDS: VocabCard[] = [
  ...deck('op', 'C1: Nêu ý kiến', [
    ['strike sb as', '/straɪk əz/', 'v. phr.', 'khiến ai thấy là', 'The proposal strikes me as unfair.', 'Đề xuất này khiến tôi thấy không công bằng.', 'Thay cho "I think it is…". Theo sau là tính từ hoặc danh từ.'],
    ['on balance', '/ɒn ˈbæləns/', 'adv. phr.', 'cân nhắc mọi mặt thì', 'On balance, I am in favour of the change.', 'Cân nhắc mọi mặt, tôi ủng hộ thay đổi này.', 'Mở câu kết luận trong bài nói hai phía.'],
    ['drawback', '/ˈdrɔːbæk/', 'n.', 'mặt hạn chế', 'The main drawback of the plan is its cost.', 'Hạn chế chính của kế hoạch là chi phí.', 'Thay cho "disadvantage". Đi với "of" hoặc "to".'],
    ['outweigh', '/ˌaʊtˈweɪ/', 'v.', 'lớn hơn, quan trọng hơn', 'The benefits far outweigh the risks.', 'Lợi ích lớn hơn rủi ro rất nhiều.', 'Cụm hay dùng: "far outweigh". Không dùng "more outweigh".'],
    ['compelling', '/kəmˈpelɪŋ/', 'adj.', 'rất thuyết phục', 'There is a compelling argument for closing the road.', 'Có một lập luận rất thuyết phục cho việc đóng con đường.', 'Đi với "argument", "reason", "evidence", "case".'],
    ['be inclined to', '/ɪnˈklaɪnd tə/', 'adj. phr.', 'có xu hướng, nghiêng về', 'I am inclined to agree with the second speaker.', 'Tôi nghiêng về ý của người nói thứ hai.', 'Nêu ý kiến nhẹ nhàng, rất hợp phần Nói.'],
    ['be reluctant to', '/rɪˈlʌktənt tə/', 'adj. phr.', 'ngần ngại, không muốn', 'Many people are reluctant to complain in public.', 'Nhiều người ngại phàn nàn trước đám đông.', 'Thay cho "don’t want to". Danh từ: "reluctance".'],
    ['at first glance', '/ət fɜːst ɡlɑːns/', 'adv. phr.', 'thoạt nhìn', 'At first glance, the idea seems perfectly sensible.', 'Thoạt nhìn, ý tưởng này có vẻ hoàn toàn hợp lý.', 'Câu sau nên lật lại bằng "however" hoặc "on closer inspection".'],
    ['overlook', '/ˌəʊvəˈlʊk/', 'v.', 'bỏ sót, không để ý tới', 'This point is often overlooked in the debate.', 'Điểm này thường bị bỏ qua khi tranh luận.', 'Hay dùng ở bị động. Còn nghĩa khác là "nhìn ra" (phòng nhìn ra biển).'],
    ['a case in point', '/ə keɪs ɪn pɔɪnt/', 'n. phr.', 'một ví dụ điển hình', 'Many towns have changed. Mine is a case in point.', 'Nhiều thị trấn đã thay đổi. Quê tôi là một ví dụ điển hình.', 'Thay cho "for example" khi ví dụ đứng thành câu riêng.'],
    ['controversial', '/ˌkɒntrəˈvɜːʃəl/', 'adj.', 'gây tranh cãi', 'The new parking charges proved highly controversial.', 'Phí đỗ xe mới gây nhiều tranh cãi.', 'Đi với "highly". Danh từ: "controversy".'],
    ['justified', '/ˈdʒʌstɪfaɪd/', 'adj.', 'chính đáng, có lý do', 'A small fee is justified provided that it is spent locally.', 'Một khoản phí nhỏ là hợp lý, miễn là được chi cho địa phương.', 'Mẫu câu ghi điểm: "is justified provided that…".'],
  ]),
  ...deck('ca', 'C1: Nguyên nhân, kết quả', [
    ['stem from', '/stem frəm/', 'phr. v.', 'bắt nguồn từ', 'Most of these problems stem from poor planning.', 'Phần lớn vấn đề này bắt nguồn từ việc lên kế hoạch kém.', 'Thay cho "is caused by". Không dùng ở bị động.'],
    ['give rise to', '/ɡɪv raɪz tə/', 'v. phr.', 'làm nảy sinh', 'The new rules gave rise to a great deal of confusion.', 'Quy định mới làm nảy sinh nhiều nhầm lẫn.', 'Trang trọng, hợp email và bài báo.'],
    ['exacerbate', '/ɪɡˈzæsəbeɪt/', 'v.', 'làm trầm trọng thêm', 'Building more roads may simply exacerbate the problem.', 'Xây thêm đường có thể chỉ làm vấn đề tệ hơn.', 'Tân ngữ luôn là điều xấu: "problem", "situation", "shortage".'],
    ['alleviate', '/əˈliːvieɪt/', 'v.', 'làm giảm bớt', 'Regular breaks can alleviate stress.', 'Nghỉ giải lao đều đặn có thể giảm căng thẳng.', 'Trái nghĩa "exacerbate". Đi với "pain", "poverty", "pressure".'],
    ['in the long run', '/ɪn ðə lɒŋ rʌn/', 'adv. phr.', 'về lâu dài', 'A good coat is cheaper in the long run.', 'Về lâu dài, một chiếc áo tốt lại rẻ hơn.', 'Trái nghĩa: "in the short term".'],
    ['inevitably', '/ɪnˈevɪtəbli/', 'adv.', 'không tránh khỏi', 'Prices will inevitably rise if demand continues to grow.', 'Giá chắc chắn sẽ tăng nếu nhu cầu tiếp tục tăng.', 'Đứng đầu câu hoặc sau trợ động từ.'],
    ['trigger', '/ˈtrɪɡə/', 'v., n.', 'châm ngòi, gây ra', 'The announcement triggered a wave of complaints.', 'Thông báo đã gây ra một làn sóng phàn nàn.', 'Dùng cho kết quả xảy ra nhanh và đột ngột.'],
    ['undermine', '/ˌʌndəˈmaɪn/', 'v.', 'làm suy yếu dần', 'Constant criticism undermines people’s confidence.', 'Chỉ trích liên tục làm người ta mất dần tự tin.', 'Đi với "confidence", "trust", "authority", "efforts".'],
    ['pave the way for', '/peɪv ðə weɪ fə/', 'v. phr.', 'mở đường cho', 'The agreement paved the way for closer cooperation.', 'Thỏa thuận đã mở đường cho hợp tác chặt chẽ hơn.', 'Theo sau là danh từ hoặc V-ing.'],
    ['a vicious circle', '/ə ˈvɪʃəs ˈsɜːkəl/', 'n. phr.', 'vòng luẩn quẩn', 'Fewer passengers mean fewer buses. It is a vicious circle.', 'Ít khách thì ít xe buýt. Đó là một vòng luẩn quẩn.', 'Giải thích nguyên nhân hai chiều chỉ bằng một cụm từ.'],
    ['far-reaching', '/ˌfɑːˈriːtʃɪŋ/', 'adj.', 'có ảnh hưởng sâu rộng', 'The decision will have far-reaching consequences.', 'Quyết định này sẽ có hệ quả sâu rộng.', 'Gần như luôn đi với "consequences", "effects", "changes".'],
    ['stand to benefit', '/stænd tə ˈbenɪfɪt/', 'v. phr.', 'có khả năng được lợi', 'Local shops stand to benefit from the new route.', 'Các cửa hàng địa phương có thể được lợi từ tuyến đường mới.', 'Cũng nói "stand to gain", "stand to lose".'],
  ]),
  ...deck('wo', 'C1: Công việc, tổ chức', [
    ['streamline', '/ˈstriːmlaɪn/', 'v.', 'tinh gọn (quy trình)', 'We need to streamline the approval process.', 'Chúng ta cần tinh gọn quy trình phê duyệt.', 'Đi với "process", "procedures", "operations".'],
    ['set aside', '/set əˈsaɪd/', 'phr. v.', 'dành riêng ra', 'I set aside an hour every morning for reading.', 'Tôi dành riêng một giờ mỗi sáng để đọc.', 'Đi với "time" và "money". Tân ngữ có thể đứng giữa.'],
    ['a tight deadline', '/ə taɪt ˈdedlaɪn/', 'n. phr.', 'hạn chót gấp', 'She works well under tight deadlines.', 'Chị ấy làm tốt dù hạn chót gấp.', 'Động từ: "meet", "miss", "extend" a deadline.'],
    ['accountable', '/əˈkaʊntəbəl/', 'adj.', 'phải chịu trách nhiệm (giải trình)', 'Managers should be held accountable for their decisions.', 'Người quản lý phải chịu trách nhiệm về quyết định của mình.', 'Cụm: "hold sb accountable for sth".'],
    ['delegate', '/ˈdelɪɡeɪt/', 'v.', 'giao việc, ủy quyền', 'Good leaders know when to delegate.', 'Lãnh đạo giỏi biết khi nào nên giao việc.', 'Danh từ "delegate" (đại biểu) đọc cuối là /ɡət/.'],
    ['come up with', '/kʌm ˈʌp wɪð/', 'phr. v.', 'nghĩ ra', 'We came up with a simpler solution.', 'Chúng tôi nghĩ ra một giải pháp đơn giản hơn.', 'Dùng trong Nói. Trong email trang trọng dùng "devise" hoặc "propose".'],
    ['first-hand', '/ˌfɜːst ˈhænd/', 'adj., adv.', 'trực tiếp, tận mắt', 'I have first-hand experience of working abroad.', 'Tôi có trải nghiệm trực tiếp về làm việc ở nước ngoài.', 'Cụm: "first-hand experience", "see sth at first hand".'],
    ['a stepping stone', '/ə ˈstepɪŋ stəʊn/', 'n. phr.', 'bước đệm', 'The course was a stepping stone to a better job.', 'Khóa học là bước đệm tới một công việc tốt hơn.', 'Đi với "to", không dùng "for".'],
    ['cumbersome', '/ˈkʌmbəsəm/', 'adj.', 'rườm rà, cồng kềnh', 'The application procedure is unnecessarily cumbersome.', 'Thủ tục nộp đơn rườm rà không cần thiết.', 'Thay cho "complicated" khi phê bình thủ tục.'],
    ['allocate', '/ˈæləkeɪt/', 'v.', 'phân bổ', 'More money should be allocated to training.', 'Nên phân bổ nhiều tiền hơn cho đào tạo.', 'Đi với "to". Danh từ: "allocation of resources".'],
    ['a sense of purpose', '/ə sens əv ˈpɜːpəs/', 'n. phr.', 'cảm giác có mục đích', 'Volunteering gave him a sense of purpose.', 'Làm tình nguyện cho anh ấy cảm giác sống có mục đích.', 'Cùng mẫu: "a sense of achievement", "a sense of belonging".'],
    ['juggle', '/ˈdʒʌɡəl/', 'v.', 'xoay xở (nhiều việc cùng lúc)', 'Many parents juggle work and childcare.', 'Nhiều cha mẹ xoay xở giữa công việc và chăm con.', 'Tân ngữ là hai việc trở lên: "juggle A and B", "juggle A with B".'],
  ]),
  ...deck('pe', 'C1: Con người, cảm xúc', [
    ['dawn on', '/dɔːn ɒn/', 'phr. v.', 'chợt nhận ra', 'It dawned on me that he had been right.', 'Tôi chợt nhận ra rằng anh ấy đã đúng.', 'Chủ ngữ là "it" hoặc điều nhận ra, không phải người.'],
    ['daunting', '/ˈdɔːntɪŋ/', 'adj.', 'làm nản lòng, đáng ngại', 'Speaking to two hundred people is a daunting task.', 'Nói trước hai trăm người là việc đáng ngại.', 'Thay cho "very difficult and scary". Đi với "task", "prospect".'],
    ['rewarding', '/rɪˈwɔːdɪŋ/', 'adj.', 'đáng công, bổ ích', 'Teaching is tiring but deeply rewarding.', 'Dạy học mệt nhưng rất đáng công.', 'Nói về cảm giác thỏa mãn, không nói về tiền ("well paid").'],
    ['resilient', '/rɪˈzɪliənt/', 'adj.', 'kiên cường, mau hồi phục', 'Children are often more resilient than we think.', 'Trẻ con thường kiên cường hơn ta nghĩ.', 'Danh từ: "resilience". Dùng cho cả nền kinh tế, cộng đồng.'],
    ['take sth for granted', '/teɪk fə ˈɡrɑːntɪd/', 'v. phr.', 'coi là đương nhiên', 'We tend to take clean water for granted.', 'Ta thường coi nước sạch là chuyện đương nhiên.', 'Tân ngữ đứng giữa. Rất hợp câu hỏi khái quát của Nói phần 2.'],
    ['overwhelmed', '/ˌəʊvəˈwelmd/', 'adj.', 'quá tải, choáng ngợp', 'I felt overwhelmed during my first week.', 'Tuần đầu tiên tôi thấy quá tải.', 'Đi với "by" hoặc "with". "overwhelming" tả sự việc.'],
    ['persevere', '/ˌpɜːsɪˈvɪə/', 'v.', 'kiên trì', 'If you persevere, the results will come.', 'Nếu kiên trì, kết quả sẽ tới.', 'Đi với "with" hoặc "in". Thay cho "keep trying".'],
    ['come to terms with', '/kʌm tə tɜːmz wɪð/', 'v. phr.', 'dần chấp nhận', 'It took her years to come to terms with the loss.', 'Chị ấy mất nhiều năm mới chấp nhận được mất mát.', 'Dùng cho điều khó khăn, không dùng cho đồng ý một đề nghị.'],
    ['empathy', '/ˈempəθi/', 'n.', 'sự đồng cảm', 'Good doctors combine knowledge with empathy.', 'Bác sĩ giỏi kết hợp kiến thức với sự đồng cảm.', 'Đi với "for". Khác "sympathy" (thương cảm).'],
    ['out of one’s comfort zone', '/ˈkʌmfət zəʊn/', 'adv. phr.', 'ra khỏi vùng an toàn', 'The trip took me out of my comfort zone.', 'Chuyến đi đưa tôi ra khỏi vùng an toàn.', 'Động từ hay đi cùng: "step", "push yourself", "take sb".'],
    ['look back on', '/lʊk ˈbæk ɒn/', 'phr. v.', 'nhìn lại', 'I look back on that year with a certain pride.', 'Tôi nhìn lại năm đó với chút tự hào.', 'Câu kết đẹp cho phần kể chuyện.'],
    ['self-conscious', '/ˌself ˈkɒnʃəs/', 'adj.', 'ngượng, để ý người khác nhìn mình', 'I used to feel self-conscious about my accent.', 'Trước đây tôi hay ngượng vì giọng của mình.', 'Đi với "about". Khác "confident".'],
  ]),
  ...deck('so', 'C1: Xã hội, môi trường', [
    ['sustainable', '/səˈsteɪnəbəl/', 'adj.', 'bền vững', 'The city needs a more sustainable transport system.', 'Thành phố cần hệ thống giao thông bền vững hơn.', 'Danh từ: "sustainability". Nhớ đọc nhấn âm thứ hai.'],
    ['congested', '/kənˈdʒestɪd/', 'adj.', 'tắc nghẽn', 'The main roads are heavily congested after five.', 'Sau năm giờ, các đường chính tắc nghẽn nặng.', 'Đi với "heavily". Danh từ: "traffic congestion".'],
    ['the elderly', '/ði ˈeldəli/', 'n. phr.', 'người cao tuổi', 'The elderly rely heavily on local buses.', 'Người cao tuổi phụ thuộc nhiều vào xe buýt địa phương.', '"the" + tính từ chỉ cả nhóm, động từ số nhiều. Lịch sự hơn: "older people".'],
    ['bridge the gap', '/brɪdʒ ðə ɡæp/', 'v. phr.', 'thu hẹp khoảng cách', 'Free lessons could bridge the gap between rich and poor pupils.', 'Lớp học miễn phí có thể thu hẹp khoảng cách giữa học sinh giàu và nghèo.', 'Đi với "between A and B".'],
    ['widespread', '/ˈwaɪdspred/', 'adj.', 'lan rộng, phổ biến', 'There is widespread support for the ban.', 'Lệnh cấm được ủng hộ rộng rãi.', 'Đi với "support", "concern", "belief", "use".'],
    ['at the expense of', '/ət ði ɪkˈspens əv/', 'prep. phr.', 'đánh đổi bằng, gây hại cho', 'Growth should not come at the expense of clean air.', 'Tăng trưởng không nên đánh đổi bằng không khí sạch.', 'Mẫu câu: "X should not come at the expense of Y".'],
    ['raise awareness', '/reɪz əˈweənəs/', 'v. phr.', 'nâng cao nhận thức', 'The campaign raised awareness of food waste.', 'Chiến dịch nâng cao nhận thức về lãng phí thực phẩm.', 'Đi với "of" hoặc "about". Không dùng "rise awareness".'],
    ['thriving', '/ˈθraɪvɪŋ/', 'adj.', 'phát triển mạnh, sôi động', 'The town has a thriving music scene.', 'Thị trấn có đời sống âm nhạc rất sôi động.', 'Đi với "community", "business", "industry".'],
    ['deprived', '/dɪˈpraɪvd/', 'adj.', 'thiếu thốn, khó khăn', 'Children in deprived areas have fewer places to play.', 'Trẻ ở vùng khó khăn có ít chỗ chơi hơn.', 'Thay cho "poor" khi nói về khu vực: "deprived areas".'],
    ['a growing body of evidence', '/ə ˈɡrəʊɪŋ ˈbɒdi əv ˈevɪdəns/', 'n. phr.', 'ngày càng nhiều bằng chứng', 'A growing body of evidence suggests that sleep matters.', 'Ngày càng nhiều bằng chứng cho thấy giấc ngủ rất quan trọng.', 'Động từ số ít theo "body": "suggests", "shows".'],
    ['curb', '/kɜːb/', 'v.', 'kiềm chế, hạn chế', 'The city has introduced measures to curb pollution.', 'Thành phố đã đưa ra biện pháp hạn chế ô nhiễm.', 'Đi với "spending", "pollution", "demand". Mạnh hơn "reduce".'],
    ['vulnerable', '/ˈvʌlnərəbəl/', 'adj.', 'dễ bị tổn thương', 'Price rises hit the most vulnerable families first.', 'Giá tăng ảnh hưởng trước hết tới những gia đình dễ tổn thương nhất.', 'Đi với "to": "vulnerable to flooding".'],
  ]),
];
