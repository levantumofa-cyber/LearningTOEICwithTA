/** Ảnh kiểu chụp cho tranh Part 1. Cảnh nào chưa có ảnh thì Part1Scene vẽ bằng SVG. */
const FILES = import.meta.glob<string>('../assets/part1/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const ALT: Record<string, string> = {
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
