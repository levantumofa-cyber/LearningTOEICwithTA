import type { AptisLesson } from '../../../types/aptis';
import { buildSet } from '../builders';

/** Bài 9–12: Ngữ pháp & Từ vựng, những cấu trúc hay phân biệt B2 với C1. */
export const CORE_LESSONS: AptisLesson[] = [
  {
    id: 'bh-g1',
    no: 9,
    skill: 'core',
    partLabel: 'Ngữ pháp',
    title: 'Đảo ngữ và câu nhấn mạnh',
    goalVi: 'Nhận ra ngay khi nào động từ phải đứng trước chủ ngữ, rồi dùng lại được trong bài Viết và bài Nói.',
    blocks: [
      {
        heading: 'Đảo ngữ sau cụm phủ định đứng đầu câu',
        bodyVi: 'Đầu câu là một cụm mang nghĩa phủ định hoặc hạn chế thì phần sau viết như câu hỏi: trợ động từ, chủ ngữ, động từ.',
        table: {
          headers: ['Đầu câu', 'Theo sau'],
          rows: [
            ['Never, Rarely, Seldom', 'Rarely **do we see** such patience.'],
            ['Hardly … when, No sooner … than', 'No sooner **had I sat** down than the bell rang.'],
            ['Not only … but also', 'Not only **was it** cold, but it was also wet.'],
            ['At no point, Under no circumstances', 'At no point **did they** apologise.'],
            ['Only when, Only after, Not until', 'Only when I got home **did I notice**.'],
          ],
        },
        noteVi: 'Với "Only when…" và "Not until…", chỉ đảo ở mệnh đề **thứ hai**, mệnh đề đi ngay sau chúng giữ nguyên.',
      },
      {
        heading: 'Câu chẻ để nhấn mạnh',
        examples: [
          { en: 'It was my sister who found the keys.', vi: 'Chính chị tôi tìm ra chìa khóa.' },
          { en: 'It was only later that I understood.', vi: 'Mãi sau tôi mới hiểu (dùng "that", không dùng "when").' },
          { en: 'What surprised me was the silence.', vi: 'Điều làm tôi ngạc nhiên là sự im lặng.' },
        ],
      },
      {
        heading: 'Dùng khi Viết và Nói',
        bodyVi: 'Mỗi bài viết dài chỉ cần **một** câu đảo ngữ và **một** câu "What…". Nhiều hơn thì đọc lên thấy gượng.',
      },
    ],
    stepsVi: [
      'Nhìn đầu câu trước: có cụm phủ định hay "only" không?',
      'Có thì tìm phương án bắt đầu bằng trợ động từ, rồi kiểm tra thì.',
      'Không có thì thường giữ trật tự bình thường. Hai ngoại lệ hay gặp: cụm chỉ nơi chốn và "Such…" đứng đầu câu.',
    ],
    practice: buildSet({
      id: 'bh-g1',
      title: 'Bài học 9: Đảo ngữ và câu nhấn mạnh',
      grammar: [
        ['Only when the lights went out ___ how much we depended on them.', 'did we realise', 'we realised', 'we did realise', '"Only when" đứng đầu câu nên đảo ngữ ở mệnh đề thứ hai: trợ động từ đứng trước chủ ngữ.'],
        ['Not only ___, but it was also full.', 'was the train late', 'the train was late', 'did the train late', '"Not only" đứng đầu câu: đưa "was" lên trước chủ ngữ. "late" là tính từ nên không dùng "did".'],
        ['Little ___ that the stranger was the new director.', 'did he know', 'he knew', 'he did know', '"Little" đầu câu mang nghĩa phủ định (không hề biết), nên phải đảo ngữ.'],
        ['It was only after the guests had left ___ we found the ring.', 'that', 'when', 'and', 'Câu chẻ "It was… that…": nhấn mạnh thời điểm vẫn dùng "that".'],
        ['___ really matters is how you treat the staff.', 'What', 'That', 'It', '"What" = điều mà, làm chủ ngữ cho cả cụm "What really matters".'],
        ['She didn’t complain, ___ for her money back.', 'nor did she ask', 'nor she asked', 'neither she did ask', 'Sau "nor" phải đảo ngữ: nor + did + chủ ngữ + động từ nguyên thể.'],
        ['___ the demand for tickets that the website crashed.', 'Such was', 'So was', 'Such did', '"Such was + danh từ + that": nhu cầu lớn tới mức. "So" phải đi với tính từ.'],
        ['At no point ___ that the price might go up.', 'were we told', 'we were told', 'did we tell', '"At no point" đầu câu nên đảo ngữ; chúng tôi được báo nên dùng bị động.'],
        ['Hardly ___ down when the telephone rang.', 'had I sat', 'I had sat', 'have I sat', '"Hardly… when": việc xảy ra trước dùng quá khứ hoàn thành và đảo ngữ.'],
        ['On the table ___ an envelope with my name on it.', 'lay', 'did lie', 'was lain', 'Cụm chỉ nơi chốn đứng đầu thì đưa thẳng động từ chính lên trước chủ ngữ, không thêm "did". Quá khứ của "lie" là "lay".'],
      ],
    }),
  },
  {
    id: 'bh-g2',
    no: 10,
    skill: 'core',
    partLabel: 'Ngữ pháp',
    title: 'Điều kiện và giả định',
    goalVi: 'Chọn đúng thì khi nói về điều không có thật, kể cả khi câu không có chữ "if".',
    blocks: [
      {
        heading: 'Hỏi: chuyện này thuộc lúc nào?',
        table: {
          headers: ['Mệnh đề điều kiện', 'Kết quả', 'Ví dụ'],
          rows: [
            ['quá khứ', 'quá khứ', 'If I **had known**, I **would have come**.'],
            ['quá khứ', 'hiện tại', 'If I **had saved** more, I **would be** richer now.'],
            ['hiện tại', 'hiện tại', 'If I **were** taller, I **would play** too.'],
          ],
        },
        noteVi: 'Câu có "now", "today", "still" ở vế kết quả thường là loại trộn ở hàng thứ hai.',
      },
      {
        heading: 'Câu điều kiện không có “if”',
        table: {
          headers: ['Cấu trúc', 'Nghĩa'],
          rows: [
            ['**Should** you change your mind, …', 'nếu bạn đổi ý (trang trọng, rất hợp với email)'],
            ['**Had** I known, …', 'nếu tôi đã biết'],
            ['**Were it not for** / **But for** your help, …', 'nếu không có bạn giúp'],
            ['**Provided (that)** / **As long as** …', 'miễn là'],
            ['**Supposing** …?', 'giả sử'],
          ],
        },
      },
      {
        heading: 'Giả định sau một số từ',
        bodyVi:
          '- **wish / if only** + quá khứ hoàn thành: tiếc chuyện đã rồi.\n- **I’d rather you** + quá khứ đơn: muốn người khác làm hoặc đừng làm.\n- **as though** + quá khứ: như thể (mà không phải).\n- **insist / recommend / suggest that** + động từ nguyên thể: ai cũng dùng nguyên thể, kể cả "he", "she".',
      },
    ],
    stepsVi: [
      'Gạch chân mốc thời gian: "last year", "now", "tomorrow".',
      'Nếu câu không có "if", tìm từ đang đứng thay: should, had, were, but for.',
      'Với "wish" và "I’d rather", lùi một thì so với thời điểm đang nói.',
    ],
    practice: buildSet({
      id: 'bh-g2',
      title: 'Bài học 10: Điều kiện và giả định',
      grammar: [
        ['If she had taken the job back in 2019, she ___ in Canada now.', 'would be living', 'would have lived', 'will be living', 'Điều kiện ở quá khứ, kết quả ở hiện tại ("now"): dùng "would be".'],
        ['___ you need any further information, please contact the office.', 'Should', 'Would', 'Had', '"Should you need…" là cách nói trang trọng của "If you need…", rất hay gặp trong thư và email.'],
        ['I feel awful. I wish I ___ that last piece of cake.', 'hadn’t eaten', 'didn’t eat', 'wouldn’t eat', 'Tiếc chuyện đã xảy ra: "wish" + quá khứ hoàn thành.'],
        ['He behaves as though he ___ the place, but he only started last week.', 'owned', 'will own', 'is owning', '"as though" + quá khứ: như thể là chủ, thực tế không phải.'],
        ['The doctor insisted that he ___ in bed for a week.', 'stay', 'to stay', 'staying', 'Sau "insist that" dùng động từ nguyên thể cho mọi ngôi.'],
        ['___ for the traffic, this would be a perfect place to live.', 'Were it not', 'Was not it', 'Unless', '"Were it not for…" = nếu không vì. Dùng "were" và đảo lên trước "it".'],
        ['You can borrow the car, ___ you bring it back by six.', 'provided', 'unless', 'in case', '"provided (that)" = miễn là. "in case" = phòng khi, "unless" = trừ khi, đều ngược ý.'],
        ['I’d rather you ___ anyone about this just yet.', 'didn’t tell', 'won’t tell', 'not to tell', '"I’d rather + chủ ngữ khác" thì động từ lùi về quá khứ, dù nói chuyện hiện tại.'],
        ['___ the flight were cancelled, what would you do?', 'Supposing', 'Providing', 'Whether', '"Supposing" = giả sử, dùng được để mở câu hỏi. "Providing" = miễn là.'],
        ['But for your help, I ___ the exam.', 'would have failed', 'had failed', 'will have failed', '"But for" = nếu không nhờ. Kết quả không có thật ở quá khứ: "would have" + quá khứ phân từ.'],
      ],
    }),
  },
  {
    id: 'bh-g3',
    no: 11,
    skill: 'core',
    partLabel: 'Ngữ pháp',
    title: 'Phân từ, bị động và mệnh đề quan hệ',
    goalVi: 'Rút gọn hai câu thành một mà không sai chủ ngữ. Đây cũng là cách làm bài Viết gọn hơn.',
    blocks: [
      {
        heading: 'Rút gọn bằng phân từ',
        table: {
          headers: ['Dạng', 'Dùng khi', 'Ví dụ'],
          rows: [
            ['**-ing**', 'chủ ngữ tự làm, cùng lúc hoặc là lý do', '**Feeling** tired, I went home.'],
            ['**Having + -ed**', 'làm xong việc này rồi mới tới việc kia', '**Having paid**, we left.'],
            ['**-ed**', 'chủ ngữ bị hoặc được làm', '**Built** in 1890, the bridge is still in use.'],
          ],
        },
        noteVi: 'Người làm việc ở vế đầu phải là chủ ngữ của vế sau. "Walking home, the rain started" là sai, vì mưa không đi bộ.',
      },
      {
        heading: 'Bị động khi tường thuật',
        examples: [
          { en: 'He is said to be very rich.', vi: 'Người ta nói ông ấy rất giàu (bây giờ).' },
          { en: 'He is believed to have left the country.', vi: 'Người ta tin là ông ấy đã rời đi (trước đó).' },
          { en: 'I had my bag stolen.', vi: 'Tôi bị lấy mất túi (have + vật + quá khứ phân từ).' },
        ],
      },
      {
        heading: 'Mệnh đề quan hệ có giới từ',
        bodyVi:
          'Sau giới từ chỉ dùng **which** hoặc **whom**, không dùng "that", "who".\n- the room **in which** he worked\n- twenty guests, **most of whom** I had never met\n- It may rain, **in which case** we will eat inside.',
      },
    ],
    stepsVi: [
      'Tìm chủ ngữ của vế chính, rồi hỏi: người (vật) đó làm hay bị làm?',
      'Hỏi tiếp: hai việc cùng lúc hay một việc xong trước?',
      'Thấy giới từ ngay trước chỗ trống thì chỉ còn "which" và "whom".',
    ],
    practice: buildSet({
      id: 'bh-g3',
      title: 'Bài học 11: Phân từ, bị động và mệnh đề quan hệ',
      grammar: [
        ['___ the report, she finally went home.', 'Having finished', 'Finished', 'To have finished', 'Làm xong báo cáo rồi mới về: "Having + quá khứ phân từ".'],
        ['The house, ___ in 1890, still has its original windows.', 'built', 'building', 'having built', 'Ngôi nhà được xây nên dùng quá khứ phân từ mang nghĩa bị động.'],
        ['The thieves are thought ___ the country last night.', 'to have left', 'to leave', 'having left', '"are thought to have left": việc rời đi xảy ra trước lúc người ta nghĩ.'],
        ['There were ten applicants, only three of ___ had any experience.', 'whom', 'who', 'them', 'Sau giới từ "of" và nối hai mệnh đề: dùng "whom". "them" không nối được hai câu.'],
        ['___ by the noise, the baby began to cry.', 'Woken', 'Waking', 'Having woken', 'Em bé bị đánh thức nên dùng quá khứ phân từ "Woken".'],
        ['The hotel ___ we stayed was right beside the station.', 'in which', 'which', 'in that', '"stay **in** a hotel": giữ giới từ, và sau giới từ dùng "which".'],
        ['This jacket needs ___ before the wedding.', 'cleaning', 'to clean', 'cleaned', '"need + -ing" mang nghĩa bị động: cần được giặt. Cũng có thể nói "needs to be cleaned".'],
        ['___ where to go, we asked a policeman.', 'Not knowing', 'Not known', 'Without know', 'Vì không biết nên hỏi: chủ ngữ "we" tự làm, dùng "Not + -ing".'],
        ['She ___ on the first day of her holiday.', 'had her passport stolen', 'was stolen her passport', 'had stolen her passport', '"have + vật + quá khứ phân từ": bị lấy mất. "had stolen" nghĩa là chính cô ấy đi lấy.'],
        ['The road may be closed, in ___ case we will take the train.', 'which', 'that', 'what', '"in which case" = trong trường hợp đó, nối tiếp câu trước.'],
      ],
    }),
  },
  {
    id: 'bh-v1',
    no: 12,
    skill: 'core',
    partLabel: 'Từ vựng',
    title: 'Từ nào đi với từ nào',
    goalVi: 'Làm nhanh dạng ghép cặp và điền câu, là hai dạng khó đoán nhất nếu chỉ học nghĩa của từng từ.',
    blocks: [
      {
        heading: 'Học theo cụm, không học từng từ',
        bodyVi: 'Biết "heavy" là nặng chưa đủ để đoán "heavy traffic" hay "heavily pregnant". Khi chép một từ mới, chép luôn từ đứng cạnh nó.',
        table: {
          headers: ['Loại cụm', 'Ví dụ'],
          rows: [
            ['trạng từ + tính từ', 'highly likely, bitterly cold, fully aware'],
            ['động từ + danh từ', 'raise awareness, bear the cost, draw a conclusion'],
            ['tính từ + danh từ', 'mixed feelings, a narrow escape, common ground'],
            ['động từ + giới từ', 'result in, account for, refrain from'],
          ],
        },
      },
      {
        heading: 'Năm ô, mười từ',
        bodyVi:
          'Mỗi trang có năm từ thừa, nên không thể đợi loại trừ tới cuối. Làm ô chắc nhất trước, rồi với mỗi ô còn lại hỏi **loại từ gì** đứng được ở đó (danh từ, tính từ hay động từ).',
      },
      {
        heading: 'Đừng để từ gần nghĩa đánh lừa',
        table: {
          headers: ['Đúng', 'Sai'],
          rows: [
            ['make a decision', 'do a decision'],
            ['strong coffee', 'powerful coffee'],
            ['heavy rain', 'strong rain'],
            ['highly successful', 'deeply successful'],
          ],
        },
      },
    ],
    stepsVi: [
      'Đọc cả mười từ bên phải trước, ghi loại từ trong đầu.',
      'Điền ô chắc chắn trước, không theo thứ tự.',
      'Đọc thành tiếng cụm vừa ghép. Chưa từng nghe cụm đó bao giờ thì nên nghi ngờ.',
      'Từ nào sai, bỏ vào thẻ từ theo cả cụm.',
    ],
    practice: buildSet({
      id: 'bh-v1',
      title: 'Bài học 12: Từ nào đi với từ nào',
      vocab: [
        {
          kind: 'pair',
          rows: [
            ['deeply', 'rooted', '"deeply rooted": ăn sâu, bám rễ (thói quen, niềm tin).'],
            ['widely', 'available', '"widely available": có bán, có sẵn ở nhiều nơi.'],
            ['highly', 'unlikely', '"highly unlikely": rất khó xảy ra.'],
            ['heavily', 'pregnant', '"heavily pregnant": mang thai tháng cuối.'],
            ['painfully', 'slow', '"painfully slow": chậm tới mức khó chịu.'],
          ],
          extra: ['ancient', 'delicious', 'empty', 'round', 'wet'],
        },
        {
          kind: 'sentence',
          rows: [
            ['The minister resigned after coming under ___ from his own party.', 'pressure', '"come under pressure": chịu sức ép.'],
            ['After six hours of talks, the two sides finally ___ a compromise.', 'reached', '"reach a compromise": đạt được thỏa hiệp.'],
            ['Please ___ in mind that the museum closes early on Mondays.', 'bear', '"bear in mind": nhớ rằng, lưu ý.'],
            ['The plan met with fierce ___ from people living nearby.', 'opposition', '"meet with fierce opposition": bị phản đối quyết liệt.'],
            ['The company has accepted full ___ for the accident.', 'responsibility', '"accept responsibility for": nhận trách nhiệm về.'],
          ],
          extra: ['apology', 'arrived', 'look', 'opinion', 'weight'],
        },
        {
          kind: 'synonym',
          rows: [
            ['abundant', 'plentiful', 'Cả hai: dồi dào.'],
            ['hinder', 'obstruct', 'Cả hai: cản trở.'],
            ['tentative', 'provisional', 'Cả hai: tạm thời, chưa chắc chắn.'],
            ['candid', 'frank', 'Cả hai: thẳng thắn.'],
            ['commence', 'begin', 'Cả hai: bắt đầu; "commence" trang trọng hơn.'],
          ],
          extra: ['encourage', 'hopeful', 'lonely', 'narrow', 'repeat'],
        },
      ],
    }),
  },
];
