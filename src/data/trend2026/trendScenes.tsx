import React from 'react';

/** Tranh Part 1 cho bộ Đề Xu Hướng 2026 (vẽ mới, nguyên bản). */
export const TREND_SCENE_IDS = [
  'scene-x-delivery-van',
  'scene-x-empty-meeting-room',
  'scene-x-bicycle-repair',
  'scene-x-store-shelf',
  'scene-x-windowsill-plants',
  'scene-x-streetlight-repair',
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

    default:
      return null;
  }
}
