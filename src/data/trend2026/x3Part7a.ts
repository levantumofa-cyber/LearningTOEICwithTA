import { INSERT_POSITIONS, merge, reading } from './builders';
import { X3 } from './x3Meta';

// PART 7 — Đoạn đơn, Câu 147–175 (10 bài: 2+2+2+2+3+3+3+4+4+4).
// Nhiều câu paraphrase và suy luận, 2 câu chèn vị trí, 1 câu từ đồng nghĩa, chat 4 người có câu hàm ý.
export const X3_PART7_SINGLE = merge(
  reading(X3, 7, {
    first: 147,
    title: 'Đoạn đơn Part 7 (Câu 147–148): Phiếu giảm giá rửa xe',
    docs: [
      {
        type: 'Advertisement',
        title: 'Sparkle Auto Wash — Winter Special',
        paragraphs: [
          'Protect your car from road salt this winter! Bring this coupon to any Sparkle Auto Wash location and get our Deluxe Wash, including underbody cleaning and wax, for just $14 (regular price $22).',
          'Valid Monday through Thursday until February 28. One coupon per vehicle per visit. Not valid with other offers. Members of our Unlimited Wash Club already receive this service at no extra cost.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is suggested about road salt?',
        opts: ['It is sold at Sparkle Auto Wash.', 'It can harm cars.', 'It is used only in February.', 'It is removed by wax.'],
        ok: 1,
        vi: '"Protect your car from road salt" → muối rải đường có thể gây hại cho xe.',
        trap: 'Inference',
        note: 'Không nói muối được bán hay chỉ dùng tháng 2.',
      },
      {
        q: 'When can the coupon be used?',
        opts: ['On a Saturday in January', 'On a Tuesday in February', 'On any day in March', 'On a Sunday in February'],
        ok: 1,
        vi: 'Hiệu lực thứ Hai đến thứ Năm, tới 28/2 → thứ Ba trong tháng 2.',
        trap: 'Paraphrase',
        note: 'Phải kết hợp cả hai điều kiện: ngày trong tuần và hạn cuối.',
      },
    ],
  }),
  reading(X3, 7, {
    first: 149,
    title: 'Đoạn đơn Part 7 (Câu 149–150): Tin nhắn về buổi thuyết trình với khách hàng',
    docs: [
      {
        type: 'Text Chain',
        title: 'Text messages',
        paragraphs: [
          'Hannah Cho (8:12 A.M.): Are you on your way? The client presentation starts at nine.',
          'Ravi Menon (8:14 A.M.): Stuck on the train. There’s a signal problem near Central Station.',
          'Hannah Cho (8:15 A.M.): Oh no. You have the final version of the slides, right?',
          'Ravi Menon (8:16 A.M.): I just uploaded them to our shared folder. You could start with the market overview, and I’ll take over when I get there.',
          'Hannah Cho (8:17 A.M.): That works.',
        ],
      },
    ],
    qs: [
      {
        q: 'Why is Mr. Menon late?',
        opts: ['He missed his train.', 'His train is delayed.', 'He forgot the slides.', 'He went to the wrong office.'],
        ok: 1,
        vi: '"Stuck on the train. There’s a signal problem" → tàu bị chậm.',
        trap: 'Paraphrase',
        note: 'Anh ấy đang ở trên tàu nên không phải lỡ tàu.',
      },
      {
        q: 'At 8:17 A.M., what does Ms. Cho mean when she writes, “That works”?',
        opts: ['She agrees to begin the presentation.', 'She has fixed a computer problem.', 'She thinks the slides are well designed.', 'She will meet Mr. Menon at the station.'],
        ok: 0,
        vi: 'Đáp lại đề nghị "You could start with the market overview" → cô ấy đồng ý mở đầu phần trình bày.',
        trap: 'Inference',
        note: '"That works" = "Được đấy / Ổn" — luôn xét câu ngay trước.',
      },
    ],
  }),
  reading(X3, 7, {
    first: 151,
    title: 'Đoạn đơn Part 7 (Câu 151–152): Thông báo về thẻ hội viên bảo tàng',
    docs: [
      {
        type: 'Notice',
        title: 'Become a Member of the Carver Art Museum',
        paragraphs: [
          'Members enjoy free admission all year, invitations to exhibition previews, and a 15 percent discount at the museum café and shop. Individual memberships cost $60 per year, and family memberships, which cover two adults and up to three children, cost $110.',
          'Starting March 1, members will also be able to bring one guest free of charge on their first visit each month. Memberships can be purchased at the ticket desk or on our Web site.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is NOT mentioned as a benefit of membership?',
        opts: ['Free admission', 'Discounts at the café', 'Free parking', 'Invitations to previews'],
        ok: 2,
        vi: 'Thông báo nêu vào cửa miễn phí, giảm giá quán cà phê, thư mời xem trước — không có đỗ xe miễn phí.',
        trap: 'NOT / Detail',
        note: 'Câu NOT: đối chiếu từng phương án, loại ý có trong bài.',
      },
      {
        q: 'What will change on March 1?',
        opts: ['Membership prices will rise.', 'Members may bring a guest for free once a month.', 'The museum café will open.', 'Family memberships will cover more children.'],
        ok: 1,
        vi: '"members will also be able to bring one guest free of charge on their first visit each month".',
        trap: 'Paraphrase',
        note: '"first visit each month" = "once a month".',
      },
    ],
  }),
  reading(X3, 7, {
    first: 153,
    title: 'Đoạn đơn Part 7 (Câu 153–154): Hóa đơn dịch vụ ăn uống',
    docs: [
      {
        type: 'Invoice',
        title: 'Golden Fork Catering — Invoice #3307',
        meta: ['Client: Ridgeway Consulting', 'Event date: March 12', 'Invoice date: March 13'],
        paragraphs: [
          'Lunch buffet (35 guests × $18) — $630',
          'Coffee and tea service — $70',
          'Delivery and setup — $40',
          'Less deposit paid on March 2 — ($200)',
          'Amount due: $540. Payment is due within 14 days. A 2% discount applies if payment is received within 7 days.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is indicated about Ridgeway Consulting?',
        opts: ['It paid part of the cost in advance.', 'It ordered dinner for 35 people.', 'It canceled the coffee service.', 'It picked up the food itself.'],
        ok: 0,
        vi: '"Less deposit paid on March 2 — ($200)" → đã trả trước một phần (tiền cọc).',
        trap: 'Paraphrase',
        note: 'Đơn là "lunch buffet", có phí giao hàng nên không tự đến lấy.',
      },
      {
        q: 'How can Ridgeway Consulting receive a discount?',
        opts: ['By ordering for more guests', 'By paying within one week', 'By using a coupon', 'By paying in cash'],
        ok: 1,
        vi: '"A 2% discount applies if payment is received within 7 days" → trả trong 1 tuần.',
        trap: 'Paraphrase',
        note: '"7 days" = "one week"; "14 days" là hạn thanh toán thông thường.',
      },
    ],
  }),
  reading(X3, 7, {
    first: 155,
    title: 'Đoạn đơn Part 7 (Câu 155–157): E-mail mời diễn giả hội nghị',
    docs: [
      {
        type: 'Email',
        title: 'Invitation to Speak',
        meta: ['From: Olivia Grant, Northwest Retail Conference', 'To: Dr. Hiro Tanaka', 'Date: January 15'],
        paragraphs: [
          'Dear Dr. Tanaka,',
          'I am writing on behalf of the organizing committee of the Northwest Retail Conference, which will take place in Portland on May 14 and 15. Having read your recent article on how small stores can use customer data, we would be honored if you would give the opening talk on May 14.',
          'The talk would last 45 minutes, followed by 15 minutes of questions. We will cover your travel expenses and two nights at the Riverfront Hotel, where the conference is being held, and we offer a speaker’s fee of $1,500.',
          'Please let me know by February 1 whether you are able to accept. I would be happy to arrange a call to discuss the details.',
          'Best regards,',
          'Olivia Grant',
        ],
      },
    ],
    qs: [
      {
        q: 'Why did Ms. Grant contact Dr. Tanaka?',
        opts: ['To request an article', 'To invite him to give a talk', 'To ask him to join a committee', 'To confirm a hotel reservation'],
        ok: 1,
        vi: '"we would be honored if you would give the opening talk".',
        trap: 'Paraphrase',
        note: 'Bài báo của ông là lý do được mời, không phải yêu cầu viết bài.',
      },
      {
        q: 'What is suggested about Dr. Tanaka?',
        opts: ['He lives in Portland.', 'He has written about retail businesses.', 'He has spoken at the conference before.', 'He owns a small store.'],
        ok: 1,
        vi: '"your recent article on how small stores can use customer data" → ông từng viết về kinh doanh bán lẻ.',
        trap: 'Inference',
        note: 'Không có thông tin ông sống ở Portland hay từng phát biểu trước đây.',
      },
      {
        q: 'What is NOT offered to Dr. Tanaka?',
        opts: ['A fee for speaking', 'Hotel accommodation', 'Payment for travel', 'A free conference dinner'],
        ok: 3,
        vi: 'Thư có thù lao $1,500, 2 đêm khách sạn, chi phí đi lại — không nhắc đến bữa tối.',
        trap: 'NOT / Detail',
        note: '"cover your travel expenses" = "payment for travel".',
      },
    ],
  }),
  reading(X3, 7, {
    first: 158,
    title: 'Đoạn đơn Part 7 (Câu 158–160): Bài báo về nhà máy tự động hóa (có câu chèn vị trí)',
    docs: [
      {
        type: 'Article',
        title: 'Marlow Foods Invests in Automated Packing Line',
        meta: ['Eastfield Business News | April 3'],
        paragraphs: [
          'EASTFIELD — Marlow Foods, maker of frozen meals and snacks, has completed a $12 million upgrade at its Eastfield plant. [1] The new automated packing line can fill and seal 300 boxes per minute, nearly twice as many as the old equipment.',
          'Plant manager Teresa Vance said the upgrade will not lead to job cuts. Instead, about 40 packing workers are being retrained to operate and maintain the new machines. [2] “Our employees know our products better than anyone,” Vance said.',
          'The company also expects the new line to reduce packaging waste by 15 percent. [3] The machines measure each portion precisely, so smaller boxes can be used.',
          'Marlow Foods plans to install similar equipment at its plant in Brayton next year. [4]',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the article mainly about?',
        opts: ['A company’s new equipment', 'The opening of a restaurant', 'A decline in frozen food sales', 'A shortage of factory workers'],
        ok: 0,
        vi: 'Bài báo nói về dây chuyền đóng gói tự động mới của Marlow Foods.',
        trap: 'Paraphrase',
        note: '"automated packing line" = "new equipment".',
      },
      {
        q: 'According to Ms. Vance, what will happen to the packing workers?',
        opts: ['They will be laid off.', 'They will receive new training.', 'They will move to Brayton.', 'They will work fewer hours.'],
        ok: 1,
        vi: '"about 40 packing workers are being retrained".',
        trap: 'Paraphrase',
        note: '"retrained" = "receive new training"; câu trước khẳng định không cắt giảm việc làm.',
      },
      {
        q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “The training program will take about three months to complete.”',
        opts: INSERT_POSITIONS,
        ok: 1,
        vi: '"The training program" phải đi ngay sau câu nhắc tới việc đào tạo lại 40 công nhân ("are being retrained") → vị trí [2].',
        trap: 'Sentence Insertion',
        note: 'Mạo từ "The" + danh từ đã được nhắc ý trước đó là manh mối; vị trí [1] và [3] nói về máy móc và rác thải bao bì.',
        vocab: [['retrain', 'đào tạo lại']],
      },
    ],
  }),
  reading(X3, 7, {
    first: 161,
    title: 'Đoạn đơn Part 7 (Câu 161–163): Bản ghi nhớ về chương trình tái chế',
    docs: [
      {
        type: 'Memo',
        title: 'New Recycling Program',
        meta: ['To: All Employees', 'From: Facilities Department', 'Date: March 3'],
        paragraphs: [
          'Beginning Monday, March 10, our building will introduce a new recycling program. The single trash can at each desk will be replaced with recycling stations on every floor, located next to the elevators and in the kitchens.',
          'Each station has separate bins for paper, plastic and metal containers, and food waste. Please empty any liquids from bottles before recycling them. Batteries and ink cartridges should not be placed in any bin; instead, take them to the collection box in the mailroom.',
          'The facilities team will hold short information sessions in the third-floor lounge on March 7 at 10:00 A.M. and 3:00 P.M. Questions can also be sent to facilities@corbellgroup.com.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the purpose of the memo?',
        opts: ['To announce a change in waste disposal', 'To introduce new office furniture', 'To report a problem with the elevators', 'To request volunteers for a cleanup'],
        ok: 0,
        vi: 'Bản ghi nhớ giới thiệu chương trình tái chế mới thay cho thùng rác ở mỗi bàn.',
        trap: 'Paraphrase',
        note: 'Thang máy chỉ là vị trí đặt trạm tái chế.',
      },
      {
        q: 'Where should employees take used ink cartridges?',
        opts: ['To the kitchen', 'To the mailroom', 'To the third-floor lounge', 'To a recycling station'],
        ok: 1,
        vi: '"take them to the collection box in the mailroom".',
        trap: 'Distractor Detail',
        note: 'Hộp mực và pin không bỏ vào bất kỳ thùng nào ở trạm tái chế.',
      },
      {
        q: 'What is NOT a type of bin at the recycling stations?',
        opts: ['Paper', 'Glass', 'Food waste', 'Plastic and metal containers'],
        ok: 1,
        vi: 'Các thùng gồm giấy, nhựa và kim loại, rác thực phẩm — không có thủy tinh.',
        trap: 'NOT / Detail',
        note: 'Đọc kỹ danh sách liệt kê, chú ý cụm "plastic and metal containers" là một thùng.',
      },
    ],
  }),
  reading(X3, 7, {
    first: 164,
    title: 'Đoạn đơn Part 7 (Câu 164–167): Trang web về quy định hành lý của hãng bay',
    docs: [
      {
        type: 'Webpage',
        title: 'Aerolink Airlines — Baggage Policy',
        paragraphs: [
          'Carry-on bags: Each passenger may bring one carry-on bag (maximum 7 kg) and one personal item, such as a laptop bag or purse. Carry-on bags must fit in the overhead bin.',
          'Checked bags: Economy Saver fares do not include checked bags. Economy Standard fares include one checked bag up to 23 kg, and Business fares include two. Additional bags cost $45 each when added online at least 24 hours before departure, or $70 at the airport.',
          'Overweight bags: Bags between 23 and 32 kg are subject to a $60 fee. Bags over 32 kg will not be accepted and must be shipped as cargo.',
          'Sports equipment, such as golf clubs and skis, may be checked in place of a regular bag at no extra charge, provided it meets the weight limits above.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is true about Economy Saver fares?',
        opts: ['They include one checked bag.', 'They do not include any checked bags.', 'They allow two carry-on bags.', 'They include free seat selection.'],
        ok: 1,
        vi: '"Economy Saver fares do not include checked bags."',
        trap: 'Distractor Detail',
        note: 'Mỗi khách đều chỉ được 1 túi xách tay + 1 vật dụng cá nhân.',
      },
      {
        q: 'How can passengers pay less for an additional bag?',
        opts: ['By choosing a Business fare', 'By adding it online in advance', 'By paying at the airport', 'By shipping it as cargo'],
        ok: 1,
        vi: '$45 nếu thêm trực tuyến trước ít nhất 24 giờ, so với $70 tại sân bay.',
        trap: 'Inference',
        note: 'Phải so sánh hai mức giá trong cùng câu.',
      },
      {
        q: 'The word “subject” in paragraph 3, line 1, is closest in meaning to',
        opts: ['liable', 'topic', 'loyal', 'opposed'],
        ok: 0,
        vi: '"be subject to a fee" = phải chịu một khoản phí → "liable".',
        trap: 'Paraphrase',
        note: '"subject" thường nghĩa là "chủ đề", nhưng trong cụm "subject to" là "phải chịu".',
      },
      {
        q: 'What is indicated about golf clubs?',
        opts: ['They must be shipped as cargo.', 'They are always charged a $60 fee.', 'They can replace a regular checked bag.', 'They are not allowed on Aerolink flights.'],
        ok: 2,
        vi: '"may be checked in place of a regular bag at no extra charge".',
        trap: 'Paraphrase',
        note: '"in place of" = "replace".',
      },
    ],
  }),
  reading(X3, 7, {
    first: 168,
    title: 'Đoạn đơn Part 7 (Câu 168–171): Trò chuyện trực tuyến về sự kiện ra mắt sản phẩm',
    docs: [
      {
        type: 'Text Chain',
        title: 'Online chat discussion',
        paragraphs: [
          'Martin Ross [2:01 P.M.]: Quick update on the launch event for the new smartwatch. The venue just told me the stage lighting won’t be installed until the morning of the event.',
          'Yuna Seo [2:03 P.M.]: That’s cutting it close. The rehearsal was planned for the night before.',
          'Martin Ross [2:04 P.M.]: Exactly. They suggested we rehearse at 8 A.M. on the day itself.',
          'Diego Alvarez [2:06 P.M.]: The doors open at noon, so that leaves four hours. That should be enough if the slides and videos are ready.',
          'Lena Hoffmann [2:07 P.M.]: The videos are done. I’m still waiting for the final product photos from the design team.',
          'Yuna Seo [2:09 P.M.]: I’ll call them. They promised the photos by Tuesday.',
          'Diego Alvarez [2:10 P.M.]: Also, should we tell the press about the time change for the rehearsal? A few reporters wanted to watch it.',
          'Martin Ross [2:11 P.M.]: Good point. I’ll e-mail them this afternoon.',
        ],
      },
    ],
    qs: [
      {
        q: 'What problem does Mr. Ross mention?',
        opts: ['A venue has been double-booked.', 'Some equipment will be installed late.', 'A product has been delayed.', 'Some reporters canceled.'],
        ok: 1,
        vi: '"the stage lighting won’t be installed until the morning of the event".',
        trap: 'Paraphrase',
        note: '"stage lighting" = "some equipment".',
      },
      {
        q: 'At 2:03 P.M., what does Ms. Seo most likely mean when she writes, “That’s cutting it close”?',
        opts: ['The schedule leaves very little time.', 'The venue is too small.', 'The lighting is too expensive.', 'The event should be canceled.'],
        ok: 0,
        vi: '"cutting it close" = sát giờ, gần như không kịp → lịch còn rất ít thời gian.',
        trap: 'Inference',
        note: 'Câu sau "The rehearsal was planned for the night before" giải thích vì sao sát giờ.',
      },
      {
        q: 'What is Ms. Hoffmann waiting for?',
        opts: ['Stage lighting', 'Product photos', 'A rehearsal schedule', 'A list of reporters'],
        ok: 1,
        vi: '"I’m still waiting for the final product photos from the design team."',
        trap: 'Distractor Detail',
        note: 'Video đã xong.',
      },
      {
        q: 'What will Mr. Ross do this afternoon?',
        opts: ['Call the design team', 'Visit the venue', 'Contact some journalists', 'Edit some videos'],
        ok: 2,
        vi: 'Diego hỏi có báo cho báo chí không → "I’ll e-mail them this afternoon."',
        trap: 'Paraphrase',
        note: '"them" = "the press" = "journalists". Việc gọi nhóm thiết kế là của Yuna.',
      },
    ],
  }),
  reading(X3, 7, {
    first: 172,
    title: 'Đoạn đơn Part 7 (Câu 172–175): Bài báo chân dung chủ doanh nghiệp (có câu chèn vị trí)',
    docs: [
      {
        type: 'Article',
        title: 'From Garage to Global: The Story of Petra Lind',
        meta: ['Startup Monthly | March issue'],
        paragraphs: [
          'Ten years ago, Petra Lind was repairing used bicycles in her parents’ garage. Today, her company, Lind Cycles, sells lightweight folding bikes in 18 countries. [1]',
          'Lind says her big break came in 2019, when a well-known travel blogger posted a video of himself riding one of her bikes through Tokyo. [2] Orders tripled within a month, and she moved production to a small factory outside Gothenburg.',
          'Unlike many competitors, Lind Cycles still assembles every bike by hand. “It takes longer, but it lets us check each frame carefully,” Lind explained. [3] The company offers a lifetime warranty on all frames.',
          'This spring, the company will introduce its first electric model. [4] Lind admits the market is crowded but believes her focus on quality will help the bike stand out.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the article mainly about?',
        opts: ['The growth of a business', 'A cycling competition', 'Travel in Tokyo', 'A new factory regulation'],
        ok: 0,
        vi: 'Bài viết kể quá trình Lind Cycles phát triển từ gara thành công ty toàn cầu.',
        trap: 'Paraphrase',
        note: 'Tokyo chỉ là chi tiết trong video của blogger.',
      },
      {
        q: 'What happened in 2019?',
        opts: ['Ms. Lind opened a store in Tokyo.', 'A video increased demand for the bikes.', 'Lind Cycles introduced an electric bike.', 'Ms. Lind sold her company.'],
        ok: 1,
        vi: 'Blogger đăng video đi xe của Lind → "Orders tripled within a month".',
        trap: 'Paraphrase',
        note: '"Orders tripled" → nhu cầu tăng.',
      },
      {
        q: 'What is indicated about Lind Cycles’ bikes?',
        opts: ['They are assembled by hand.', 'They are the cheapest on the market.', 'They are made in Tokyo.', 'They have a two-year warranty.'],
        ok: 0,
        vi: '"Lind Cycles still assembles every bike by hand."',
        trap: 'Distractor Detail',
        note: 'Bảo hành khung là trọn đời, không phải 2 năm.',
      },
      {
        q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “It will have a range of 60 kilometers on a single charge.”',
        opts: INSERT_POSITIONS,
        ok: 3,
        vi: '"It ... a single charge" chỉ chiếc xe điện → đặt ngay sau câu giới thiệu "its first electric model" → vị trí [4].',
        trap: 'Sentence Insertion',
        note: 'Đại từ "It" + "charge" (sạc pin) chỉ hợp với mẫu xe điện.',
      },
    ],
  }),
);
