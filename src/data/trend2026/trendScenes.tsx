import React from 'react';

/** Tranh Part 1 cho bộ Đề Xu Hướng 2026 (vẽ mới, nguyên bản). */
export const TREND_SCENE_IDS = [
  'scene-x-delivery-van',
  'scene-x-empty-meeting-room',
  'scene-x-bicycle-repair',
  'scene-x-store-shelf',
  'scene-x-windowsill-plants',
  'scene-x-streetlight-repair',
  'scene-x-warehouse-boxes',
  'scene-x-display-desk',
  'scene-x-open-area-tables',
  'scene-x-picnic-occupied',
  'scene-x-outdoor-musicians',
  'scene-x-sticks-by-fence',
  'scene-x-supply-room',
  'scene-x-reception-counter',
  'scene-x-cart-hallway',
  'scene-x-ladder-shelves',
  'scene-x-boats-dock',
  'scene-x-kitchen-cooks',
  'scene-x4-florist',
  'scene-x4-suitcase-steps',
  'scene-x4-stacked-chairs',
  'scene-x4-raking-leaves',
  'scene-x4-map-wall',
  'scene-x4-set-tables',
] as const;

export function TrendSceneSvg({ sceneId }: { sceneId: string }): React.ReactElement | null {
  switch (sceneId) {
    case 'scene-x-delivery-van':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Một người đàn ông bê thùng hàng đi về phía cửa sau đang mở của xe tải nhỏ, bên trong đã có vài thùng" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e2e8f0" />
          <rect x="0" y="300" width="640" height="100" fill="#94a3b8" />
          {/* Building wall */}
          <rect x="0" y="40" width="640" height="260" fill="#f1f5f9" />
          <rect x="40" y="80" width="120" height="90" fill="#bfdbfe" stroke="#64748b" strokeWidth="4" />
          {/* Van body */}
          <rect x="250" y="150" width="330" height="140" rx="12" fill="#ffffff" stroke="#334155" strokeWidth="4" />
          <rect x="250" y="150" width="90" height="140" fill="#1f2937" />
          {/* Open rear doors */}
          <rect x="196" y="152" width="54" height="134" fill="#e5e7eb" stroke="#334155" strokeWidth="3" />
          {/* Boxes already inside */}
          <rect x="262" y="230" width="34" height="34" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="300" y="236" width="30" height="28" fill="#b45309" stroke="#92400e" strokeWidth="2" />
          <rect x="268" y="200" width="28" height="30" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          {/* Wheels */}
          <circle cx="330" cy="294" r="26" fill="#111827" />
          <circle cx="520" cy="294" r="26" fill="#111827" />
          <circle cx="330" cy="294" r="10" fill="#9ca3af" />
          <circle cx="520" cy="294" r="10" fill="#9ca3af" />
          {/* Man carrying box */}
          <circle cx="120" cy="178" r="20" fill="#fed7aa" />
          <path d="M100 172 Q120 150 140 172 Z" fill="#1e293b" />
          <rect x="98" y="200" width="44" height="66" rx="8" fill="#2563eb" />
          <rect x="102" y="266" width="15" height="54" fill="#1e293b" />
          <rect x="123" y="266" width="15" height="54" fill="#1e293b" />
          <rect x="136" y="206" width="44" height="40" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <line x1="140" y1="218" x2="160" y2="228" stroke="#2563eb" strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'scene-x-empty-meeting-room':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Phòng họp không có người, ghế được xếp quanh bàn dài, màn chiếu đã được kéo xuống, chậu cây ở góc phòng" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          <rect x="0" y="290" width="640" height="110" fill="#cbd5e1" />
          {/* Projector screen */}
          <rect x="210" y="40" width="220" height="130" fill="#ffffff" stroke="#475569" strokeWidth="4" />
          <rect x="200" y="32" width="240" height="10" rx="4" fill="#475569" />
          {/* Window with blinds */}
          <rect x="30" y="50" width="140" height="160" fill="#bae6fd" stroke="#64748b" strokeWidth="4" />
          <line x1="30" y1="80" x2="170" y2="80" stroke="#94a3b8" strokeWidth="6" />
          <line x1="30" y1="100" x2="170" y2="100" stroke="#94a3b8" strokeWidth="6" />
          {/* Long table */}
          <rect x="120" y="250" width="400" height="26" rx="6" fill="#92400e" />
          <rect x="150" y="276" width="14" height="80" fill="#78350f" />
          <rect x="476" y="276" width="14" height="80" fill="#78350f" />
          {/* Chairs around table (backs visible) */}
          <rect x="150" y="214" width="40" height="40" rx="6" fill="#0f766e" />
          <rect x="240" y="214" width="40" height="40" rx="6" fill="#0f766e" />
          <rect x="330" y="214" width="40" height="40" rx="6" fill="#0f766e" />
          <rect x="420" y="214" width="40" height="40" rx="6" fill="#0f766e" />
          <rect x="100" y="252" width="22" height="60" rx="6" fill="#115e59" />
          <rect x="518" y="252" width="22" height="60" rx="6" fill="#115e59" />
          {/* Plant */}
          <rect x="560" y="250" width="40" height="50" rx="4" fill="#b45309" />
          <ellipse cx="580" cy="228" rx="30" ry="36" fill="#15803d" />
        </svg>
      );

    case 'scene-x-bicycle-repair':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Một người phụ nữ quỳ bên đường đi trong công viên, đang chỉnh bánh xe đạp; cạnh đó có ghế băng trống" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#dcfce7" />
          <rect x="0" y="270" width="640" height="130" fill="#d6d3d1" />
          {/* Trees */}
          <rect x="70" y="120" width="18" height="150" fill="#78350f" />
          <circle cx="79" cy="110" r="58" fill="#16a34a" />
          <rect x="560" y="130" width="16" height="140" fill="#78350f" />
          <circle cx="568" cy="118" r="50" fill="#15803d" />
          {/* Empty bench */}
          <rect x="440" y="230" width="120" height="12" fill="#92400e" />
          <rect x="440" y="206" width="120" height="10" fill="#92400e" />
          <rect x="448" y="242" width="8" height="34" fill="#44403c" />
          <rect x="544" y="242" width="8" height="34" fill="#44403c" />
          {/* Bicycle upside down */}
          <circle cx="230" cy="250" r="44" fill="none" stroke="#1f2937" strokeWidth="6" />
          <circle cx="360" cy="250" r="44" fill="none" stroke="#1f2937" strokeWidth="6" />
          <polyline points="230,250 290,300 360,250 300,250 230,250" fill="none" stroke="#dc2626" strokeWidth="6" />
          <line x1="290" y1="300" x2="290" y2="318" stroke="#1f2937" strokeWidth="6" />
          <line x1="360" y1="250" x2="372" y2="312" stroke="#1f2937" strokeWidth="5" />
          {/* Woman kneeling */}
          <circle cx="160" cy="200" r="20" fill="#fdba74" />
          <path d="M140 196 Q160 172 180 196 L182 212 Q170 190 150 196 Z" fill="#7c2d12" />
          <rect x="140" y="222" width="42" height="52" rx="8" fill="#9333ea" />
          <rect x="140" y="274" width="54" height="16" rx="6" fill="#1e293b" />
          <line x1="180" y1="236" x2="214" y2="248" stroke="#9333ea" strokeWidth="9" strokeLinecap="round" />
          <circle cx="216" cy="249" r="6" fill="#fdba74" />
        </svg>
      );

    case 'scene-x-store-shelf':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Một người phụ nữ với tay lấy món hàng trên kệ cao trong cửa hàng; giỏ mua hàng đặt dưới sàn" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fefce8" />
          <rect x="0" y="320" width="640" height="80" fill="#e7e5e4" />
          {/* Shelving unit */}
          <rect x="240" y="40" width="360" height="280" fill="#f5f5f4" stroke="#57534e" strokeWidth="4" />
          <rect x="240" y="110" width="360" height="8" fill="#78716c" />
          <rect x="240" y="180" width="360" height="8" fill="#78716c" />
          <rect x="240" y="250" width="360" height="8" fill="#78716c" />
          {/* Products */}
          <rect x="260" y="70" width="30" height="40" fill="#dc2626" />
          <rect x="296" y="70" width="30" height="40" fill="#dc2626" />
          <rect x="340" y="76" width="26" height="34" fill="#2563eb" />
          <rect x="372" y="76" width="26" height="34" fill="#2563eb" />
          <rect x="260" y="140" width="40" height="40" fill="#16a34a" />
          <rect x="310" y="140" width="40" height="40" fill="#16a34a" />
          <rect x="420" y="146" width="34" height="34" fill="#f59e0b" />
          <rect x="460" y="146" width="34" height="34" fill="#f59e0b" />
          <rect x="300" y="212" width="50" height="38" fill="#7c3aed" />
          <rect x="420" y="212" width="50" height="38" fill="#0891b2" />
          {/* Woman reaching up */}
          <circle cx="190" cy="120" r="20" fill="#fed7aa" />
          <path d="M170 116 Q190 92 210 116 L214 140 Q202 108 178 116 Z" fill="#1c1917" />
          <rect x="168" y="142" width="44" height="80" rx="8" fill="#0d9488" />
          <rect x="172" y="222" width="16" height="96" fill="#334155" />
          <rect x="192" y="222" width="16" height="96" fill="#334155" />
          <line x1="206" y1="150" x2="262" y2="86" stroke="#0d9488" strokeWidth="10" strokeLinecap="round" />
          <circle cx="266" cy="82" r="7" fill="#fed7aa" />
          {/* Basket on floor */}
          <path d="M96 290 L156 290 L148 326 L104 326 Z" fill="#dc2626" />
          <path d="M106 290 Q126 262 146 290" fill="none" stroke="#7f1d1d" strokeWidth="4" />
        </svg>
      );

    case 'scene-x-windowsill-plants':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Văn phòng không có người, các chậu cây được đặt thành hàng trên bậu cửa sổ, rèm cuốn hạ một nửa, bàn làm việc có màn hình máy tính" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          {/* Large window */}
          <rect x="60" y="40" width="520" height="190" fill="#bae6fd" stroke="#475569" strokeWidth="5" />
          <line x1="320" y1="40" x2="320" y2="230" stroke="#475569" strokeWidth="4" />
          {/* Blinds half lowered */}
          <rect x="60" y="40" width="520" height="80" fill="#e2e8f0" />
          <line x1="60" y1="60" x2="580" y2="60" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="60" y1="80" x2="580" y2="80" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="60" y1="100" x2="580" y2="100" stroke="#cbd5e1" strokeWidth="3" />
          {/* Windowsill */}
          <rect x="50" y="228" width="540" height="14" fill="#94a3b8" />
          {/* Potted plants in a row */}
          <rect x="90" y="196" width="34" height="32" fill="#c2410c" />
          <ellipse cx="107" cy="182" rx="22" ry="22" fill="#16a34a" />
          <rect x="190" y="196" width="34" height="32" fill="#c2410c" />
          <ellipse cx="207" cy="180" rx="20" ry="24" fill="#15803d" />
          <rect x="400" y="196" width="34" height="32" fill="#c2410c" />
          <ellipse cx="417" cy="182" rx="22" ry="22" fill="#16a34a" />
          <rect x="500" y="196" width="34" height="32" fill="#c2410c" />
          <ellipse cx="517" cy="180" rx="20" ry="24" fill="#15803d" />
          {/* Desk with monitor */}
          <rect x="150" y="300" width="340" height="18" rx="4" fill="#a16207" />
          <rect x="170" y="318" width="12" height="70" fill="#713f12" />
          <rect x="458" y="318" width="12" height="70" fill="#713f12" />
          <rect x="280" y="236" width="90" height="58" rx="4" fill="#1e293b" />
          <rect x="318" y="294" width="14" height="8" fill="#334155" />
          <rect x="390" y="284" width="16" height="16" rx="3" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
        </svg>
      );

    case 'scene-x-streetlight-repair':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Một công nhân đứng trên thang sửa đèn đường, công nhân khác giữ chân thang; cọc giao thông đặt trên mặt đường" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          <rect x="0" y="300" width="640" height="100" fill="#475569" />
          <rect x="0" y="286" width="640" height="16" fill="#cbd5e1" />
          <line x1="0" y1="350" x2="640" y2="350" stroke="#facc15" strokeWidth="5" strokeDasharray="30 22" />
          {/* Streetlight */}
          <rect x="300" y="60" width="12" height="230" fill="#334155" />
          <path d="M306 64 Q306 44 360 44 L380 44" fill="none" stroke="#334155" strokeWidth="10" />
          <rect x="366" y="44" width="40" height="14" rx="4" fill="#fde68a" stroke="#334155" strokeWidth="2" />
          {/* Ladder */}
          <line x1="230" y1="290" x2="292" y2="96" stroke="#9ca3af" strokeWidth="7" />
          <line x1="262" y1="290" x2="318" y2="110" stroke="#9ca3af" strokeWidth="7" />
          <line x1="250" y1="230" x2="280" y2="236" stroke="#9ca3af" strokeWidth="5" />
          <line x1="262" y1="190" x2="292" y2="196" stroke="#9ca3af" strokeWidth="5" />
          <line x1="275" y1="150" x2="303" y2="156" stroke="#9ca3af" strokeWidth="5" />
          {/* Worker on ladder */}
          <circle cx="292" cy="92" r="16" fill="#fdba74" />
          <path d="M276 88 Q292 70 308 88 Z" fill="#facc15" />
          <rect x="278" y="108" width="30" height="48" rx="6" fill="#f97316" />
          <line x1="306" y1="116" x2="350" y2="64" stroke="#f97316" strokeWidth="8" strokeLinecap="round" />
          {/* Worker holding ladder */}
          <circle cx="196" cy="208" r="18" fill="#fed7aa" />
          <path d="M178 204 Q196 184 214 204 Z" fill="#facc15" />
          <rect x="176" y="226" width="40" height="54" rx="8" fill="#f97316" />
          <rect x="180" y="280" width="14" height="22" fill="#1e293b" />
          <rect x="198" y="280" width="14" height="22" fill="#1e293b" />
          <line x1="214" y1="240" x2="236" y2="252" stroke="#f97316" strokeWidth="8" strokeLinecap="round" />
          {/* Traffic cones */}
          <polygon points="420,330 444,330 432,290" fill="#f97316" />
          <rect x="424" y="308" width="16" height="6" fill="#ffffff" />
          <polygon points="500,330 524,330 512,290" fill="#f97316" />
          <rect x="504" y="308" width="16" height="6" fill="#ffffff" />
          <polygon points="580,330 604,330 592,290" fill="#f97316" />
          <rect x="584" y="308" width="16" height="6" fill="#ffffff" />
        </svg>
      );

    case 'scene-x-warehouse-boxes':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Trong nhà kho, một công nhân đứng bên bàn đóng gói dán băng keo lên miệng thùng; bên cạnh là kệ hàng và pallet chất đầy thùng các-tông" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e5e7eb" />
          <rect x="0" y="300" width="640" height="100" fill="#9ca3af" />
          {/* Metal shelving with boxes */}
          <rect x="20" y="60" width="8" height="240" fill="#475569" />
          <rect x="182" y="60" width="8" height="240" fill="#475569" />
          <rect x="20" y="120" width="170" height="6" fill="#475569" />
          <rect x="20" y="200" width="170" height="6" fill="#475569" />
          <rect x="20" y="290" width="170" height="6" fill="#475569" />
          <rect x="36" y="80" width="50" height="40" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="96" y="86" width="44" height="34" fill="#b45309" stroke="#92400e" strokeWidth="2" />
          <rect x="40" y="160" width="60" height="40" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="112" y="166" width="54" height="34" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="44" y="250" width="56" height="40" fill="#b45309" stroke="#92400e" strokeWidth="2" />
          {/* Pallet with stacked boxes */}
          <rect x="450" y="300" width="160" height="14" fill="#a16207" />
          <rect x="456" y="240" width="72" height="60" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="532" y="240" width="72" height="60" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="474" y="182" width="72" height="58" fill="#b45309" stroke="#92400e" strokeWidth="2" />
          <rect x="530" y="128" width="60" height="54" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          {/* Packing table */}
          <rect x="250" y="232" width="170" height="14" fill="#64748b" />
          <rect x="262" y="246" width="10" height="64" fill="#475569" />
          <rect x="398" y="246" width="10" height="64" fill="#475569" />
          <rect x="300" y="186" width="80" height="46" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="300" y="186" width="80" height="8" fill="#e5e7eb" opacity="0.8" />
          {/* Worker taping box */}
          <circle cx="340" cy="104" r="18" fill="#fdba74" />
          <path d="M322 100 Q340 80 358 100 Z" fill="#1e293b" />
          <rect x="322" y="122" width="36" height="56" rx="8" fill="#0f766e" />
          <line x1="324" y1="140" x2="312" y2="188" stroke="#0f766e" strokeWidth="9" strokeLinecap="round" />
          <line x1="356" y1="140" x2="372" y2="186" stroke="#0f766e" strokeWidth="9" strokeLinecap="round" />
          <circle cx="372" cy="190" r="9" fill="#e5e7eb" stroke="#64748b" strokeWidth="3" />
        </svg>
      );

    case 'scene-x-display-desk':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Cửa hàng không có người, nhiều máy tính xách tay mở sẵn và máy tính bảng được bày trên hai bàn trưng bày trắng, có biển giá nhỏ" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          <rect x="0" y="290" width="640" height="110" fill="#e2e8f0" />
          <rect x="40" y="40" width="560" height="60" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="3" />
          <rect x="70" y="58" width="140" height="24" rx="4" fill="#0284c7" />
          {/* Display table 1 */}
          <rect x="50" y="220" width="250" height="18" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          <rect x="70" y="238" width="14" height="80" fill="#cbd5e1" />
          <rect x="266" y="238" width="14" height="80" fill="#cbd5e1" />
          <polygon points="80,220 140,220 146,214 74,214" fill="#334155" />
          <rect x="82" y="170" width="56" height="44" rx="3" fill="#1e293b" />
          <rect x="88" y="176" width="44" height="32" fill="#38bdf8" />
          <polygon points="180,220 240,220 246,214 174,214" fill="#334155" />
          <rect x="182" y="170" width="56" height="44" rx="3" fill="#1e293b" />
          <rect x="188" y="176" width="44" height="32" fill="#a78bfa" />
          <rect x="150" y="204" width="20" height="12" fill="#fde68a" stroke="#a16207" strokeWidth="1" />
          {/* Display table 2 */}
          <rect x="340" y="220" width="250" height="18" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          <rect x="360" y="238" width="14" height="80" fill="#cbd5e1" />
          <rect x="556" y="238" width="14" height="80" fill="#cbd5e1" />
          <rect x="370" y="186" width="34" height="30" rx="3" fill="#1e293b" transform="rotate(-12 387 201)" />
          <rect x="430" y="186" width="34" height="30" rx="3" fill="#1e293b" transform="rotate(-12 447 201)" />
          <rect x="490" y="186" width="34" height="30" rx="3" fill="#1e293b" transform="rotate(-12 507 201)" />
          <rect x="376" y="190" width="22" height="22" fill="#34d399" transform="rotate(-12 387 201)" />
          <rect x="436" y="190" width="22" height="22" fill="#f472b6" transform="rotate(-12 447 201)" />
          <rect x="496" y="190" width="22" height="22" fill="#fbbf24" transform="rotate(-12 507 201)" />
          <rect x="540" y="204" width="20" height="12" fill="#fde68a" stroke="#a16207" strokeWidth="1" />
        </svg>
      );

    case 'scene-x-open-area-tables':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Sân lát gạch rộng không có người, ba bộ bàn tròn và ghế đặt ở giữa, ô dù đang gập lại, cây xanh bao quanh" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#bae6fd" />
          <rect x="0" y="180" width="640" height="220" fill="#e7e5e4" />
          <line x1="0" y1="240" x2="640" y2="240" stroke="#d6d3d1" strokeWidth="3" />
          <line x1="0" y1="310" x2="640" y2="310" stroke="#d6d3d1" strokeWidth="3" />
          {/* Trees at edges */}
          <rect x="30" y="120" width="14" height="70" fill="#78350f" />
          <circle cx="37" cy="110" r="40" fill="#16a34a" />
          <rect x="596" y="120" width="14" height="70" fill="#78350f" />
          <circle cx="603" cy="110" r="40" fill="#15803d" />
          {/* Three tables with folded umbrellas */}
          <g>
            <rect x="166" y="160" width="6" height="110" fill="#475569" />
            <polygon points="162,160 176,160 169,100" fill="#0f766e" />
            <ellipse cx="169" cy="270" rx="56" ry="12" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
            <rect x="165" y="270" width="8" height="40" fill="#64748b" />
            <rect x="96" y="262" width="26" height="40" rx="4" fill="#0e7490" />
            <rect x="216" y="262" width="26" height="40" rx="4" fill="#0e7490" />
          </g>
          <g>
            <rect x="317" y="150" width="6" height="110" fill="#475569" />
            <polygon points="313,150 327,150 320,90" fill="#0f766e" />
            <ellipse cx="320" cy="260" rx="56" ry="12" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
            <rect x="316" y="260" width="8" height="40" fill="#64748b" />
            <rect x="248" y="252" width="26" height="40" rx="4" fill="#0e7490" />
            <rect x="366" y="252" width="26" height="40" rx="4" fill="#0e7490" />
          </g>
          <g>
            <rect x="468" y="160" width="6" height="110" fill="#475569" />
            <polygon points="464,160 478,160 471,100" fill="#0f766e" />
            <ellipse cx="471" cy="270" rx="56" ry="12" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
            <rect x="467" y="270" width="8" height="40" fill="#64748b" />
            <rect x="398" y="262" width="26" height="40" rx="4" fill="#0e7490" />
            <rect x="518" y="262" width="26" height="40" rx="4" fill="#0e7490" />
          </g>
        </svg>
      );

    case 'scene-x-picnic-occupied':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Khu dã ngoại trên bãi cỏ có bốn ghế xếp quanh một bàn thấp: hai ghế có người ngồi trò chuyện, hai ghế còn trống" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#dbeafe" />
          <rect x="0" y="200" width="640" height="200" fill="#86efac" />
          <rect x="520" y="110" width="16" height="100" fill="#78350f" />
          <circle cx="528" cy="100" r="54" fill="#16a34a" />
          {/* Low table */}
          <rect x="250" y="268" width="140" height="12" rx="3" fill="#a16207" />
          <rect x="262" y="280" width="8" height="34" fill="#854d0e" />
          <rect x="370" y="280" width="8" height="34" fill="#854d0e" />
          <rect x="296" y="252" width="30" height="16" rx="3" fill="#ef4444" />
          {/* Chair 1 occupied */}
          <rect x="120" y="250" width="70" height="56" rx="6" fill="#2563eb" />
          <line x1="124" y1="306" x2="140" y2="340" stroke="#334155" strokeWidth="5" />
          <line x1="186" y1="306" x2="170" y2="340" stroke="#334155" strokeWidth="5" />
          <circle cx="155" cy="208" r="18" fill="#fed7aa" />
          <path d="M137 204 Q155 184 173 204 Z" fill="#7c2d12" />
          <rect x="138" y="226" width="34" height="44" rx="8" fill="#f97316" />
          {/* Chair 2 occupied */}
          <rect x="430" y="250" width="70" height="56" rx="6" fill="#2563eb" />
          <line x1="434" y1="306" x2="450" y2="340" stroke="#334155" strokeWidth="5" />
          <line x1="496" y1="306" x2="480" y2="340" stroke="#334155" strokeWidth="5" />
          <circle cx="465" cy="208" r="18" fill="#fde68a" />
          <path d="M447 204 Q465 184 483 204 Z" fill="#1e293b" />
          <rect x="448" y="226" width="34" height="44" rx="8" fill="#a855f7" />
          {/* Chairs 3 and 4 empty */}
          <rect x="230" y="320" width="60" height="44" rx="6" fill="#2563eb" />
          <rect x="350" y="320" width="60" height="44" rx="6" fill="#2563eb" />
        </svg>
      );

    case 'scene-x-outdoor-musicians':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Ba nhạc công biểu diễn ngoài trời trên bãi cỏ: một người chơi guitar, một người đánh trống, một người kéo vĩ cầm; phía sau là cây và bầu trời" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#bfdbfe" />
          <circle cx="560" cy="60" r="30" fill="#fde047" />
          <rect x="0" y="250" width="640" height="150" fill="#4ade80" />
          <circle cx="80" cy="200" r="60" fill="#15803d" />
          <circle cx="600" cy="210" r="55" fill="#16a34a" />
          {/* Guitarist */}
          <circle cx="170" cy="150" r="18" fill="#fed7aa" />
          <rect x="152" y="170" width="36" height="62" rx="8" fill="#dc2626" />
          <rect x="156" y="232" width="12" height="56" fill="#1e293b" />
          <rect x="172" y="232" width="12" height="56" fill="#1e293b" />
          <ellipse cx="176" cy="214" rx="24" ry="18" fill="#a16207" />
          <rect x="196" y="186" width="56" height="6" fill="#78350f" transform="rotate(-25 196 189)" />
          {/* Drummer */}
          <circle cx="320" cy="160" r="18" fill="#fde68a" />
          <rect x="302" y="180" width="36" height="56" rx="8" fill="#2563eb" />
          <ellipse cx="320" cy="262" rx="40" ry="14" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
          <rect x="280" y="262" width="80" height="34" fill="#ef4444" />
          <line x1="300" y1="210" x2="290" y2="252" stroke="#a16207" strokeWidth="4" />
          <line x1="340" y1="210" x2="352" y2="252" stroke="#a16207" strokeWidth="4" />
          {/* Violinist */}
          <circle cx="470" cy="150" r="18" fill="#fdba74" />
          <rect x="452" y="170" width="36" height="62" rx="8" fill="#7c3aed" />
          <rect x="456" y="232" width="12" height="56" fill="#1e293b" />
          <rect x="472" y="232" width="12" height="56" fill="#1e293b" />
          <ellipse cx="494" cy="170" rx="12" ry="8" fill="#92400e" transform="rotate(-30 494 170)" />
          <line x1="470" y1="196" x2="520" y2="150" stroke="#78350f" strokeWidth="3" />
        </svg>
      );

    case 'scene-x-sticks-by-fence':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hàng rào gỗ có cổng đang đóng; một chồng thanh gỗ được xếp gọn trên mặt đất cạnh hàng rào; không có người" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          <rect x="0" y="260" width="640" height="140" fill="#a3e635" />
          {/* Fence */}
          <rect x="0" y="180" width="640" height="10" fill="#92400e" />
          <rect x="0" y="230" width="640" height="10" fill="#92400e" />
          <rect x="20" y="150" width="16" height="120" fill="#b45309" />
          <rect x="80" y="150" width="16" height="120" fill="#b45309" />
          <rect x="140" y="150" width="16" height="120" fill="#b45309" />
          <rect x="200" y="150" width="16" height="120" fill="#b45309" />
          {/* Closed gate */}
          <rect x="260" y="150" width="120" height="120" fill="none" stroke="#78350f" strokeWidth="8" />
          <line x1="260" y1="270" x2="380" y2="150" stroke="#78350f" strokeWidth="6" />
          <circle cx="368" cy="210" r="5" fill="#1e293b" />
          <rect x="420" y="150" width="16" height="120" fill="#b45309" />
          <rect x="480" y="150" width="16" height="120" fill="#b45309" />
          <rect x="540" y="150" width="16" height="120" fill="#b45309" />
          <rect x="600" y="150" width="16" height="120" fill="#b45309" />
          {/* Stack of wooden boards beside fence */}
          <rect x="430" y="330" width="190" height="10" rx="2" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
          <rect x="426" y="320" width="190" height="10" rx="2" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          <rect x="432" y="310" width="190" height="10" rx="2" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
          <rect x="428" y="300" width="190" height="10" rx="2" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          <rect x="434" y="290" width="190" height="10" rx="2" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
        </svg>
      );

    case 'scene-x-supply-room':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Trong phòng văn phòng phẩm, một người phụ nữ giơ tay lấy hộp giấy trên kệ cao nhất; bên cạnh là tủ hồ sơ đóng kín" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          <rect x="0" y="310" width="640" height="90" fill="#cbd5e1" />
          {/* Shelving unit */}
          <rect x="250" y="40" width="300" height="270" fill="#e2e8f0" stroke="#64748b" strokeWidth="4" />
          <rect x="250" y="100" width="300" height="6" fill="#64748b" />
          <rect x="250" y="170" width="300" height="6" fill="#64748b" />
          <rect x="250" y="240" width="300" height="6" fill="#64748b" />
          <rect x="270" y="60" width="70" height="40" fill="#fde68a" stroke="#a16207" strokeWidth="2" />
          <rect x="350" y="64" width="60" height="36" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="2" />
          <rect x="430" y="58" width="80" height="42" fill="#fde68a" stroke="#a16207" strokeWidth="2" />
          <rect x="270" y="130" width="40" height="40" fill="#fca5a5" />
          <rect x="320" y="136" width="90" height="34" fill="#e9d5ff" />
          <rect x="430" y="200" width="90" height="40" fill="#bbf7d0" />
          <rect x="280" y="270" width="110" height="40" fill="#fde68a" stroke="#a16207" strokeWidth="2" />
          {/* Filing cabinet (closed) */}
          <rect x="40" y="170" width="120" height="140" fill="#94a3b8" stroke="#475569" strokeWidth="3" />
          <line x1="40" y1="216" x2="160" y2="216" stroke="#475569" strokeWidth="3" />
          <line x1="40" y1="262" x2="160" y2="262" stroke="#475569" strokeWidth="3" />
          <rect x="88" y="190" width="24" height="6" fill="#334155" />
          <rect x="88" y="236" width="24" height="6" fill="#334155" />
          <rect x="88" y="282" width="24" height="6" fill="#334155" />
          {/* Woman reaching up */}
          <circle cx="440" cy="150" r="18" fill="#fed7aa" />
          <path d="M422 148 Q440 124 458 148 L458 162 L422 162 Z" fill="#7c2d12" />
          <rect x="422" y="168" width="36" height="70" rx="8" fill="#be185d" />
          <rect x="426" y="238" width="12" height="70" fill="#1e293b" />
          <rect x="442" y="238" width="12" height="70" fill="#1e293b" />
          <line x1="454" y1="176" x2="468" y2="104" stroke="#be185d" strokeWidth="9" strokeLinecap="round" />
          <circle cx="468" cy="100" r="6" fill="#fed7aa" />
        </svg>
      );

    case 'scene-x-reception-counter':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Một người phụ nữ đứng sau quầy lễ tân, đối diện một người đàn ông đang cầm tập hồ sơ; trên quầy có màn hình máy tính" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          <rect x="0" y="300" width="640" height="100" fill="#d6d3d1" />
          <rect x="200" y="40" width="240" height="50" rx="6" fill="#0f766e" />
          <rect x="230" y="58" width="180" height="14" rx="3" fill="#ccfbf1" />
          {/* Woman behind counter */}
          <circle cx="250" cy="150" r="20" fill="#fde68a" />
          <path d="M230 148 Q250 122 270 148 L270 166 L230 166 Z" fill="#1e293b" />
          <rect x="228" y="172" width="44" height="60" rx="8" fill="#0d9488" />
          {/* Counter */}
          <rect x="140" y="220" width="260" height="90" fill="#a16207" stroke="#78350f" strokeWidth="3" />
          <rect x="130" y="212" width="280" height="12" fill="#78350f" />
          <rect x="300" y="176" width="60" height="38" rx="3" fill="#1e293b" />
          <rect x="305" y="181" width="50" height="28" fill="#93c5fd" />
          <rect x="325" y="214" width="10" height="2" fill="#1e293b" />
          {/* Man in front of counter holding folder */}
          <circle cx="470" cy="140" r="20" fill="#fdba74" />
          <path d="M450 136 Q470 114 490 136 Z" fill="#422006" />
          <rect x="448" y="162" width="44" height="80" rx="8" fill="#1d4ed8" />
          <rect x="452" y="242" width="16" height="64" fill="#1e293b" />
          <rect x="472" y="242" width="16" height="64" fill="#1e293b" />
          <rect x="432" y="196" width="34" height="42" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <line x1="452" y1="178" x2="446" y2="206" stroke="#1d4ed8" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'scene-x-cart-hallway':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hành lang văn phòng không có người, một xe đẩy chở mấy thùng các-tông được để cạnh một cánh cửa đóng" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e2e8f0" />
          <polygon points="0,400 640,400 460,250 180,250" fill="#cbd5e1" />
          <polygon points="0,0 180,90 180,250 0,400" fill="#f1f5f9" />
          <polygon points="640,0 460,90 460,250 640,400" fill="#f1f5f9" />
          <rect x="180" y="90" width="280" height="160" fill="#e5e7eb" />
          <rect x="280" y="140" width="80" height="110" fill="#94a3b8" />
          {/* Side door */}
          <polygon points="520,120 590,90 590,340 520,300" fill="#b45309" stroke="#78350f" strokeWidth="3" />
          <circle cx="530" cy="215" r="5" fill="#fde047" />
          {/* Cart with boxes */}
          <rect x="300" y="300" width="160" height="12" fill="#475569" />
          <line x1="460" y1="306" x2="480" y2="240" stroke="#475569" strokeWidth="6" />
          <circle cx="315" cy="326" r="12" fill="#111827" />
          <circle cx="445" cy="326" r="12" fill="#111827" />
          <rect x="310" y="250" width="70" height="50" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="384" y="258" width="66" height="42" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="326" y="208" width="60" height="42" fill="#b45309" stroke="#92400e" strokeWidth="2" />
          {/* Ceiling lights */}
          <rect x="250" y="40" width="140" height="10" rx="4" fill="#fefce8" />
        </svg>
      );

    case 'scene-x-ladder-shelves':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Trong thư viện, một người đàn ông đứng trên thang gấp đặt một cuốn sách lên kệ cao" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fef3c7" />
          <rect x="0" y="320" width="640" height="80" fill="#a8a29e" />
          {/* Bookshelf */}
          <rect x="60" y="30" width="400" height="290" fill="#92400e" />
          {[60, 130, 200, 270].map((y) => (
            <rect key={y} x="60" y={y + 50} width="400" height="8" fill="#78350f" />
          ))}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <rect
                key={`${row}-${i}`}
                x={76 + i * 36 + (row % 2) * 8}
                y={58 + row * 70}
                width="24"
                height="52"
                fill={['#1d4ed8', '#dc2626', '#16a34a', '#7c3aed', '#0891b2'][(i + row) % 5]}
              />
            ))
          )}
          {/* Stepladder */}
          <line x1="470" y1="320" x2="510" y2="150" stroke="#9ca3af" strokeWidth="7" />
          <line x1="560" y1="320" x2="520" y2="150" stroke="#9ca3af" strokeWidth="7" />
          <rect x="478" y="270" width="72" height="8" fill="#9ca3af" />
          <rect x="488" y="220" width="52" height="8" fill="#9ca3af" />
          {/* Man on ladder placing book */}
          <circle cx="510" cy="96" r="18" fill="#fdba74" />
          <path d="M492 92 Q510 72 528 92 Z" fill="#1e293b" />
          <rect x="492" y="116" width="36" height="56" rx="8" fill="#15803d" />
          <rect x="496" y="172" width="12" height="50" fill="#1e293b" />
          <rect x="512" y="172" width="12" height="50" fill="#1e293b" />
          <line x1="494" y1="126" x2="452" y2="96" stroke="#15803d" strokeWidth="9" strokeLinecap="round" />
          <rect x="432" y="76" width="22" height="40" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
        </svg>
      );

    case 'scene-x-boats-dock':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Ba chiếc thuyền được buộc dây vào cầu tàu gỗ trên mặt nước yên, không có người" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#bae6fd" />
          <rect x="0" y="170" width="640" height="230" fill="#38bdf8" />
          <path d="M0 210 Q40 200 80 210 T160 210 T240 210 T320 210 T400 210 T480 210 T560 210 T640 210" fill="none" stroke="#e0f2fe" strokeWidth="3" />
          {/* Dock */}
          <rect x="0" y="300" width="640" height="26" fill="#a16207" />
          {[40, 160, 280, 400, 520].map((x) => (
            <rect key={x} x={x} y="300" width="14" height="80" fill="#78350f" />
          ))}
          {/* Boats */}
          {[60, 250, 440].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 260 L${x + 140} 260 L${x + 120} 292 L${x + 20} 292 Z`} fill={['#ffffff', '#fca5a5', '#fde68a'][i]} stroke="#334155" strokeWidth="3" />
              <rect x={x + 50} y="236" width="40" height="24" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
              <line x1={x + 70} y1="292" x2={x + 78} y2="304" stroke="#334155" strokeWidth="3" />
            </g>
          ))}
        </svg>
      );

    case 'scene-x-kitchen-cooks':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Bếp nhà hàng có hai đầu bếp: một người thái rau trên thớt, người kia cầm muôi khuấy nồi trên bếp" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          <rect x="0" y="40" width="640" height="10" fill="#94a3b8" />
          <rect x="0" y="250" width="640" height="150" fill="#cbd5e1" />
          {/* Counter */}
          <rect x="30" y="230" width="280" height="20" fill="#9ca3af" />
          <rect x="30" y="250" width="280" height="120" fill="#e5e7eb" stroke="#94a3b8" strokeWidth="3" />
          <rect x="120" y="212" width="110" height="18" rx="3" fill="#d97706" />
          <circle cx="150" cy="208" r="10" fill="#f97316" />
          <circle cx="172" cy="210" r="8" fill="#22c55e" />
          <rect x="190" y="204" width="24" height="8" fill="#94a3b8" />
          {/* Stove with pot */}
          <rect x="360" y="230" width="250" height="140" fill="#475569" />
          <rect x="360" y="222" width="250" height="10" fill="#334155" />
          <rect x="430" y="170" width="90" height="54" rx="6" fill="#cbd5e1" stroke="#475569" strokeWidth="3" />
          <path d="M450 160 Q460 140 470 160 M480 156 Q490 136 500 156" fill="none" stroke="#94a3b8" strokeWidth="3" />
          {/* Cook 1 slicing */}
          <circle cx="170" cy="112" r="18" fill="#fed7aa" />
          <rect x="152" y="80" width="36" height="22" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="150" y="132" width="40" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="186" y1="150" x2="206" y2="200" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
          <line x1="154" y1="150" x2="146" y2="200" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
          {/* Cook 2 stirring */}
          <circle cx="560" cy="112" r="18" fill="#fdba74" />
          <rect x="542" y="80" width="36" height="22" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="540" y="132" width="40" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="544" y1="150" x2="500" y2="166" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
          <line x1="500" y1="166" x2="480" y2="190" stroke="#78350f" strokeWidth="5" />
        </svg>
      );

    case 'scene-x4-florist':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Người phụ nữ đứng sau quầy tiệm hoa, đang cắm hoa vào bình; trên quầy có kéo, hai bên là các xô hoa" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fdf2f8" />
          <rect x="0" y="330" width="640" height="70" fill="#d6d3d1" />
          {/* Shelf with small pots */}
          <rect x="40" y="110" width="170" height="10" fill="#a16207" />
          {[58, 108, 158].map((x) => (
            <g key={x}>
              <rect x={x} y="84" width="30" height="26" rx="3" fill="#ea580c" />
              <ellipse cx={x + 15} cy="72" rx="20" ry="16" fill="#16a34a" />
            </g>
          ))}
          {/* Window */}
          <rect x="450" y="50" width="150" height="130" fill="#bae6fd" stroke="#94a3b8" strokeWidth="5" />
          <line x1="525" y1="50" x2="525" y2="180" stroke="#94a3b8" strokeWidth="4" />
          {/* Woman */}
          <circle cx="300" cy="112" r="24" fill="#fed7aa" />
          <path d="M274 116 Q272 82 300 82 Q328 82 326 116 L330 146 L318 126 Q318 100 300 100 Q282 100 282 126 L270 146 Z" fill="#78350f" />
          <rect x="268" y="140" width="64" height="104" rx="12" fill="#0f766e" />
          <rect x="280" y="160" width="40" height="84" rx="4" fill="#f5f5f4" />
          <polyline points="326,156 362,182 386,150" fill="none" stroke="#0f766e" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="388" cy="148" r="8" fill="#fed7aa" />
          <polyline points="274,156 262,196 300,214" fill="none" stroke="#0f766e" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          {/* Vase with flowers */}
          <line x1="388" y1="180" x2="390" y2="116" stroke="#15803d" strokeWidth="4" />
          <line x1="400" y1="182" x2="412" y2="120" stroke="#15803d" strokeWidth="4" />
          <line x1="408" y1="184" x2="440" y2="134" stroke="#15803d" strokeWidth="4" />
          <circle cx="390" cy="108" r="15" fill="#f43f5e" />
          <circle cx="414" cy="112" r="14" fill="#facc15" />
          <circle cx="444" cy="128" r="14" fill="#f472b6" />
          <circle cx="390" cy="108" r="5" fill="#fef3c7" />
          <circle cx="414" cy="112" r="5" fill="#92400e" />
          <circle cx="444" cy="128" r="5" fill="#fef3c7" />
          <path d="M378 178 L424 178 L416 240 L386 240 Z" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3" />
          {/* Counter */}
          <rect x="190" y="240" width="330" height="16" rx="4" fill="#92400e" />
          <rect x="204" y="256" width="302" height="84" fill="#b45309" />
          {/* Stems and scissors on counter */}
          <line x1="214" y1="234" x2="262" y2="230" stroke="#15803d" strokeWidth="4" />
          <circle cx="212" cy="234" r="8" fill="#f43f5e" />
          <line x1="460" y1="236" x2="492" y2="230" stroke="#64748b" strokeWidth="4" />
          <line x1="460" y1="230" x2="492" y2="236" stroke="#64748b" strokeWidth="4" />
          <circle cx="456" cy="230" r="5" fill="none" stroke="#dc2626" strokeWidth="3" />
          <circle cx="456" cy="238" r="5" fill="none" stroke="#dc2626" strokeWidth="3" />
          {/* Buckets of flowers */}
          {[60, 130, 560].map((x, i) => (
            <g key={x}>
              <circle cx={x - 16} cy="262" r="13" fill={['#f43f5e', '#facc15', '#a855f7'][i]} />
              <circle cx={x + 2} cy="250" r="13" fill={['#fb7185', '#fde047', '#c084fc'][i]} />
              <circle cx={x + 18} cy="264" r="13" fill={['#f43f5e', '#facc15', '#a855f7'][i]} />
              <path d={`M${x - 14} 274 L${x} 300 M${x + 2} 262 L${x} 300 M${x + 16} 276 L${x} 300`} stroke="#15803d" strokeWidth="4" fill="none" />
              <path d={`M${x - 28} 290 L${x + 28} 290 L${x + 20} 356 L${x - 20} 356 Z`} fill="#94a3b8" stroke="#475569" strokeWidth="3" />
            </g>
          ))}
        </svg>
      );

    case 'scene-x4-suitcase-steps':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Người đàn ông xách va li đóng kín bước lên các bậc thang ngoài trời; bên cạnh có tay vịn nhưng anh ấy không chạm vào" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          {/* Building at top */}
          <rect x="430" y="30" width="210" height="140" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="3" />
          <rect x="470" y="70" width="60" height="100" fill="#57534e" />
          <rect x="560" y="70" width="50" height="50" fill="#bae6fd" stroke="#78716c" strokeWidth="3" />
          {/* Steps */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={130 + i * 60} y={340 - i * 34} width={510 - i * 60} height={60 + i * 34} fill={i % 2 ? '#d6d3d1' : '#c7c3bf'} stroke="#78716c" strokeWidth="2" />
          ))}
          <rect x="0" y="372" width="640" height="28" fill="#a8a29e" />
          {/* Handrail (behind man) */}
          <line x1="150" y1="258" x2="470" y2="78" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          {[160, 280, 400].map((x) => (
            <line key={x} x1={x} y1={258 - (x - 150) * 0.5625} x2={x} y2={340 - Math.floor((x - 130) / 60) * 34} stroke="#475569" strokeWidth="5" />
          ))}
          {/* Man climbing, facing right */}
          <line x1="296" y1="232" x2="286" y2="302" stroke="#1e3a8a" strokeWidth="17" strokeLinecap="round" />
          <polyline points="302,232 334,244 332,268" fill="none" stroke="#1e40af" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="290" cy="304" rx="16" ry="6" fill="#111827" />
          <ellipse cx="338" cy="270" rx="16" ry="6" fill="#111827" />
          <rect x="274" y="148" width="50" height="88" rx="14" fill="#f97316" />
          <circle cx="304" cy="120" r="23" fill="#fdba74" />
          <path d="M280 118 Q282 92 306 94 Q326 96 326 110 Q300 106 280 118 Z" fill="#1f2937" />
          {/* Arm down with closed suitcase */}
          <line x1="284" y1="162" x2="256" y2="218" stroke="#c2410c" strokeWidth="13" strokeLinecap="round" />
          <circle cx="254" cy="222" r="8" fill="#fdba74" />
          <path d="M240 236 L240 224 L268 224 L268 236" fill="none" stroke="#1f2937" strokeWidth="5" />
          <rect x="210" y="236" width="88" height="62" rx="8" fill="#0f766e" stroke="#134e4a" strokeWidth="3" />
          <line x1="232" y1="236" x2="232" y2="298" stroke="#134e4a" strokeWidth="4" />
          <line x1="276" y1="236" x2="276" y2="298" stroke="#134e4a" strokeWidth="4" />
        </svg>
      );

    case 'scene-x4-stacked-chairs':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Căn phòng không có người, hai chồng ghế xếp cao sát tường, một chiếc bàn dài để trống, cửa sổ không có rèm" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          <rect x="0" y="280" width="640" height="120" fill="#d6b48a" />
          <rect x="0" y="272" width="640" height="10" fill="#e2e8f0" />
          {/* Bare window */}
          <rect x="360" y="50" width="200" height="130" fill="#bae6fd" stroke="#64748b" strokeWidth="6" />
          <line x1="460" y1="50" x2="460" y2="180" stroke="#64748b" strokeWidth="5" />
          <line x1="360" y1="115" x2="560" y2="115" stroke="#64748b" strokeWidth="5" />
          {/* Two stacks of chairs against the wall */}
          {[70, 200].map((x) => (
            <g key={x}>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <rect x={x + i * 2} y={206 - i * 22} width="12" height="56" rx="5" fill={i % 2 ? '#1d4ed8' : '#2563eb'} />
                  <rect x={x + i * 2} y={252 - i * 22} width="76" height="12" rx="5" fill={i % 2 ? '#1d4ed8' : '#2563eb'} />
                </g>
              ))}
              <line x1={x + 6} y1="264" x2={x + 2} y2="318" stroke="#475569" strokeWidth="6" />
              <line x1={x + 70} y1="264" x2={x + 76} y2="318" stroke="#475569" strokeWidth="6" />
              <line x1={x + 22} y1="264" x2={x + 20} y2="304" stroke="#94a3b8" strokeWidth="5" />
              <line x1={x + 58} y1="264" x2={x + 60} y2="304" stroke="#94a3b8" strokeWidth="5" />
            </g>
          ))}
          {/* Bare table */}
          <rect x="350" y="256" width="240" height="16" rx="3" fill="#92400e" />
          <rect x="364" y="272" width="12" height="82" fill="#78350f" />
          <rect x="564" y="272" width="12" height="82" fill="#78350f" />
        </svg>
      );

    case 'scene-x4-raking-leaves':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Người đàn ông dùng cào gom lá rụng thành đống trong công viên; xe cút kít để không cạnh lối đi" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          <rect x="0" y="210" width="640" height="190" fill="#a3e635" />
          <path d="M430 400 Q470 300 640 262 L640 320 Q560 344 540 400 Z" fill="#d6d3d1" />
          {/* Autumn trees */}
          {[90, 400, 560].map((x, i) => (
            <g key={x}>
              <rect x={x - 9} y="130" width="18" height="110" fill="#78350f" />
              <circle cx={x} cy="96" r={i === 1 ? 46 : 60} fill={['#ea580c', '#f59e0b', '#dc2626'][i]} />
            </g>
          ))}
          {/* Scattered leaves */}
          {[[40, 300], [90, 340], [150, 290], [360, 300], [410, 350], [330, 360], [60, 370], [470, 250], [250, 376]].map(([x, y]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="8" ry="4" fill="#c2410c" />
          ))}
          {/* Pile of leaves */}
          <path d="M60 330 Q80 272 130 262 Q186 264 206 330 Z" fill="#ea580c" />
          <path d="M84 330 Q104 290 132 284 Q170 290 184 330 Z" fill="#f59e0b" />
          <ellipse cx="112" cy="300" rx="9" ry="5" fill="#b91c1c" />
          <ellipse cx="152" cy="308" rx="9" ry="5" fill="#b91c1c" />
          {/* Rake */}
          <line x1="330" y1="164" x2="222" y2="312" stroke="#a16207" strokeWidth="7" strokeLinecap="round" />
          <path d="M222 312 L196 316 M222 312 L200 326 M222 312 L208 334 M222 312 L220 336 M222 312 L232 334" stroke="#334155" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Man, leaning to rake */}
          <line x1="318" y1="246" x2="304" y2="330" stroke="#1e3a8a" strokeWidth="18" strokeLinecap="round" />
          <line x1="328" y1="246" x2="346" y2="330" stroke="#1e40af" strokeWidth="18" strokeLinecap="round" />
          <ellipse cx="298" cy="336" rx="17" ry="7" fill="#111827" />
          <ellipse cx="342" cy="336" rx="17" ry="7" fill="#111827" />
          <path d="M296 156 Q316 144 342 158 L346 248 L304 248 Z" fill="#15803d" />
          <circle cx="304" cy="126" r="23" fill="#fed7aa" />
          <path d="M280 120 Q284 96 308 98 Q330 102 328 124 L300 114 Z" fill="#7c2d12" />
          <polyline points="306,172 284,200 300,206" fill="none" stroke="#166534" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="336,170 350,196 322,178" fill="none" stroke="#166534" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="298" cy="208" r="8" fill="#fed7aa" />
          <circle cx="322" cy="178" r="8" fill="#fed7aa" />
          {/* Unused wheelbarrow beside path */}
          <path d="M430 276 L540 276 L516 318 L456 318 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <line x1="534" y1="284" x2="592" y2="266" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <circle cx="450" cy="336" r="17" fill="#1f2937" />
          <circle cx="450" cy="336" r="6" fill="#cbd5e1" />
          <line x1="512" y1="318" x2="520" y2="352" stroke="#475569" strokeWidth="6" />
        </svg>
      );

    case 'scene-x4-map-wall':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Một người đàn ông và một người phụ nữ đứng cạnh nhau nhìn vào tấm bản đồ lớn treo trên tường, người phụ nữ chỉ vào bản đồ" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          <rect x="0" y="330" width="640" height="70" fill="#94a3b8" />
          {/* Map */}
          <rect x="190" y="40" width="300" height="190" fill="#ffffff" stroke="#334155" strokeWidth="7" />
          <rect x="202" y="52" width="276" height="166" fill="#dcfce7" />
          <path d="M202 150 Q260 120 320 150 T478 130 L478 164 Q400 184 320 184 T202 182 Z" fill="#7dd3fc" />
          <path d="M240 52 L262 218 M350 52 L338 218 M430 52 L442 218 M202 92 L478 80 M202 206 L478 196" stroke="#f59e0b" strokeWidth="5" fill="none" />
          <circle cx="352" cy="106" r="9" fill="#dc2626" />
          <circle cx="270" cy="110" r="6" fill="#4338ca" />
          <circle cx="446" cy="106" r="6" fill="#4338ca" />
          {/* Bench on the side, empty */}
          <rect x="520" y="290" width="100" height="12" fill="#92400e" />
          <rect x="530" y="302" width="8" height="40" fill="#475569" />
          <rect x="602" y="302" width="8" height="40" fill="#475569" />
          {/* Man from behind */}
          <circle cx="250" cy="190" r="25" fill="#fdba74" />
          <path d="M224 194 Q222 160 250 160 Q278 160 276 194 Q264 208 250 208 Q236 208 224 194 Z" fill="#1f2937" />
          <rect x="214" y="216" width="72" height="96" rx="16" fill="#1d4ed8" />
          <line x1="220" y1="234" x2="212" y2="296" stroke="#1e40af" strokeWidth="14" strokeLinecap="round" />
          <line x1="280" y1="234" x2="288" y2="296" stroke="#1e40af" strokeWidth="14" strokeLinecap="round" />
          <rect x="222" y="310" width="24" height="72" fill="#374151" />
          <rect x="254" y="310" width="24" height="72" fill="#374151" />
          {/* Backpack */}
          <rect x="228" y="228" width="44" height="58" rx="10" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
          {/* Woman from behind, pointing */}
          <line x1="398" y1="240" x2="366" y2="134" stroke="#9d174d" strokeWidth="13" strokeLinecap="round" />
          <circle cx="364" cy="126" r="8" fill="#fed7aa" />
          <circle cx="424" cy="200" r="24" fill="#fed7aa" />
          <path d="M399 202 Q398 172 424 172 Q450 172 449 202 L454 246 L394 246 Z" fill="#78350f" />
          <rect x="390" y="230" width="68" height="86" rx="16" fill="#be185d" />
          <path d="M404 200 L444 200 L448 252 L400 252 Z" fill="#78350f" />
          <line x1="452" y1="244" x2="460" y2="300" stroke="#9d174d" strokeWidth="13" strokeLinecap="round" />
          <rect x="398" y="312" width="22" height="70" fill="#1e293b" />
          <rect x="428" y="312" width="22" height="70" fill="#1e293b" />
        </svg>
      );

    case 'scene-x4-set-tables':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Nhà hàng không có khách, các bàn đã bày sẵn đĩa, dao nĩa và ly không; ghế đẩy sát vào bàn" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fef3c7" />
          <rect x="0" y="230" width="640" height="170" fill="#b08968" />
          {/* Windows */}
          {[50, 260, 470].map((x) => (
            <g key={x}>
              <rect x={x} y="40" width="120" height="110" fill="#bae6fd" stroke="#92400e" strokeWidth="6" />
              <line x1={x + 60} y1="40" x2={x + 60} y2="150" stroke="#92400e" strokeWidth="4" />
            </g>
          ))}
          {/* Hanging lamps */}
          {[215, 425].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="60" stroke="#475569" strokeWidth="4" />
              <path d={`M${x - 24} 86 Q${x} 48 ${x + 24} 86 Z`} fill="#0f766e" />
            </g>
          ))}
          {/* Two set tables */}
          {[30, 340].map((x) => (
            <g key={x}>
              {/* Chairs pushed in */}
              <rect x={x + 40} y="170" width="54" height="70" rx="8" fill="#7c2d12" />
              <rect x={x + 176} y="170" width="54" height="70" rx="8" fill="#7c2d12" />
              {/* Table top */}
              <path d={`M${x + 20} 234 L${x + 250} 234 L${x + 270} 300 L${x} 300 Z`} fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
              <path d={`M${x} 300 L${x + 270} 300 L${x + 262} 336 L${x + 8} 336 Z`} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
              <rect x={x + 22} y="336" width="10" height="48" fill="#57534e" />
              <rect x={x + 238} y="336" width="10" height="48" fill="#57534e" />
              {[72, 198].map((dx) => (
                <g key={dx}>
                  {/* Plate */}
                  <ellipse cx={x + dx} cy="272" rx="34" ry="15" fill="#e0e7ff" stroke="#64748b" strokeWidth="3" />
                  <ellipse cx={x + dx} cy="272" rx="20" ry="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
                  {/* Fork and knife */}
                  <line x1={x + dx - 44} y1="260" x2={x + dx - 48} y2="286" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
                  <line x1={x + dx + 44} y1="260" x2={x + dx + 48} y2="286" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
                  {/* Empty glass */}
                  <path d={`M${x + dx + 22} 218 L${x + dx + 42} 218 L${x + dx + 38} 240 L${x + dx + 26} 240 Z`} fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
                  <line x1={x + dx + 32} y1="240" x2={x + dx + 32} y2="252" stroke="#0284c7" strokeWidth="2.5" />
                  <line x1={x + dx + 24} y1="252" x2={x + dx + 40} y2="252" stroke="#0284c7" strokeWidth="3" />
                </g>
              ))}
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
}
