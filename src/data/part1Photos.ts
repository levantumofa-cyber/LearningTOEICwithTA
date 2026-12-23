/** Ảnh kiểu chụp cho tranh Part 1. Cảnh nào chưa có ảnh thì Part1Scene vẽ bằng SVG. */
const FILES = import.meta.glob<string>('../assets/part1/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const ALT: Record<string, string> = {
  'scene-office-meeting': 'Hai đồng nghiệp ngồi cạnh nhau bên bàn họp, một người chỉ tay vào tờ tài liệu; trên bàn có máy tính xách tay đang mở',
  'scene-warehouse': 'Trong nhà kho, một công nhân đội mũ bảo hộ cầm bảng kẹp giấy, đứng nhìn lên các kệ xếp đầy thùng hàng',
  'scene-cafe-patio': 'Sân hiên quán cà phê không có người, bàn ghế gỗ trống dưới chiếc dù lớn đang mở, một chiếc xe đạp dựng cạnh lan can',
  'scene-train-platform': 'Sân ga có bảng hiển thị giờ tàu treo dưới mái; vài hành khách đứng chờ cạnh vali, ghế băng còn trống, cửa tàu đóng',
  'scene-conference-talk': 'Diễn giả đứng cạnh bục, đưa tay về phía màn chiếu có biểu đồ cột; khán giả ngồi kín các hàng ghế',
  'scene-bookstore-display': 'Hiệu sách có chiếc thang gỗ dựa vào giá sách; một khách hàng đứng dưới sàn đọc sách',
  'scene-airport-gate': 'Một hành khách ngồi trên ghế chờ ở cổng ra máy bay, cạnh chiếc vali kéo; quầy không có ai, ngoài cửa kính có máy bay đỗ',
  'scene-laboratory': 'Kỹ thuật viên mặc áo blouse, đeo kính bảo hộ và găng tay, dùng ống hút nhỏ dung dịch vào ống nghiệm; bên cạnh là kính hiển vi',
  'scene-construction-site': 'Hai người đội mũ bảo hộ cúi xem bản vẽ trải trên bàn gỗ tại công trường; phía sau là giàn giáo và cọc giao thông',
  'scene-hotel-lobby': 'Một vị khách đứng trước quầy lễ tân nói chuyện với nhân viên, vali để bên cạnh; cạnh quầy có chậu cây lớn',
  'scene-library-study': 'Hai người ngồi đối diện nhau đọc và ghi chép bên bàn thư viện, giữa bàn có đèn đang sáng',
  'scene-farmers-market': 'Quầy trái cây ngoài trời dưới mái hiên kẻ sọc, trái cây bày trong các thùng gỗ; người bán đưa một túi hàng cho khách',
  'scene-architect-studio': 'Hai người đứng cúi xem bản vẽ trải trên bàn; trên bàn có đèn đang sáng, bên cạnh là ống đựng các bản vẽ cuộn tròn',
  'scene-factory-line': 'Hai kỹ thuật viên đeo kính bảo hộ kiểm tra một thùng hàng trên băng chuyền trong nhà máy',
  'scene-expo-booth': 'Gian hàng triển lãm có nhiều chồng tờ giới thiệu bày trên quầy dài, phía sau treo các tấm biểu ngữ; một khách đứng xem',
  'scene-pharmacy-counter': 'Dược sĩ đưa một túi giấy cho khách hàng qua quầy; phía sau là các kệ đầy hộp và lọ thuốc',
  'scene-hotel-checkin': 'Sảnh khách sạn có chậu cây lớn đặt cạnh quầy lễ tân; một vị khách kéo vali đi dọc quầy, sau quầy không có ai',
  'scene-hospital-lab': 'Nhà nghiên cứu mặc áo blouse nhìn vào kính hiển vi trên bàn; bên cạnh là giá đựng ống nghiệm',
  'scene-cargo-port': 'Bến cảng không có người, các container xếp chồng nhiều tầng cạnh cần cẩu lớn, tàu hàng neo ở cầu cảng',
  'scene-solar-roof': 'Hai công nhân đội mũ bảo hộ đứng cạnh các dãy pin mặt trời đã lắp trên mái bằng',
  'scene-bridge-walkway': 'Vài người đi bộ trên cây cầu treo dành cho người đi bộ bắc qua sông',
  'scene-podcast-studio': 'Hai người đeo tai nghe ngồi đối diện nhau, nói vào micro gắn trên cần; trên tường có các tấm tiêu âm',
  'scene-courtroom-meeting': 'Ba người mặc vest ngồi quanh bàn họp xem hồ sơ, trên bàn có máy tính xách tay đang mở',
  'scene-summit-stage': 'Diễn giả đứng sau bục trên sân khấu, phía sau là màn chiếu có biểu đồ cột',
  'scene-x-delivery-van': 'Một người đàn ông bê thùng hàng đi trên đường về phía chiếc xe tải nhỏ có cửa sau đang mở',
  'scene-x-empty-meeting-room': 'Phòng họp không có người, tám chiếc ghế xếp quanh bàn dài, rèm cửa sổ hạ xuống, màn hình treo tường',
  'scene-x-bicycle-repair': 'Một người phụ nữ quỳ trên lối đi trong công viên, đang chỉnh bánh sau xe đạp; phía sau có ghế băng trống',
  'scene-x-store-shelf': 'Một người phụ nữ mặc đồ thường với tay lấy món hàng trên kệ cao trong siêu thị',
  'scene-x-windowsill-plants': 'Các chậu cây nhỏ đặt thành hàng trên bậu cửa sổ, rèm hạ một nửa, bên cạnh là bàn có màn hình máy tính',
  'scene-x-streetlight-repair': 'Một công nhân đứng trên thang sửa đèn đường, công nhân khác giữ thang; hai cọc giao thông đặt trên mặt đường',
  'scene-x-warehouse-boxes': 'Trong nhà kho, một công nhân đứng bên bàn dán băng keo lên miệng thùng; phía sau là các kệ đầy thùng hàng',
  'scene-x-display-desk': 'Máy tính xách tay, máy tính bảng và điện thoại được bày trên bàn trưng bày, không có người',
  'scene-x-open-area-tables': 'Nhiều bộ bàn ghế trống đặt giữa một quảng trường lát đá rộng, không có người',
  'scene-x-picnic-occupied': 'Sáu chiếc ghế xếp trên bãi cỏ: hai ghế có người ngồi trò chuyện, bốn ghế còn trống',
  'scene-x-outdoor-musicians': 'Ba nhạc công chơi đàn trong công viên: một người kéo cello, một người chơi guitar, một người kéo vĩ cầm',
  'scene-x-sticks-by-fence': 'Một chồng củi được xếp gọn cạnh hàng rào gỗ có cổng đang đóng, không có người',
  'scene-x-supply-room': 'Trong phòng văn phòng phẩm, một người phụ nữ với tay lên chiếc hộp trên nóc kệ; bên cạnh là tủ hồ sơ đóng kín',
  'scene-x-reception-counter': 'Một người đàn ông và một người phụ nữ đứng hai bên quầy, nhìn nhau trò chuyện',
  'scene-x-cart-hallway': 'Hành lang không có người, một xe đẩy chất đầy thùng các-tông, các cánh cửa đều đóng',
  'scene-x-ladder-shelves': 'Trong thư viện, một người đàn ông đứng trên thang đặt một cuốn sách lên kệ cao',
  'scene-x-boats-dock': 'Mấy chiếc thuyền nhỏ được buộc dây vào cầu tàu gỗ trên mặt nước yên, không có người',
  'scene-x-kitchen-cooks': 'Bếp nhà hàng có hai đầu bếp: một người khuấy nồi trên bếp, người kia thái rau trên thớt',
  'scene-x4-florist': 'Trong tiệm hoa, một người phụ nữ đeo tạp dề cầm một bông hoa cạnh chiếc bình thủy tinh đã cắm nhiều hoa; trên bàn có kéo và cành lá, xung quanh là các xô hoa',
  'scene-x4-suitcase-steps': 'Một người đàn ông xách chiếc va li đóng kín bước lên các bậc đá ngoài trời; trên tường có tay vịn nhưng anh ấy không chạm vào',
  'scene-x4-stacked-chairs': 'Căn phòng không có người, hai chồng ghế cao xếp sát tường, bên cạnh là chiếc bàn gỗ trống và cửa sổ không có rèm',
  'scene-x4-raking-leaves': 'Trong công viên, một người đàn ông dùng cào gom lá rụng thành đống; phía sau có chiếc xe cút kít để trên lối đi, không ai đẩy',
  'scene-x4-map-wall': 'Một người đàn ông và một người phụ nữ đứng cạnh nhau nhìn tấm bản đồ lớn đóng khung trên tường, người phụ nữ chỉ tay vào bản đồ',
  'scene-x4-set-tables': 'Nhà hàng không có khách, các bàn đã bày sẵn đĩa, dao nĩa, khăn ăn và ly không',
};

export function getPart1Photo(sceneId: string): { url: string; alt: string } | null {
  const url = FILES[`../assets/part1/${sceneId}.webp`];
  return url ? { url, alt: ALT[sceneId] ?? 'Tranh Part 1' } : null;
}

/** Tải trước ảnh của câu sắp tới, để ảnh hiện ngay khi audio bắt đầu. */
export function preloadPart1Photo(sceneId: string): void {
  const photo = getPart1Photo(sceneId);
  if (photo) new Image().src = photo.url;
}
