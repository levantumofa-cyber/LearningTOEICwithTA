import { INSERT_POSITIONS, merge, reading } from './builders';
import { X2 } from './x2Meta';

// PART 7 — Đoạn đơn, Câu 147–175 (10 bài: 2+2+2+2+3+3+3+4+4+4).
// Theo review cuối 2026: chính sách công tác phí, giao nhận hàng, chat nhiều người có câu hàm ý,
// 2 câu chèn vị trí [1]–[4], câu từ đồng nghĩa và câu NOT.
export const X2_PART7_SINGLE = merge(
  reading(X2, 7, {
    first: 147,
    title: 'Đoạn đơn Part 7 (Câu 147–148): Tin nhắn giao hàng',
    docs: [
      {
        type: 'Text Chain',
        title: 'Text messages',
        paragraphs: [
          'Luis Ortega (10:42 A.M.): Hi, this is Luis from QuickRoute Couriers. I’m outside your building with six boxes of printer paper, but the front entrance is locked.',
          'Mei Lin (10:44 A.M.): Sorry about that! The lobby is closed today for floor cleaning. Could you drive around to the loading area on Pine Street?',
          'Luis Ortega (10:45 A.M.): Sure. Will someone be there to sign for the delivery?',
          'Mei Lin (10:46 A.M.): Yes, I’ll come down myself. Give me five minutes.',
        ],
      },
    ],
    qs: [
      {
        q: 'Why is the front entrance locked?',
        opts: ['The building is closed for a holiday.', 'The lobby floor is being cleaned.', 'A security system is being installed.', 'Deliveries are not allowed in the morning.'],
        ok: 1,
        vi: '"The lobby is closed today for floor cleaning."',
        trap: 'Paraphrase',
        note: 'Không nhắc đến ngày lễ hay hệ thống an ninh.',
      },
      {
        q: 'At 10:46 A.M., what does Ms. Lin mean when she writes, “Give me five minutes”?',
        opts: ['She needs time to find a document.', 'She will meet Mr. Ortega shortly.', 'She wants the delivery to be delayed.', 'She is busy with another task.'],
        ok: 1,
        vi: 'Cô ấy vừa nói "I’ll come down myself" → "5 phút nữa" là thời gian cô xuống gặp và ký nhận.',
        trap: 'Inference',
        note: 'Câu hàm ý phải đọc trong ngữ cảnh câu ngay trước nó.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 149,
    title: 'Đoạn đơn Part 7 (Câu 149–150): Thông báo đóng cửa bãi đỗ xe',
    docs: [
      {
        type: 'Notice',
        title: 'Parking Garage Maintenance',
        meta: ['Riverside Office Park'],
        paragraphs: [
          'Levels 1 and 2 of the Riverside parking garage will be closed from December 27 to December 30 while the concrete floors are resealed. Level 3 will remain open but has limited space.',
          'During this time, tenants may park free of charge in the Fairview Mall lot on Oak Avenue. A shuttle bus will run between the mall and the office park every fifteen minutes from 7:00 A.M. to 7:00 P.M. Please display your Riverside parking permit on your dashboard while parked at the mall.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the purpose of the notice?',
        opts: ['To announce a temporary closure', 'To introduce new parking fees', 'To advertise a shopping mall', 'To change the office park’s hours'],
        ok: 0,
        vi: 'Thông báo hai tầng bãi đỗ đóng từ 27 đến 30/12 để bảo trì → đóng cửa tạm thời.',
        trap: 'Paraphrase',
        note: 'Đỗ xe ở trung tâm thương mại là miễn phí, không có phí mới.',
      },
      {
        q: 'What are tenants asked to do?',
        opts: ['Use Level 3 only', 'Arrive before 7:00 A.M.', 'Show their parking permits', 'Buy shuttle tickets'],
        ok: 2,
        vi: '"Please display your Riverside parking permit on your dashboard" → để thẻ đỗ xe ở nơi dễ thấy.',
        trap: 'Paraphrase',
        note: '"display" = "show". Xe buýt đưa đón không cần mua vé.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 151,
    title: 'Đoạn đơn Part 7 (Câu 151–152): Quảng cáo giảm giá thiết bị văn phòng',
    docs: [
      {
        type: 'Advertisement',
        title: 'OfficeHub Year-End Clearance',
        paragraphs: [
          'Get ready for the new year with savings of up to 50% on printers, monitors, and ergonomic chairs at all OfficeHub locations. Sale runs December 26 through January 4.',
          'Business customers who spend more than $500 in a single purchase will receive free next-day delivery and a one-year extended warranty on all electronics. Sign up for an OfficeHub Business Account at the checkout counter or online to receive an extra 5% off.',
          'Sale prices do not apply to items already discounted or to online orders placed before December 26.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is offered to customers who spend more than $500?',
        opts: ['A free office chair', 'Free installation', 'An extended warranty', 'A gift card'],
        ok: 2,
        vi: '"free next-day delivery and a one-year extended warranty on all electronics".',
        trap: 'Distractor Detail',
        note: 'Ghế công thái học chỉ là mặt hàng được giảm giá, không tặng miễn phí.',
      },
      {
        q: 'What is NOT mentioned about the sale?',
        opts: ['When it ends', 'Which products are included', 'How to get an additional discount', 'Which store has the most stock'],
        ok: 3,
        vi: 'Quảng cáo có ngày kết thúc (January 4), sản phẩm (printers, monitors, chairs), cách giảm thêm 5% — không nói cửa hàng nào nhiều hàng nhất.',
        trap: 'NOT / Detail',
        note: 'Câu NOT: dò từng phương án vào bài, loại những ý có xuất hiện.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 153,
    title: 'Đoạn đơn Part 7 (Câu 153–154): E-mail xác nhận đặt phòng đào tạo',
    docs: [
      {
        type: 'Email',
        title: 'Room Booking Confirmation',
        meta: ['From: bookings@centralworkspace.com', 'To: Nadia Kerr', 'Date: January 6'],
        paragraphs: [
          'Dear Ms. Kerr,',
          'This e-mail confirms your reservation of the Maple Room at Central Workspace on Tuesday, January 20, from 9:00 A.M. to 4:00 P.M., for a group of 18 people. The room includes a projector, a whiteboard, and high-speed Internet.',
          'As requested, we have added a coffee and tea service for the morning. If you would also like lunch delivered, please let us know by January 15. Changes to the number of guests can be made free of charge up to 48 hours before your booking.',
          'We look forward to welcoming your team.',
        ],
      },
    ],
    qs: [
      {
        q: 'What has Ms. Kerr already requested?',
        opts: ['Lunch delivery', 'A beverage service', 'A larger room', 'Extra parking spaces'],
        ok: 1,
        vi: '"As requested, we have added a coffee and tea service" → dịch vụ đồ uống.',
        trap: 'Paraphrase',
        note: 'Bữa trưa thì CHƯA đặt — cô ấy cần báo trước 15/1 nếu muốn.',
      },
      {
        q: 'What is indicated about changes to the number of guests?',
        opts: ['They must be made in writing no later than January 15.', 'They require an additional fee.', 'They can be made at no cost up to two days before.', 'They are not allowed.'],
        ok: 2,
        vi: '"free of charge up to 48 hours before your booking" → miễn phí nếu đổi trước 2 ngày.',
        trap: 'Paraphrase',
        note: '"48 hours" = "two days"; ngày 15/1 là hạn cho bữa trưa.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 155,
    title: 'Đoạn đơn Part 7 (Câu 155–157): Bản ghi nhớ về ứng dụng báo cáo chi phí',
    docs: [
      {
        type: 'Memo',
        title: 'New Expense Reporting App',
        meta: ['To: All Staff', 'From: Peter Novak, Finance Department', 'Date: December 2'],
        paragraphs: [
          'Beginning January 5, all business expenses must be submitted through SnapClaim, our new mobile app. Paper expense forms will no longer be accepted after December 31.',
          'With SnapClaim, you simply photograph each receipt, and the app records the date, the vendor, and the amount. Claims are sent directly to your manager for approval, and approved amounts will be paid with your next salary rather than by check.',
          'Training sessions will be held in Conference Room 3 on December 15 and 17. Each session lasts 45 minutes. A recording will be available on the intranet for employees who cannot attend.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the main purpose of the memo?',
        opts: ['To explain a new procedure', 'To announce a salary increase', 'To request receipts from last year', 'To introduce a new manager'],
        ok: 0,
        vi: 'Bản ghi nhớ giới thiệu cách nộp chi phí mới qua ứng dụng SnapClaim.',
        trap: 'Paraphrase',
        note: '"paid with your next salary" chỉ là cách thanh toán, không phải tăng lương.',
      },
      {
        q: 'What will happen after December 31?',
        opts: ['Training sessions will begin.', 'Paper forms will not be accepted.', 'Managers will be replaced.', 'Checks will be mailed to employees.'],
        ok: 1,
        vi: '"Paper expense forms will no longer be accepted after December 31."',
        trap: 'Paraphrase',
        note: 'Đào tạo diễn ra ngày 15 và 17/12 — trước 31/12.',
      },
      {
        q: 'What is NOT recorded automatically by the app?',
        opts: ['The date of a purchase', 'The name of a vendor', 'The amount spent', 'The purpose of a trip'],
        ok: 3,
        vi: 'Ứng dụng ghi "the date, the vendor, and the amount" — không có mục đích chuyến đi.',
        trap: 'NOT / Detail',
        note: '"vendor" = "the name of a vendor" (nhà cung cấp/cửa hàng).',
      },
    ],
  }),
  reading(X2, 7, {
    first: 158,
    title: 'Đoạn đơn Part 7 (Câu 158–160): Bài báo về chuỗi siêu thị mở kho mới (có câu chèn vị trí)',
    docs: [
      {
        type: 'Article',
        title: 'Greenleaf Grocers to Open Regional Distribution Center',
        meta: ['Midland Business Weekly | November 24'],
        paragraphs: [
          'MIDLAND — Greenleaf Grocers announced on Monday that it will open a regional distribution center on the east side of Midland next spring. [1] The 20,000-square-meter facility will supply fresh produce to the chain’s 45 stores across three states.',
          'Currently, most of Greenleaf’s produce travels more than 600 kilometers from a warehouse in Carlton. [2] Chief executive Dana Whitfield said the new center will cut delivery times by nearly a day, meaning fruit and vegetables will reach shelves fresher.',
          'The project is expected to create about 220 jobs, including drivers, warehouse staff, and quality inspectors. [3] Applications will be accepted through the company’s Web site starting in February.',
          'Some local business owners have welcomed the news. [4] “More jobs means more customers for everyone in the area,” said Ray Mendez, who runs a café near the site.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the article mainly about?',
        opts: ['A grocery chain’s new facility', 'The closing of a warehouse in Carlton', 'A shortage of fresh produce', 'A new café in Midland'],
        ok: 0,
        vi: 'Bài báo nói về trung tâm phân phối mới của Greenleaf Grocers.',
        trap: 'Paraphrase',
        note: 'Kho Carlton chỉ được nhắc để so sánh, không nói sẽ đóng cửa.',
      },
      {
        q: 'According to Ms. Whitfield, what is one benefit of the new center?',
        opts: ['Lower prices', 'Shorter delivery times', 'More store locations', 'A wider variety of products'],
        ok: 1,
        vi: '"the new center will cut delivery times by nearly a day".',
        trap: 'Paraphrase',
        note: '"cut delivery times" = "shorter delivery times".',
      },
      {
        q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Training for these positions will be provided on site.”',
        opts: INSERT_POSITIONS,
        ok: 2,
        vi: '"these positions" phải đi ngay sau câu liệt kê các vị trí việc làm (drivers, warehouse staff, quality inspectors) → vị trí [3].',
        trap: 'Sentence Insertion',
        note: 'Tính từ chỉ định "these" là manh mối: danh từ được nhắc tới ngay câu trước.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 161,
    title: 'Đoạn đơn Part 7 (Câu 161–163): Tin tuyển dụng điều phối viên nhân sự',
    docs: [
      {
        type: 'Webpage',
        title: 'Careers at Altura Engineering — HR Coordinator',
        meta: ['Location: Altura Engineering, Denver office (hybrid)'],
        paragraphs: [
          'Altura Engineering is seeking an HR Coordinator to support our growing team of 300 employees. The successful candidate will schedule interviews, prepare employment contracts, and help organize our annual performance appraisal process.',
          'Requirements: at least two years of experience in human resources or office administration; strong communication skills; experience with payroll software is preferred but not required.',
          'This is a hybrid position. Employees work in our Denver office on Tuesdays, Wednesdays, and Thursdays, and from home on other days. To apply, upload your résumé and a cover letter by January 16. Interviews will be held during the last week of January.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is one responsibility of the position?',
        opts: ['Designing buildings', 'Preparing contracts', 'Managing payroll accounts', 'Training engineers'],
        ok: 1,
        vi: '"prepare employment contracts" là một nhiệm vụ.',
        trap: 'Paraphrase',
        note: 'Phần mềm tính lương chỉ là "preferred" (ưu tiên), không phải nhiệm vụ.',
      },
      {
        q: 'What is indicated about experience with payroll software?',
        opts: ['It is required.', 'It is desirable but optional.', 'It will be taught during training.', 'It is needed for a promotion.'],
        ok: 1,
        vi: '"preferred but not required" → là lợi thế nhưng không bắt buộc.',
        trap: 'Paraphrase',
        note: 'Câu này kiểm tra paraphrase "preferred" = "desirable".',
      },
      {
        q: 'How many days per week does the employee work in the office?',
        opts: ['Two', 'Three', 'Four', 'Five'],
        ok: 1,
        vi: 'Thứ Ba, Tư, Năm → 3 ngày ở văn phòng.',
        trap: 'Inference',
        note: 'Bài không ghi số, phải đếm các ngày được liệt kê.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 164,
    title: 'Đoạn đơn Part 7 (Câu 164–167): Thư phản hồi khiếu nại của khách hàng',
    docs: [
      {
        type: 'Email',
        title: 'Re: Damaged Order #58214',
        meta: ['From: Customer Care, Northfield Kitchens', 'To: Helen Brooks', 'Date: November 28'],
        paragraphs: [
          'Dear Ms. Brooks,',
          'Thank you for contacting us about your recent order. We are sorry to learn that two of the six dinner plates in your Harbor Collection set arrived broken. We understand how disappointing this must be, especially since you ordered the set as a gift.',
          'We have already shipped two replacement plates by express delivery at no charge. They should reach you by December 2. There is no need to return the damaged plates; please dispose of them safely.',
          'To prevent similar problems, we have begun working with a new packaging supplier that uses thicker protective materials. As a token of our appreciation for your patience, we have also added a $20 credit to your account, which you can use on any future purchase.',
          'Sincerely,',
          'Martin Cole, Customer Care Manager',
        ],
      },
    ],
    qs: [
      {
        q: 'Why did Ms. Brooks contact Northfield Kitchens?',
        opts: ['Some items were damaged.', 'An order was sent to the wrong address.', 'She was charged twice.', 'A product was out of stock.'],
        ok: 0,
        vi: '"two of the six dinner plates... arrived broken" → hàng bị vỡ.',
        trap: 'Paraphrase',
        note: '"broken" = "damaged".',
      },
      {
        q: 'What is Ms. Brooks asked to do with the damaged plates?',
        opts: ['Return them to the store', 'Keep them for an inspection', 'Throw them away', 'Send photos of them'],
        ok: 2,
        vi: '"There is no need to return the damaged plates; please dispose of them safely." → vứt bỏ.',
        trap: 'Paraphrase',
        note: '"dispose of" = "throw away".',
      },
      {
        q: 'What change has Northfield Kitchens made?',
        opts: ['It has lowered its prices.', 'It now uses a different packaging supplier.', 'It has hired more customer service staff.', 'It offers free express shipping on all orders.'],
        ok: 1,
        vi: '"we have begun working with a new packaging supplier".',
        trap: 'Distractor Detail',
        note: 'Giao nhanh miễn phí chỉ áp dụng cho đơn đĩa thay thế, không phải mọi đơn.',
      },
      {
        q: 'The word “token” in paragraph 4, line 2, is closest in meaning to',
        opts: ['coin', 'sign', 'password', 'ticket'],
        ok: 1,
        vi: '"As a token of our appreciation" = như một biểu hiện / dấu hiệu của lòng biết ơn → "sign".',
        trap: 'Paraphrase',
        note: '"token" còn nghĩa là đồng xu, mã thông báo — bẫy nghĩa phổ biến; phải chọn theo ngữ cảnh.',
      },
    ],
  }),
  reading(X2, 7, {
    first: 168,
    title: 'Đoạn đơn Part 7 (Câu 168–171): Trò chuyện trực tuyến lên kế hoạch tiệc tất niên',
    docs: [
      {
        type: 'Text Chain',
        title: 'Online chat discussion',
        paragraphs: [
          'Sofia Bennett [9:05 A.M.]: Morning, all. We need to confirm the venue for the year-end party by Friday. The Riverside Hall quoted $3,000, and the rooftop at the Laurel Hotel quoted $3,600.',
          'Tariq Hassan [9:07 A.M.]: Our budget is $3,200, right?',
          'Sofia Bennett [9:08 A.M.]: Yes, including food.',
          'Emma Clarke [9:10 A.M.]: Then the Laurel is out, unless they can lower the price. Also, a rooftop in December? People would be freezing.',
          'Tariq Hassan [9:12 A.M.]: Good point. But Riverside Hall’s price doesn’t include food. I checked their menu, and dinner would add at least $800.',
          'Jun Park [9:15 A.M.]: What about the café on the ground floor of our building? They do private events, and their manager told me they’d give us a 15% discount.',
          'Sofia Bennett [9:16 A.M.]: Now we’re talking. Jun, can you get a written quote from them today?',
          'Jun Park [9:17 A.M.]: Will do. I’ll share it in this chat by 3:00.',
        ],
      },
    ],
    qs: [
      {
        q: 'What are the writers mainly discussing?',
        opts: ['Choosing a place for an event', 'Planning a business trip', 'Reducing office expenses', 'Hiring a new chef'],
        ok: 0,
        vi: 'Họ bàn chọn địa điểm cho tiệc cuối năm.',
        trap: 'Paraphrase',
        note: '"venue" = "a place for an event".',
      },
      {
        q: 'Why does Ms. Clarke mention the weather?',
        opts: ['To suggest changing the date', 'To point out a disadvantage of a venue', 'To recommend an indoor activity', 'To explain why a hotel is popular'],
        ok: 1,
        vi: '"a rooftop in December? People would be freezing." → nhược điểm của sân thượng khách sạn Laurel.',
        trap: 'Inference',
        note: 'Cô ấy không đề nghị đổi ngày, chỉ chỉ ra điểm bất lợi.',
      },
      {
        q: 'What is suggested about Riverside Hall?',
        opts: ['It is fully booked.', 'Its total cost would exceed the budget.', 'It does not allow private events.', 'It offers a discount for groups.'],
        ok: 1,
        vi: '$3,000 + ít nhất $800 tiền ăn = $3,800 > ngân sách $3,200 (đã gồm đồ ăn).',
        trap: 'Inference',
        note: 'Phải cộng thông tin từ hai tin nhắn và đối chiếu ngân sách ở tin nhắn khác.',
      },
      {
        q: 'At 9:16 A.M., what does Ms. Bennett most likely mean when she writes, “Now we’re talking”?',
        opts: ['She wants everyone to speak more.', 'She thinks Mr. Park’s idea is promising.', 'She has already contacted the café.', 'She disagrees with Ms. Clarke.'],
        ok: 1,
        vi: '"Now we’re talking" = "giờ mới đúng ý" → cô ấy thấy đề xuất quán cà phê của Jun hứa hẹn, và giao Jun lấy báo giá.',
        trap: 'Inference',
        note: 'Thành ngữ không mang nghĩa đen "bây giờ chúng ta đang nói".',
      },
    ],
  }),
  reading(X2, 7, {
    first: 172,
    title: 'Đoạn đơn Part 7 (Câu 172–175): Bài báo về xu hướng công tác (có câu chèn vị trí)',
    docs: [
      {
        type: 'Article',
        title: 'Business Travel Bounces Back — With a Twist',
        meta: ['Corporate Travel Review | December issue'],
        paragraphs: [
          'Business travel has returned to the levels seen before the pandemic, but the way companies manage it has changed. According to a survey of 500 travel managers, 64 percent of companies now require employees to book trips through a single online platform. [1]',
          'Another change involves the length of trips. Rather than taking several short trips, more employees are combining meetings into one longer journey. [2] Some firms even allow staff to add personal vacation days at the end of a business trip, a practice known as “bleisure” travel.',
          'Cost control remains a top priority. Many companies have raised daily meal allowances because of rising restaurant prices, but they have also shortened the time employees have to submit expense claims. [3] “Faster claims mean more accurate budgets,” explained travel consultant Andrea Ruiz.',
          'Finally, sustainability is playing a bigger role. [4] About a third of the companies surveyed now encourage staff to take trains instead of planes for journeys under 500 kilometers.',
        ],
      },
    ],
    qs: [
      {
        q: 'What is the article mainly about?',
        opts: ['Changes in business travel', 'Popular vacation destinations', 'The history of an airline', 'A new online booking company'],
        ok: 0,
        vi: 'Bài báo tổng hợp các thay đổi trong cách doanh nghiệp quản lý công tác.',
        trap: 'Paraphrase',
        note: '"bleisure" chỉ là một chi tiết nhỏ.',
      },
      {
        q: 'According to the article, why have some companies raised meal allowances?',
        opts: ['To attract new employees in a competitive market', 'Because restaurant prices have increased', 'Because trips are longer', 'To encourage train travel'],
        ok: 1,
        vi: '"because of rising restaurant prices".',
        trap: 'Paraphrase',
        note: '"rising" = "have increased".',
      },
      {
        q: 'The word “combining” in paragraph 2, line 1, is closest in meaning to',
        opts: ['canceling', 'joining', 'shortening', 'comparing'],
        ok: 1,
        vi: '"combining meetings into one longer journey" = gộp các cuộc họp → "joining".',
        trap: 'Paraphrase',
        note: 'Đọc cả cụm "into one longer journey" để chắc nghĩa.',
      },
      {
        q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? “Several firms now set targets for reducing the carbon emissions from employee travel.”',
        opts: INSERT_POSITIONS,
        ok: 3,
        vi: 'Câu chèn nói về giảm khí thải → thuộc đoạn "sustainability", ngay sau câu mở đoạn "sustainability is playing a bigger role" → vị trí [4].',
        trap: 'Sentence Insertion',
        note: 'Xác định chủ đề của câu chèn trước, rồi tìm đoạn có câu chủ đề tương ứng.',
        vocab: [['carbon emissions', 'lượng khí thải carbon']],
      },
    ],
  }),
);
