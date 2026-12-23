import type { Lesson, Question, QuestionGroup } from '../../types/toeic';
import {
  LESSON1_QUESTIONS,
  LESSON2_QUESTIONS,
  LESSON3_GROUPS,
  LESSON3_QUESTIONS,
  LESSON4_GROUPS,
  LESSON4_QUESTIONS,
} from './listeningQuestions';
import {
  LESSON5_QUESTIONS,
  LESSON6_QUESTIONS,
  LESSON7_QUESTIONS,
  LESSON8_GROUPS,
  LESSON8_QUESTIONS,
  LESSON9_GROUPS,
  LESSON9_QUESTIONS,
  LESSON10_QUESTIONS,
  LESSON11_QUESTIONS,
  LESSON12_GROUPS,
  LESSON12_QUESTIONS,
} from './readingQuestions';

const ids = (questions: Question[]) => questions.map((q) => q.id);

/**
 * 12 bài học ngắn, mỗi bài một dạng câu hay mất điểm, đọc khoảng 5 phút rồi làm 5–8 câu.
 * Thứ tự theo lộ trình 28 ngày (xem lessonId trong data/roadmap.ts).
 */
export const LESSONS: Lesson[] = [
  {
    id: 'bai-1',
    no: 1,
    section: 'listening',
    partLabel: 'Part 1',
    title: '"is being" hay "has been": đang làm hay đã xong',
    goalVi: 'Nghe thấy "being" là biết ngay phải tìm gì trong ảnh, và loại nhanh câu sai.',
    blocks: [
      {
        heading: 'Ba mẫu câu cần phân biệt',
        table: {
          headers: ['Mẫu câu', 'Nghĩa', 'Đúng khi trong ảnh'],
          rows: [
            ['**is/are being** + V3', 'đang được ai đó làm', 'có người đang làm đúng việc đó'],
            ['**has/have been** + V3', 'đã làm xong, còn lại kết quả', 'thấy kết quả, không cần có người'],
            ['**is/are** + V3', 'ở trong trạng thái đó', 'giống mẫu "has been"'],
          ],
        },
        examples: [
          { en: 'The shelves are being stocked.', vi: 'Có người đang xếp hàng lên kệ.' },
          { en: 'The shelves have been stocked.', vi: 'Kệ đã đầy hàng, không cần thấy ai.' },
        ],
      },
      {
        heading: 'Một ngoại lệ hay gặp',
        bodyVi:
          'Động từ "display" (trưng bày) vẫn dùng "being" được khi ảnh không có người, vì đồ đang ở trạng thái trưng bày.',
        examples: [{ en: 'Some jewelry is being displayed in a window.', vi: 'Trang sức đang được bày trong tủ kính.' }],
      },
      {
        heading: 'Đang mặc và đang mặc vào',
        bodyVi:
          '"wearing" tả thứ đã ở trên người. "putting on" và "taking off" tả hành động đang mặc vào, đang cởi ra. Phần lớn ảnh chỉ có "wearing" là đúng.',
        examples: [
          { en: 'He is wearing a jacket.', vi: 'Áo đã mặc trên người.' },
          { en: 'He is putting on a jacket.', vi: 'Tay đang xỏ vào áo.' },
        ],
      },
    ],
    stepsVi: [
      'Trước khi nghe, xem ảnh có người không và tay họ đang làm gì.',
      'Nghe "being" thì tìm người đang làm đúng động từ đó. Không thấy thì loại.',
      'Nghe một danh từ không có trong ảnh thì loại ngay, không cần nghe hết câu.',
    ],
    questionIds: ids(LESSON1_QUESTIONS),
  },
  {
    id: 'bai-2',
    no: 2,
    section: 'listening',
    partLabel: 'Part 2',
    title: 'Câu trả lời gián tiếp',
    goalVi: 'Quen với năm kiểu đáp không trả lời thẳng, vì đây là dạng dễ mất điểm ở Part 2.',
    blocks: [
      {
        heading: 'Năm kiểu trả lời gián tiếp',
        table: {
          headers: ['Kiểu đáp', 'Câu hỏi', 'Câu đáp đúng'],
          rows: [
            ['Chưa biết, chưa quyết', 'When does the sale start?', 'It hasn’t been decided yet.'],
            ['Chỉ sang người khác', 'Where are the new badges?', 'Helen might know.'],
            ['Hỏi lại', 'Who’s speaking first?', 'Haven’t you seen the program?'],
            ['Nêu lý do thay cho "No"', 'Can you join us for lunch?', 'I have a client call at noon.'],
            ['Nêu dữ kiện để tự suy ra', 'Is the café still open?', 'I just saw the lights go off.'],
          ],
        },
      },
      {
        heading: 'Ba loại câu nên loại trước',
        bodyVi:
          '- Câu lặp lại hoặc nghe gần giống một từ trong câu hỏi, ví dụ "train" và "training".\n- Câu có "Yes" hoặc "No" khi câu hỏi bắt đầu bằng When, Where, Who, What, Why, How.\n- Câu trả lời nhầm loại thông tin, ví dụ hỏi "When" mà đáp nơi chốn.',
      },
      {
        heading: 'Lời đề nghị trông như câu hỏi',
        bodyVi: '"Why don’t we...?" và "Would you like to...?" là lời đề nghị. Câu đáp thường là đồng ý, từ chối hoặc nêu lý do.',
        examples: [
          { en: 'Why don’t we take a taxi?', vi: 'Hay là mình đi taxi nhé?' },
          { en: 'The station is only two blocks away.', vi: 'Ga cách có hai dãy phố thôi (ý là đi bộ được).' },
        ],
      },
    ],
    stepsVi: [
      'Giữ chặt từ đầu tiên của câu hỏi trong đầu cho tới khi nghe hết ba câu đáp.',
      'Loại câu lặp âm và câu có "Yes/No" sai chỗ trước.',
      'Câu còn lại nghe hơi lạ vẫn chọn, nếu ngoài đời có người trả lời như vậy.',
    ],
    questionIds: ids(LESSON2_QUESTIONS),
  },
  {
    id: 'bai-3',
    no: 3,
    section: 'listening',
    partLabel: 'Part 3–4',
    title: 'Câu hỏi có bảng biểu: nhìn cột không nằm trong đáp án',
    goalVi: 'Biết trước người nói sẽ nhắc tới cột nào, để tai chờ đúng thông tin.',
    blocks: [
      {
        heading: 'Quy tắc cột còn lại',
        bodyVi:
          'Bốn đáp án là một cột của bảng. Người nói gần như không đọc thẳng cột đó, mà nhắc tới cột khác để bạn tự dò sang.',
        table: {
          headers: ['Loại bảng', 'Đáp án thường là', 'Nhìn trước'],
          rows: [
            ['Lịch trình', 'giờ hoặc tên sự kiện', 'địa điểm, người phụ trách'],
            ['Bảng giá', 'số tiền', 'tên gói, thứ được kèm theo'],
            ['Sơ đồ', 'số phòng, số lô', 'lối vào, thang máy, phòng bên cạnh'],
            ['Phiếu giảm giá', 'mức giảm', 'số tiền tối thiểu, hạn dùng'],
          ],
        },
      },
      {
        heading: 'Nghe những từ báo thay đổi',
        bodyVi:
          'Đề hay cho một dữ kiện rồi đổi nó đi. Khi nghe các từ này, hãy đợi nửa sau của câu: **but**, **instead**, **except**, **canceled**, **moved to**, **sold out**, **already booked**.',
        examples: [
          {
            en: 'The room for fifteen is taken, so let’s use the next size up.',
            vi: 'Phòng 15 người có người dùng rồi, mình lấy phòng lớn hơn một cỡ.',
          },
        ],
      },
    ],
    stepsVi: [
      'Đọc câu "Look at the graphic" trước, xem bốn đáp án là cột nào.',
      'Đưa mắt sang cột còn lại, tìm điểm khác nhau giữa các dòng.',
      'Khi nghe, gạch dần những dòng bị loại. Có hai điều kiện thì phải thỏa cả hai.',
    ],
    questionIds: ids(LESSON3_QUESTIONS),
  },
  {
    id: 'bai-4',
    no: 4,
    section: 'listening',
    partLabel: 'Part 3–4',
    title: 'Câu hỏi ý định: "What does the man imply when he says...?"',
    goalVi: 'Trả lời được câu hỏi trích lời nói bằng cách bám vào câu đứng ngay trước nó.',
    blocks: [
      {
        heading: 'Cùng một câu, nghĩa đổi theo câu trước',
        table: {
          headers: ['Câu được trích', 'Ngay trước đó', 'Ý thật'],
          rows: [
            ['I have a meeting at noon.', 'Rủ đi ăn trưa', 'Từ chối'],
            ['I have a car.', 'Than không có xe ra sân bay', 'Đề nghị chở đi'],
            ['It’s only ten pages.', 'Sợ đọc không kịp', 'Trấn an, sẽ đọc nhanh thôi'],
            ['That’s the third time this month.', 'Máy in lại hỏng', 'Bực mình, nên thay máy'],
          ],
        },
      },
      {
        heading: 'Đáp án sai thường trông như thế nào',
        bodyVi:
          '- Dịch đúng nghĩa đen của câu trích, ví dụ "He owns a car".\n- Lặp lại một từ trong câu trích nhưng nói sang chuyện khác.\n- Đúng với cả đoạn hội thoại nhưng không trả lời cho câu được trích.',
      },
      {
        heading: 'Câu hỏi nằm theo thứ tự lời thoại',
        bodyVi:
          'Nếu câu ý định là câu thứ hai trong ba câu, lời trích thường nằm ở giữa đoạn. Nghe xong câu trả lời thứ nhất là chuẩn bị đón nó.',
      },
    ],
    stepsVi: [
      'Trước khi nghe, đọc kỹ câu trong ngoặc kép.',
      'Khi nghe, chú ý câu nói ngay trước câu trích: đó là lời rủ, lời than hay một vấn đề?',
      'Nghe thêm câu đáp ngay sau. "Great, thanks" nghĩa là vừa được giúp, "That’s too bad" nghĩa là vừa bị từ chối.',
    ],
    questionIds: ids(LESSON4_QUESTIONS),
  },
  {
    id: 'bai-5',
    no: 5,
    section: 'reading',
    partLabel: 'Part 5–6',
    title: 'Từ loại: nhìn hai bên chỗ trống',
    goalVi: 'Làm câu từ loại trong khoảng 10 giây mà không cần dịch cả câu.',
    blocks: [
      {
        heading: 'Vị trí quyết định từ loại',
        table: {
          headers: ['Chỗ trống nằm ở', 'Cần', 'Ví dụ'],
          rows: [
            ['sau a, the, his; trước "of"', 'danh từ', 'the **approval** of the plan'],
            ['ngay trước danh từ', 'tính từ', 'a **reliable** supplier'],
            ['sau be, seem, become, remain', 'tính từ', 'The process remains **complex**.'],
            ['sau find, keep, make + tân ngữ', 'tính từ', 'keep the area **clean**'],
            ['bổ nghĩa cho động từ hoặc tính từ', 'trạng từ', 'respond **promptly**, **highly** effective'],
          ],
        },
      },
      {
        heading: 'Đuôi từ và ngoại lệ',
        bodyVi:
          '- Danh từ: -tion, -ment, -ness, -ity, -ance. Chỉ người: -er, -or, -ant, -ee.\n- Tính từ: -ive, -ful, -able, -ous, -ic, -al.\n- Có đuôi -ly nhưng là **tính từ**: friendly, costly, timely, orderly.\n- Có đuôi -al nhưng là **danh từ**: approval, proposal, arrival, renewal.',
      },
      {
        heading: 'Khi có hai phương án cùng từ loại',
        bodyVi:
          'Hai danh từ thì xét người hay vật. Hai tính từ đuôi -ing và -ed thì xét nó gây ra cảm giác hay chịu cảm giác.',
        examples: [
          { en: 'The applicant sent the application.', vi: 'Người nộp đơn gửi lá đơn.' },
          { en: 'The confusing map left visitors confused.', vi: 'Tấm bản đồ khó hiểu làm khách bối rối.' },
        ],
      },
    ],
    stepsVi: [
      'Thấy bốn đáp án cùng gốc từ thì đừng dịch, nhìn từ đứng trước và đứng sau chỗ trống.',
      'Kiểm tra câu đã có động từ chính chưa, để biết chỗ trống có thể là động từ không.',
      'Còn hai phương án cùng từ loại thì mới xét nghĩa.',
    ],
    questionIds: ids(LESSON5_QUESTIONS),
  },
  {
    id: 'bai-6',
    no: 6,
    section: 'reading',
    partLabel: 'Part 5–6',
    title: 'Giới từ, liên từ hay trạng từ nối',
    goalVi: 'Phân biệt các từ cùng nghĩa như despite, although, however bằng thứ đứng sau chúng.',
    blocks: [
      {
        heading: 'Cùng nghĩa nhưng khác cách dùng',
        table: {
          headers: ['Nghĩa', 'Trước danh từ, V-ing', 'Trước chủ ngữ + động từ', 'Sau dấu . hoặc ;'],
          rows: [
            ['Tương phản', 'despite, in spite of', 'although, even though, while, whereas', 'however, in contrast, nevertheless'],
            ['Lý do, kết quả', 'because of, due to', 'because, since, now that', 'therefore, as a result'],
            ['Thời gian', 'during, upon', 'while, when, as soon as', 'meanwhile, afterward'],
            ['Điều kiện', 'without, in case of', 'if, unless, as long as, provided that', 'otherwise'],
          ],
        },
        noteVi: '**before**, **after**, **until** và **since** dùng được cả trước danh từ lẫn trước mệnh đề.',
      },
      {
        heading: 'Bốn giới từ thời gian hay nhầm',
        table: {
          headers: ['Từ', 'Đi với', 'Ví dụ'],
          rows: [
            ['by', 'một mốc: chậm nhất là', 'Submit it **by** Friday.'],
            ['until', 'một mốc: kéo dài tới', 'We are open **until** 6.'],
            ['within', 'một khoảng: trong vòng', 'reply **within** two days'],
            ['during', 'tên một sự kiện, một dịp', '**during** the meeting'],
          ],
        },
      },
    ],
    stepsVi: [
      'Nhìn bên phải chỗ trống: có chủ ngữ và động từ, chỉ có danh từ, hay là dấu phẩy?',
      'Gạch những phương án sai loại. Thường còn lại một hoặc hai.',
      'Lúc này mới đọc nghĩa của hai vế để chốt.',
    ],
    questionIds: ids(LESSON6_QUESTIONS),
  },
  {
    id: 'bai-7',
    no: 7,
    section: 'reading',
    partLabel: 'Part 5',
    title: 'Câu giả định và đảo ngữ',
    goalVi: 'Nhận ra ba khuôn câu mà động từ hoặc chủ ngữ đứng ở chỗ trông như sai.',
    blocks: [
      {
        heading: 'Giả định: "that" + chủ ngữ + động từ nguyên thể',
        bodyVi:
          '- Sau động từ yêu cầu, đề nghị: ask, demand, insist, recommend, request, require, suggest.\n- Sau tính từ chỉ sự cần thiết: It is essential, important, necessary, vital that...\n- Bị động thì dùng **be + V3**, phủ định thì thêm **not** trước động từ.',
        examples: [
          { en: 'The manager asked that he arrive early.', vi: '"arrive" không thêm -s dù chủ ngữ là "he".' },
          { en: 'It is vital that the data be protected.', vi: 'Bị động: be + V3.' },
        ],
      },
      {
        heading: 'Đảo ngữ thay cho "if"',
        table: {
          headers: ['Câu gốc', 'Bỏ "if" và đảo', 'Vế còn lại'],
          rows: [
            ['If you should need help', '**Should you need** help', 'please call us'],
            ['If the price were lower', '**Were the price** lower', 'we would buy two'],
            ['If we had known', '**Had we known**', 'we would have waited'],
          ],
        },
      },
      {
        heading: 'Từ phủ định đứng đầu câu thì đảo như câu hỏi',
        bodyVi: 'Not only, Never, Rarely, Seldom, Hardly, No sooner, Under no circumstances. "Only after" và "Only when" cũng vậy, nhưng đảo ở vế chính.',
        examples: [
          { en: 'Never have we seen such demand.', vi: 'Chưa bao giờ chúng tôi thấy nhu cầu lớn như vậy.' },
          {
            en: 'Only after the test ended did the team publish the results.',
            vi: 'Chỉ sau khi thử nghiệm kết thúc, nhóm mới công bố kết quả.',
          },
        ],
      },
    ],
    stepsVi: [
      'Thấy "that" sau recommend, require, essential thì chọn động từ nguyên thể.',
      'Chỗ trống ở đầu câu mà không có "if": nhìn động từ phía sau. Nguyên thể thì "Should", V3 thì "Had".',
      'Thấy Not only, Seldom, Never ở đầu câu thì tìm phương án có trợ động từ đứng trước chủ ngữ.',
    ],
    questionIds: ids(LESSON7_QUESTIONS),
  },
  {
    id: 'bai-8',
    no: 8,
    section: 'reading',
    partLabel: 'Part 6',
    title: 'Chèn câu vào đoạn văn',
    goalVi: 'Chọn câu chèn bằng dấu vết nối với câu trước và câu sau, không chọn theo cảm giác.',
    blocks: [
      {
        heading: 'Ba loại dấu vết',
        table: {
          headers: ['Dấu vết', 'Cách kiểm tra'],
          rows: [
            ['this, these, such, it, they', 'Câu trước phải có thứ để từ này chỉ vào.'],
            ['however, in addition, otherwise, for example', 'Hai câu phải đúng quan hệ mà từ nối nói ra.'],
            ['Danh từ có "the" hoặc một tên riêng mới ở câu sau', 'Câu chèn thường là câu giới thiệu nó.'],
          ],
        },
      },
      {
        heading: 'Làm thử một câu',
        bodyVi:
          '"Our parking lot will be repaved next week. ______. We suggest using the garage on Elm Street."\nCâu hợp là **"It will be closed until Friday."** Từ "It" chỉ bãi xe ở câu trước, và việc đóng cửa giải thích vì sao câu sau khuyên đỗ chỗ khác.\nCâu "Our employees enjoy free parking." cũng nói về đỗ xe nhưng không nối với câu nào.',
      },
      {
        heading: 'Ba câu còn lại của đoạn',
        bodyVi:
          'Câu chia thì trong Part 6 thường phải đọc sang câu khác hoặc nhìn ngày ở đầu thư. Đừng chỉ đọc câu chứa chỗ trống như ở Part 5.',
      },
    ],
    stepsVi: [
      'Làm ba câu kia trước, để câu chèn lại sau cùng khi đã hiểu cả đoạn.',
      'Đọc câu ngay trước và ngay sau chỗ trống, đoán xem ở giữa thiếu ý gì.',
      'Loại những câu chỉ trùng chủ đề. Câu đúng phải dính với ít nhất một câu bên cạnh.',
    ],
    questionIds: ids(LESSON8_QUESTIONS),
  },
  {
    id: 'bai-9',
    no: 9,
    section: 'reading',
    partLabel: 'Part 7',
    title: 'Đoạn kép và đoạn ba: ghép dữ kiện giữa các văn bản',
    goalVi: 'Nhận ra câu nào phải đọc hai văn bản, và tìm đúng mối nối giữa chúng.',
    blocks: [
      {
        heading: 'Dấu hiệu phải đọc hai văn bản',
        bodyVi:
          '- Bốn đáp án là tên, giá hoặc ngày nằm trong một bảng, còn câu hỏi nhắc tới người viết thư.\n- Câu hỏi có "most likely", "is suggested about", "How much will ... pay".\n- Bạn tìm thấy một nửa câu trả lời rồi nhưng vẫn còn hai đáp án.',
      },
      {
        heading: 'Bốn mối nối thường gặp',
        table: {
          headers: ['Mối nối', 'Văn bản 1', 'Văn bản 2', 'Kết luận'],
          rows: [
            ['Số lượng', 'Orders over $300 ship free.', 'four chairs at $90 each', '$360, được miễn phí giao'],
            ['Ngày', 'Offer ends June 30.', 'thư viết ngày July 2', 'đã hết ưu đãi'],
            ['Điều kiện', 'Members get two guest passes.', 'I joined last week.', 'có hai vé cho khách'],
            ['Tên hoặc chức vụ', 'Contact the site manager.', 'Ana Ruiz, Site Manager', 'người cần gặp là Ana Ruiz'],
          ],
        },
      },
      {
        heading: 'Cẩn thận với con số nhìn thấy ngay',
        bodyVi:
          'Ngày hoặc giá được viết rõ trong bài thường là bẫy. Đáp án của câu đối chiếu hay cần thêm một bước tính hoặc một bước dò bảng.',
      },
    ],
    stepsVi: [
      'Đọc câu hỏi trước, gạch tên người, ngày và con số.',
      'Đọc lướt để biết mỗi văn bản là gì, ai viết cho ai.',
      'Mỗi câu đối chiếu cần chỉ ra được hai chỗ trong bài. Mới có một chỗ thì chưa chốt.',
    ],
    questionIds: ids(LESSON9_QUESTIONS),
  },
  {
    id: 'bai-10',
    no: 10,
    section: 'reading',
    partLabel: 'Part 5–6',
    title: 'Thì và thể: "since", "by the time" và câu bị động',
    goalVi: 'Dựa vào dấu hiệu thời gian và tân ngữ để chọn dạng động từ, không dịch cả câu.',
    blocks: [
      {
        heading: 'Dấu hiệu và thì đi kèm',
        table: {
          headers: ['Dấu hiệu', 'Vế chính dùng', 'Ví dụ'],
          rows: [
            ['since 2020, so far, over the past year', 'hiện tại hoàn thành', 'Costs **have fallen** since 2020.'],
            ['ago, last week, in 2019', 'quá khứ đơn', 'We **moved** two years ago.'],
            ['by the time + quá khứ đơn', 'quá khứ hoàn thành', 'He **had left** by the time I called.'],
            ['by the time + hiện tại đơn, by next May', 'tương lai hoàn thành', 'It **will have ended** by the time you arrive.'],
            ['usually, every month, twice a year', 'hiện tại đơn', 'The board **meets** every month.'],
          ],
        },
      },
      {
        heading: 'Không dùng "will" sau if, when, before, until',
        bodyVi: 'Trong mệnh đề thời gian và điều kiện nói về tương lai, động từ ở hiện tại đơn.',
        examples: [{ en: 'I will call you when the package arrives.', vi: 'Không viết "when the package will arrive".' }],
      },
      {
        heading: 'Chủ động hay bị động',
        bodyVi:
          'Nhìn sau chỗ trống. Động từ cần tân ngữ mà phía sau không có danh từ nào thì thường là bị động. Có "by + người làm" thì gần như chắc chắn.',
        examples: [
          { en: 'The invoice was sent on Monday.', vi: 'Sau "sent" không có tân ngữ, nên bị động.' },
          { en: 'She sent the invoice on Monday.', vi: 'Sau "sent" có "the invoice", nên chủ động.' },
        ],
      },
    ],
    stepsVi: [
      'Xét chủ động hay bị động trước, thường loại được hai phương án.',
      'Tìm từ chỉ thời gian ở cả hai vế, không chỉ ở gần chỗ trống.',
      'Kiểm tra chủ ngữ số ít hay số nhiều nếu còn hai phương án cùng thì.',
    ],
    questionIds: ids(LESSON10_QUESTIONS),
  },
  {
    id: 'bai-11',
    no: 11,
    section: 'reading',
    partLabel: 'Part 5–6',
    title: 'Mệnh đề quan hệ và phân từ rút gọn',
    goalVi: 'Chọn đúng who, whose, where và biết khi nào dùng V-ing, khi nào dùng V3.',
    blocks: [
      {
        heading: 'Nhìn thứ đứng sau chỗ trống',
        table: {
          headers: ['Từ', 'Chỉ', 'Đứng sau nó là'],
          rows: [
            ['who', 'người', 'động từ'],
            ['whom', 'người', 'chủ ngữ + động từ, thiếu tân ngữ'],
            ['which, that', 'vật', 'động từ, hoặc mệnh đề thiếu tân ngữ'],
            ['whose', 'người hoặc vật', 'danh từ không có a, the'],
            ['where, when', 'nơi chốn, thời gian', 'mệnh đề đã đủ ý'],
          ],
        },
        noteVi: 'Sau dấu phẩy không dùng "that".',
      },
      {
        heading: 'Rút gọn sau danh từ',
        bodyVi: 'Bỏ đại từ và "be". Danh từ làm hành động thì dùng **V-ing**, chịu hành động thì dùng **V3**.',
        examples: [
          { en: 'employees working at night', vi: 'nhân viên làm ca đêm (who work)' },
          { en: 'the form included in the package', vi: 'mẫu đơn được kèm trong gói (that is included)' },
        ],
      },
      {
        heading: 'Phân từ đứng đầu câu',
        bodyVi: 'Lấy chủ ngữ sau dấu phẩy để thử xem nó làm hay chịu hành động.',
        examples: [
          { en: 'Located near the port, the warehouse is easy to reach.', vi: 'Nhà kho được đặt gần cảng, nên dùng V3.' },
          { en: 'Using the new app, customers can track orders.', vi: 'Khách hàng là người dùng, nên dùng V-ing.' },
        ],
      },
    ],
    stepsVi: [
      'Đếm động từ chính. Câu đã có một động từ chính thì chỗ trống không thể là động từ chia.',
      'Có tân ngữ ngay sau chỗ trống thì nghiêng về V-ing, có "by", "in", "to" thì nghiêng về V3.',
      'Gặp who, whose, where thì chỉ cần nhìn từ ngay sau chỗ trống.',
    ],
    questionIds: ids(LESSON11_QUESTIONS),
  },
  {
    id: 'bai-12',
    no: 12,
    section: 'reading',
    partLabel: 'Part 7',
    title: 'Câu hỏi NOT và câu hỏi suy luận',
    goalVi: 'Làm hai loại câu tốn nhiều thời gian ở Part 7 mà không phải đọc lại cả bài.',
    blocks: [
      {
        heading: 'Câu NOT: tìm ba cái có, còn lại một cái',
        bodyVi:
          'Ba đáp án sai đều có trong bài nhưng được viết bằng từ khác. Thông tin thường nằm gần nhau, trong một đoạn hoặc một danh sách.',
        table: {
          headers: ['Trong bài', 'Trong đáp án'],
          rows: [
            ['complimentary breakfast', 'a free meal'],
            ['an on-site gym', 'exercise facilities in the building'],
            ['held every year', 'an annual event'],
            ['a five-minute walk from the station', 'near public transportation'],
          ],
        },
      },
      {
        heading: 'Câu suy luận: phải có câu làm chứng',
        bodyVi: 'Câu hỏi có "suggested", "implied", "most likely". Đáp án không được viết thẳng ra, nhưng phải chỉ được một câu trong bài chứng minh cho nó.',
        table: {
          headers: ['Bài viết', 'Suy ra được', 'Chưa đủ để kết luận'],
          rows: [
            ['We added a third delivery truck.', 'Trước đó có hai xe.', 'Công ty đang có lãi.'],
            ['As in previous years, lunch is provided.', 'Sự kiện đã từng được tổ chức.', 'Năm nay đông hơn.'],
            ['This offer is for returning customers.', 'Khách mới không được dùng.', 'Ưu đãi sắp hết hạn.'],
          ],
        },
      },
    ],
    stepsVi: [
      'Câu NOT: đọc bốn đáp án trước, rồi quét bài và gạch từng cái tìm thấy.',
      'Câu suy luận: với mỗi đáp án, tự hỏi câu nào trong bài chứng minh. Không có thì loại.',
      'Quá 90 giây chưa ra thì chọn một đáp án, gắn cờ và đi tiếp.',
    ],
    questionIds: ids(LESSON12_QUESTIONS),
  },
];

export const LESSON_QUESTIONS: Question[] = [
  ...LESSON1_QUESTIONS,
  ...LESSON2_QUESTIONS,
  ...LESSON3_QUESTIONS,
  ...LESSON4_QUESTIONS,
  ...LESSON5_QUESTIONS,
  ...LESSON6_QUESTIONS,
  ...LESSON7_QUESTIONS,
  ...LESSON8_QUESTIONS,
  ...LESSON9_QUESTIONS,
  ...LESSON10_QUESTIONS,
  ...LESSON11_QUESTIONS,
  ...LESSON12_QUESTIONS,
];

export const LESSON_GROUPS: QuestionGroup[] = [
  ...LESSON3_GROUPS,
  ...LESSON4_GROUPS,
  ...LESSON8_GROUPS,
  ...LESSON9_GROUPS,
  ...LESSON12_GROUPS,
];

export function getLesson(id: string | undefined): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
