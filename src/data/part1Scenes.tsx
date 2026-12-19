import React from 'react';
import { TrendSceneSvg } from './trend2026/trendScenes';

interface SceneProps {
  sceneId: string;
}

export const Part1SceneSvg: React.FC<SceneProps> = ({ sceneId }) => {
  // Tranh của bộ Đề Xu Hướng 2026 (trend2026/trendScenes.tsx)
  if (sceneId.startsWith('scene-x-')) return <TrendSceneSvg sceneId={sceneId} />;
  switch (sceneId) {
    case 'scene-office-meeting':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai nhân viên đang xem biểu đồ tại bàn họp có máy tính xách tay mở" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#eef3f8" />
          {/* Window & Wall */}
          <rect x="40" y="32" width="210" height="160" rx="6" fill="#dbeafe" stroke="#64748b" strokeWidth="4" />
          <line x1="145" y1="32" x2="145" y2="192" stroke="#64748b" strokeWidth="3" />
          <line x1="40" y1="112" x2="250" y2="112" stroke="#64748b" strokeWidth="3" />
          {/* Wall Chart Board */}
          <rect x="300" y="38" width="230" height="145" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="4" />
          <polyline points="325,150 365,125 405,135 450,88 505,70" fill="none" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="450" cy="88" r="5" fill="#1d4ed8" />
          <circle cx="505" cy="70" r="5" fill="#1d4ed8" />
          {/* Potted Plant in Corner */}
          <rect x="560" y="235" width="42" height="58" rx="4" fill="#b45309" />
          <ellipse cx="581" cy="215" rx="28" ry="34" fill="#15803d" />
          <ellipse cx="566" cy="200" rx="18" ry="24" fill="#16a34a" />
          {/* Woman Left (seated, pointing at document) */}
          <circle cx="195" cy="182" r="24" fill="#fed7aa" />
          <path d="M170 176 Q195 148 220 176 L222 195 Q215 168 195 168 Q175 168 168 195 Z" fill="#1e293b" />
          <path d="M162 212 Q195 204 228 212 L236 270 L156 270 Z" fill="#1d4ed8" />
          {/* Arm reaching to paper */}
          <path d="M220 228 L272 252" stroke="#1d4ed8" strokeWidth="14" strokeLinecap="round" />
          <circle cx="276" cy="254" r="7" fill="#fed7aa" />
          {/* Man Right (seated, looking at document) */}
          <circle cx="435" cy="180" r="24" fill="#fdba74" />
          <path d="M412 170 Q435 148 458 170 Q445 162 412 170 Z" fill="#334155" />
          <path d="M398 212 Q435 202 472 212 L480 270 L390 270 Z" fill="#334155" />
          <path d="M404 228 L355 252" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
          <circle cx="350" cy="254" r="7" fill="#fdba74" />
          {/* Conference Table */}
          <rect x="120" y="264" width="400" height="24" rx="5" fill="#92400e" />
          <rect x="165" y="288" width="18" height="102" fill="#78350f" />
          <rect x="455" y="288" width="18" height="102" fill="#78350f" />
          {/* Printed Chart Sheet on Table */}
          <rect x="260" y="250" width="105" height="14" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Open Laptop on Table */}
          <polygon points="392,264 432,264 446,222 406,222" fill="#475569" />
          <rect x="382" y="259" width="52" height="5" rx="2" fill="#1e293b" />
          {/* Coffee Cup */}
          <rect x="215" y="246" width="16" height="18" rx="3" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
        </svg>
      );

    case 'scene-warehouse':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Nhân viên mặc áo phản quang đang cầm bảng kẹp giấy kiểm tra các thùng hàng xếp trên kệ" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          {/* Floor */}
          <rect x="0" y="310" width="640" height="90" fill="#cbd5e1" />
          {/* Metal Shelving Rack */}
          <rect x="40" y="45" width="10" height="275" fill="#334155" />
          <rect x="330" y="45" width="10" height="275" fill="#334155" />
          <rect x="40" y="130" width="300" height="9" fill="#475569" />
          <rect x="40" y="220" width="300" height="9" fill="#475569" />
          <rect x="40" y="305" width="300" height="9" fill="#475569" />
          {/* Stacked Cardboard Boxes */}
          <rect x="62" y="65" width="76" height="65" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="148" y="75" width="84" height="55" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="65" y="152" width="90" height="68" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="165" y="162" width="72" height="58" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="246" y="152" width="74" height="68" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <rect x="70" y="240" width="95" height="65" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="176" y="245" width="86" height="60" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          {/* Pallet Jack on Right Floor */}
          <rect x="470" y="295" width="110" height="12" rx="3" fill="#dc2626" />
          <line x1="565" y1="295" x2="590" y2="215" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <circle cx="485" cy="312" r="9" fill="#1e293b" />
          <circle cx="565" cy="312" r="9" fill="#1e293b" />
          {/* Standing Worker Inspecting Shelves with Clipboard */}
          <circle cx="408" cy="138" r="23" fill="#fed7aa" />
          {/* Hard Hat */}
          <path d="M382 134 Q408 106 434 134 Z" fill="#eab308" />
          <rect x="378" y="132" width="60" height="6" rx="3" fill="#ca8a04" />
          {/* Safety Vest Torso */}
          <rect x="380" y="164" width="56" height="84" rx="8" fill="#84cc16" />
          <rect x="380" y="198" width="56" height="10" fill="#f8fafc" />
          {/* Legs */}
          <rect x="384" y="248" width="21" height="84" rx="4" fill="#1e3a8a" />
          <rect x="411" y="248" width="21" height="84" rx="4" fill="#1e3a8a" />
          {/* Clipboard in Hands */}
          <rect x="342" y="192" width="38" height="48" rx="4" fill="#78350f" />
          <rect x="348" y="198" width="26" height="36" fill="#ffffff" />
          <path d="M386 184 L365 212" stroke="#1e3a8a" strokeWidth="12" strokeLinecap="round" />
        </svg>
      );

    case 'scene-cafe-patio':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Sân hiên quán cà phê có bàn ghế trống dưới dù che nắng và một chiếc xe đạp dựng cạnh lan can" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          {/* Cafe Facade & Glass Window */}
          <rect x="30" y="45" width="275" height="265" fill="#f8fafc" stroke="#475569" strokeWidth="4" />
          <rect x="52" y="75" width="230" height="165" fill="#bae6fd" stroke="#475569" strokeWidth="3" />
          {/* Awning */}
          <polygon points="24,45 312,45 326,88 10,88" fill="#1d4ed8" />
          {/* Ground Patio */}
          <rect x="0" y="310" width="640" height="90" fill="#d6d3d1" />
          {/* Umbrella 1 */}
          <line x1="415" y1="125" x2="415" y2="310" stroke="#475569" strokeWidth="6" />
          <path d="M330 135 Q415 72 500 135 Z" fill="#dc2626" />
          {/* Empty Outdoor Table & Two Chairs */}
          <rect x="372" y="248" width="86" height="10" rx="3" fill="#92400e" />
          <rect x="342" y="244" width="12" height="66" rx="2" fill="#78350f" />
          <rect x="342" y="274" width="32" height="8" rx="2" fill="#78350f" />
          <rect x="476" y="244" width="12" height="66" rx="2" fill="#78350f" />
          <rect x="456" y="274" width="32" height="8" rx="2" fill="#78350f" />
          {/* Railing & Parked Bicycle */}
          <rect x="515" y="250" width="110" height="6" fill="#475569" />
          <rect x="525" y="256" width="6" height="54" fill="#475569" />
          <rect x="610" y="256" width="6" height="54" fill="#475569" />
          {/* Bicycle */}
          <circle cx="545" cy="292" r="22" fill="none" stroke="#1e293b" strokeWidth="4" />
          <circle cx="605" cy="292" r="22" fill="none" stroke="#1e293b" strokeWidth="4" />
          <polyline points="545,292 572,268 605,292 578,292 545,292" fill="none" stroke="#0284c7" strokeWidth="4" />
          <line x1="572" y1="268" x2="568" y2="255" stroke="#1e293b" strokeWidth="4" />
          <line x1="598" y1="262" x2="605" y2="292" stroke="#1e293b" strokeWidth="4" />
          {/* Potted Flowers on Sidewalk */}
          <rect x="260" y="275" width="36" height="35" fill="#b45309" />
          <circle cx="278" cy="264" r="16" fill="#16a34a" />
        </svg>
      );

    case 'scene-train-platform':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hành khách đứng chờ sau vạch vàng trên sân ga tàu điện, phía trên có bảng hiển thị giờ tàu" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e2e8f0" />
          {/* Platform Roof */}
          <rect x="0" y="0" width="640" height="42" fill="#334155" />
          {/* Digital Departure Board Hanging */}
          <line x1="210" y1="42" x2="210" y2="68" stroke="#1e293b" strokeWidth="4" />
          <line x1="390" y1="42" x2="390" y2="68" stroke="#1e293b" strokeWidth="4" />
          <rect x="175" y="68" width="250" height="62" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="3" />
          <rect x="192" y="84" width="120" height="10" rx="2" fill="#38bdf8" />
          <rect x="192" y="104" width="175" height="10" rx="2" fill="#fbbf24" />
          {/* Train on Left Track */}
          <rect x="15" y="120" width="150" height="185" rx="14" fill="#1d4ed8" />
          <rect x="35" y="146" width="110" height="58" rx="6" fill="#bfdbfe" />
          <circle cx="52" cy="256" r="10" fill="#fef08a" />
          <circle cx="128" cy="256" r="10" fill="#fef08a" />
          {/* Platform Ground & Yellow Safety Strip */}
          <rect x="180" y="295" width="460" height="105" fill="#94a3b8" />
          <rect x="180" y="295" width="24" height="105" fill="#facc15" />
          {/* Passenger 1 with Suitcase standing behind yellow line */}
          <circle cx="290" cy="182" r="20" fill="#fed7aa" />
          <rect x="268" y="206" width="44" height="66" rx="8" fill="#0f766e" />
          <rect x="272" y="272" width="16" height="58" fill="#1e293b" />
          <rect x="292" y="272" width="16" height="58" fill="#1e293b" />
          <rect x="322" y="268" width="32" height="54" rx="4" fill="#475569" />
          {/* Passenger 2 Checking Watch/Phone */}
          <circle cx="435" cy="188" r="20" fill="#fdba74" />
          <rect x="412" y="212" width="46" height="64" rx="8" fill="#4338ca" />
          <rect x="416" y="276" width="17" height="54" fill="#334155" />
          <rect x="437" y="276" width="17" height="54" fill="#334155" />
          {/* Bench in Background */}
          <rect x="515" y="266" width="96" height="12" rx="3" fill="#78350f" />
          <rect x="526" y="278" width="10" height="32" fill="#334155" />
          <rect x="588" y="278" width="10" height="32" fill="#334155" />
        </svg>
      );

    case 'scene-conference-talk':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Diễn giả đứng tại bục phát biểu chỉ vào màn hình chiếu biểu đồ cột trước khán giả đang ngồi" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          {/* Projection Screen with Bar Chart */}
          <rect x="190" y="28" width="340" height="185" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="5" />
          <rect x="240" y="135" width="42" height="52" fill="#93c5fd" />
          <rect x="305" y="102" width="42" height="85" fill="#3b82f6" />
          <rect x="370" y="75" width="42" height="112" fill="#1d4ed8" />
          <rect x="435" y="54" width="42" height="133" fill="#1e3a8a" />
          {/* Speaker at Podium */}
          <circle cx="115" cy="146" r="22" fill="#fed7aa" />
          <path d="M88 174 Q115 166 142 174 L148 242 L82 242 Z" fill="#1e293b" />
          {/* Speaker Arm pointing to Screen */}
          <path d="M138 188 L198 158" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
          {/* Podium */}
          <rect x="78" y="220" width="76" height="106" rx="4" fill="#78350f" />
          <rect x="68" y="212" width="96" height="12" rx="3" fill="#92400e" />
          {/* Seated Audience Silhouettes */}
          <circle cx="290" cy="276" r="19" fill="#475569" />
          <path d="M258 302 Q290 294 322 302 L330 375 L250 375 Z" fill="#334155" />
          <circle cx="410" cy="276" r="19" fill="#475569" />
          <path d="M378 302 Q410 294 442 302 L450 375 L370 375 Z" fill="#1e293b" />
          <circle cx="530" cy="276" r="19" fill="#475569" />
          <path d="M498 302 Q530 294 562 302 L570 375 L490 375 Z" fill="#334155" />
        </svg>
      );

    case 'scene-airport-gate':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hành khách ngồi chờ tại cổng lên máy bay, bên cạnh có vali kéo và cửa sổ kính nhìn ra cánh máy bay" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e2e8f0" />
          {/* Terminal Window + Airplane Tail/Wing */}
          <rect x="40" y="30" width="380" height="190" rx="6" fill="#bae6fd" stroke="#475569" strokeWidth="4" />
          <line x1="170" y1="30" x2="170" y2="220" stroke="#475569" strokeWidth="3" />
          <line x1="300" y1="30" x2="300" y2="220" stroke="#475569" strokeWidth="3" />
          <polygon points="85,172 280,146 315,172 95,188" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
          <polygon points="215,152 248,104 275,104 256,149" fill="#1d4ed8" />
          {/* Overhead Gate Sign */}
          <rect x="455" y="34" width="150" height="52" rx="6" fill="#0f172a" />
          <text x="530" y="66" textAnchor="middle" fill="#fbbf24" fontSize="22" fontWeight="800">GATE B12</text>
          {/* Terminal Floor */}
          <rect x="0" y="295" width="640" height="105" fill="#cbd5e1" />
          {/* Row of Waiting Chairs */}
          <rect x="75" y="266" width="250" height="14" rx="4" fill="#334155" />
          <rect x="95" y="280" width="10" height="40" fill="#1e293b" />
          <rect x="295" y="280" width="10" height="40" fill="#1e293b" />
          {/* Seated Traveler Reading Tablet */}
          <circle cx="135" cy="196" r="20" fill="#fed7aa" />
          <rect x="112" y="220" width="46" height="52" rx="8" fill="#0f766e" />
          <rect x="114" y="272" width="18" height="46" fill="#1e293b" />
          <rect x="138" y="272" width="18" height="46" fill="#1e293b" />
          {/* Rolling Suitcase Next to Seated Traveler */}
          <rect x="190" y="236" width="44" height="68" rx="6" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
          <line x1="212" y1="212" x2="212" y2="236" stroke="#334155" strokeWidth="4" />
          <rect x="200" y="208" width="24" height="6" rx="2" fill="#1e293b" />
          <circle cx="198" cy="309" r="6" fill="#0f172a" />
          <circle cx="226" cy="309" r="6" fill="#0f172a" />
          {/* Empty Gate Counter on Right */}
          <rect x="445" y="228" width="160" height="72" rx="5" fill="#475569" />
          <rect x="438" y="218" width="174" height="12" rx="3" fill="#1e293b" />
          <rect x="495" y="192" width="44" height="26" rx="2" fill="#0f172a" />
        </svg>
      );

    case 'scene-laboratory':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Kỹ thuật viên mặc áo blouse trắng và đeo kính bảo hộ đang nhỏ dung dịch vào ống nghiệm trên bàn thí nghiệm có kính hiển vi" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          {/* Wall Cabinets */}
          <rect x="40" y="28" width="210" height="105" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          <line x1="145" y1="28" x2="145" y2="133" stroke="#94a3b8" strokeWidth="3" />
          <rect x="415" y="34" width="175" height="96" rx="4" fill="#e0f2fe" stroke="#64748b" strokeWidth="3" />
          {/* Lab Bench */}
          <rect x="40" y="268" width="560" height="22" rx="4" fill="#334155" />
          <rect x="65" y="290" width="510" height="110" fill="#cbd5e1" />
          {/* Microscope on Left */}
          <rect x="95" y="248" width="66" height="20" rx="3" fill="#1e293b" />
          <path d="M142 248 Q162 204 134 176" fill="none" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          <rect x="112" y="160" width="24" height="46" rx="4" transform="rotate(-15 124 183)" fill="#0284c7" />
          {/* Test Tube Rack with Tubes */}
          <rect x="260" y="236" width="110" height="32" rx="3" fill="#94a3b8" />
          <rect x="275" y="200" width="14" height="58" rx="7" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="308" y="200" width="14" height="58" rx="7" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" />
          <rect x="341" y="200" width="14" height="58" rx="7" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          {/* Scientist in Lab Coat & Goggles */}
          <circle cx="435" cy="144" r="24" fill="#fed7aa" />
          {/* Safety Goggles */}
          <rect x="414" y="135" width="42" height="14" rx="5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          {/* White Lab Coat */}
          <path d="M396 174 Q435 166 474 174 L486 268 L384 268 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          {/* Arm Holding Pipette Over Test Tube */}
          <path d="M402 192 L322 186" stroke="#ffffff" strokeWidth="14" strokeLinecap="round" />
          <line x1="316" y1="184" x2="315" y2="202" stroke="#0f172a" strokeWidth="3" />
          <circle cx="319" cy="184" r="7" fill="#93c5fd" />
        </svg>
      );

    case 'scene-construction-site':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai kỹ sư đội mũ bảo hộ vàng đang cúi xem bản vẽ trải trên bàn gỗ trước khu vực giàn giáo và cọc tiêu cam" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          {/* Ground */}
          <rect x="0" y="305" width="640" height="95" fill="#cbd5e1" />
          {/* Scaffolding Structure in Background */}
          <line x1="65" y1="45" x2="65" y2="305" stroke="#475569" strokeWidth="6" />
          <line x1="215" y1="45" x2="215" y2="305" stroke="#475569" strokeWidth="6" />
          <line x1="65" y1="120" x2="215" y2="120" stroke="#64748b" strokeWidth="8" />
          <line x1="65" y1="210" x2="215" y2="210" stroke="#64748b" strokeWidth="8" />
          {/* Orange Safety Cones */}
          <polygon points="88,305 104,255 118,305" fill="#ea580c" />
          <rect x="82" y="302" width="42" height="6" fill="#c2410c" />
          <polygon points="555,305 571,255 585,305" fill="#ea580c" />
          <rect x="549" y="302" width="42" height="6" fill="#c2410c" />
          {/* Worker 1 (Left) */}
          <circle cx="290" cy="148" r="22" fill="#fed7aa" />
          <path d="M265 144 Q290 116 315 144 Z" fill="#eab308" />
          <rect x="264" y="172" width="52" height="76" rx="8" fill="#f97316" />
          {/* Worker 2 (Right) */}
          <circle cx="465" cy="148" r="22" fill="#fdba74" />
          <path d="M440 144 Q465 116 490 144 Z" fill="#eab308" />
          <rect x="439" y="172" width="52" height="76" rx="8" fill="#1d4ed8" />
          {/* Worktable & Unrolled Blueprint */}
          <rect x="245" y="246" width="265" height="16" rx="3" fill="#92400e" />
          <rect x="270" y="262" width="14" height="58" fill="#78350f" />
          <rect x="470" y="262" width="14" height="58" fill="#78350f" />
          <rect x="302" y="234" width="145" height="12" rx="2" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
          <path d="M312 204 L344 236" stroke="#f97316" strokeWidth="12" strokeLinecap="round" />
          <path d="M442 204 L412 236" stroke="#1d4ed8" strokeWidth="12" strokeLinecap="round" />
        </svg>
      );

    case 'scene-hotel-lobby':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Nhân viên lễ tân đứng sau quầy đón tiếp trong sảnh khách sạn có cây cảnh và đèn thả trần" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fef3c7" />
          {/* Hanging Pendant Lights */}
          <line x1="210" y1="0" x2="210" y2="75" stroke="#334155" strokeWidth="3" />
          <path d="M188 75 Q210 55 232 75 Z" fill="#eab308" />
          <line x1="410" y1="0" x2="410" y2="75" stroke="#334155" strokeWidth="3" />
          <path d="M388 75 Q410 55 432 75 Z" fill="#eab308" />
          {/* Floor */}
          <rect x="0" y="308" width="640" height="92" fill="#e2e8f0" />
          {/* Potted Plant */}
          <rect x="520" y="246" width="48" height="62" rx="4" fill="#92400e" />
          <ellipse cx="544" cy="218" rx="34" ry="38" fill="#15803d" />
          {/* Receptionist Behind Desk */}
          <circle cx="245" cy="166" r="22" fill="#fed7aa" />
          <rect x="218" y="192" width="54" height="58" rx="8" fill="#1e293b" />
          {/* Front Reception Desk */}
          <rect x="130" y="232" width="245" height="82" rx="6" fill="#78350f" />
          <rect x="122" y="224" width="261" height="12" rx="3" fill="#92400e" />
          {/* Guest Standing with Rolling Suitcase */}
          <circle cx="435" cy="162" r="22" fill="#fdba74" />
          <rect x="410" y="188" width="50" height="72" rx="8" fill="#0f766e" />
          <rect x="414" y="260" width="18" height="56" fill="#1e293b" />
          <rect x="438" y="260" width="18" height="56" fill="#1e293b" />
          <rect x="476" y="252" width="38" height="62" rx="5" fill="#475569" />
          <line x1="495" y1="226" x2="495" y2="252" stroke="#1e293b" strokeWidth="4" />
          <path d="M414 206 L360 220" stroke="#0f766e" strokeWidth="12" strokeLinecap="round" />
        </svg>
      );

    case 'scene-library-study':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai người đang ngồi đọc tài liệu đối diện nhau tại bàn thư viện có đèn bàn sáng và giá sách phía sau" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          {/* Background Bookcase */}
          <rect x="55" y="32" width="530" height="165" rx="4" fill="#78350f" />
          <rect x="70" y="48" width="500" height="62" fill="#451a03" />
          <rect x="70" y="122" width="500" height="62" fill="#451a03" />
          <rect x="85" y="56" width="18" height="54" fill="#3b82f6" />
          <rect x="108" y="60" width="16" height="50" fill="#dc2626" />
          <rect x="129" y="54" width="20" height="56" fill="#16a34a" />
          <rect x="480" y="130" width="18" height="54" fill="#f59e0b" />
          <rect x="502" y="132" width="22" height="52" fill="#2563eb" />
          {/* Seated Reader Left */}
          <circle cx="195" cy="196" r="22" fill="#fed7aa" />
          <rect x="165" y="222" width="60" height="54" rx="10" fill="#4338ca" />
          {/* Seated Reader Right */}
          <circle cx="445" cy="196" r="22" fill="#fdba74" />
          <rect x="415" y="222" width="60" height="54" rx="10" fill="#0f766e" />
          {/* Study Table */}
          <rect x="115" y="268" width="410" height="20" rx="4" fill="#92400e" />
          <rect x="150" y="288" width="18" height="100" fill="#78350f" />
          <rect x="470" y="288" width="18" height="100" fill="#78350f" />
          {/* Open Notebooks & Desk Lamp */}
          <rect x="195" y="256" width="64" height="12" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="378" y="256" width="64" height="12" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="305" y="258" width="30" height="10" rx="2" fill="#1e293b" />
          <line x1="320" y1="258" x2="320" y2="210" stroke="#334155" strokeWidth="5" />
          <path d="M298 214 Q320 192 342 214 Z" fill="#16a34a" />
        </svg>
      );

    case 'scene-farmers-market':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Quầy bán trái cây ngoài trời có mái che kẻ sọc và các thùng gỗ xếp hoa quả, người bán đưa túi giấy cho khách" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          <rect x="0" y="305" width="640" height="95" fill="#d6d3d1" />
          {/* Market Stall Frame & Striped Awning */}
          <rect x="55" y="95" width="10" height="215" fill="#78350f" />
          <rect x="385" y="95" width="10" height="215" fill="#78350f" />
          <polygon points="35,55 415,55 430,108 20,108" fill="#dc2626" />
          <polygon points="105,55 165,55 170,108 100,108" fill="#ffffff" />
          <polygon points="235,55 295,55 300,108 230,108" fill="#ffffff" />
          {/* Vendor Behind Display Table */}
          <circle cx="220" cy="156" r="22" fill="#fed7aa" />
          <rect x="192" y="182" width="56" height="62" rx="8" fill="#15803d" />
          {/* Display Table & Fruit Crates */}
          <rect x="65" y="232" width="320" height="75" rx="4" fill="#92400e" />
          <rect x="85" y="204" width="76" height="32" rx="3" fill="#b45309" />
          <circle cx="105" cy="202" r="11" fill="#dc2626" />
          <circle cx="124" cy="202" r="11" fill="#ef4444" />
          <circle cx="142" cy="202" r="11" fill="#dc2626" />
          <rect x="275" y="204" width="84" height="32" rx="3" fill="#b45309" />
          <circle cx="295" cy="202" r="11" fill="#f59e0b" />
          <circle cx="316" cy="202" r="11" fill="#fbbf24" />
          <circle cx="337" cy="202" r="11" fill="#f59e0b" />
          {/* Shopper Receiving Paper Bag */}
          <circle cx="485" cy="164" r="22" fill="#fdba74" />
          <rect x="458" y="190" width="54" height="72" rx="8" fill="#1d4ed8" />
          <rect x="462" y="262" width="19" height="54" fill="#1e293b" />
          <rect x="489" y="262" width="19" height="54" fill="#1e293b" />
          <rect x="394" y="196" width="28" height="34" rx="2" fill="#d97706" />
          <path d="M244 198 L392 206" stroke="#15803d" strokeWidth="11" strokeLinecap="round" />
          <path d="M462 206 L422 212" stroke="#1d4ed8" strokeWidth="11" strokeLinecap="round" />
        </svg>
      );

    case 'scene-architect-studio':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai kiến trúc sư đang xem bản vẽ kỹ thuật trải rộng trên bàn vẽ cùng đèn bàn và ống cuộn bản vẽ" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f1f5f9" />
          <rect x="0" y="305" width="640" height="95" fill="#cbd5e1" />
          {/* Wall Elevation Drawings */}
          <rect x="46" y="36" width="160" height="110" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="3" />
          <path d="M70 125 L70 72 L125 55 L180 72 L180 125 Z" fill="none" stroke="#1d4ed8" strokeWidth="3" />
          <rect x="230" y="36" width="145" height="110" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="3" />
          <line x1="250" y1="70" x2="355" y2="70" stroke="#64748b" strokeWidth="3" />
          <line x1="250" y1="95" x2="340" y2="95" stroke="#64748b" strokeWidth="3" />
          <line x1="250" y1="120" x2="315" y2="120" stroke="#64748b" strokeWidth="3" />
          {/* Desk Lamp */}
          <line x1="540" y1="238" x2="565" y2="145" stroke="#334155" strokeWidth="6" />
          <line x1="565" y1="145" x2="505" y2="132" stroke="#334155" strokeWidth="6" />
          <polygon points="482,132 518,122 508,154 472,148" fill="#1e293b" />
          {/* Rolled Blueprint Tubes */}
          <rect x="44" y="218" width="44" height="92" rx="6" fill="#475569" />
          <rect x="52" y="180" width="12" height="44" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <rect x="68" y="172" width="12" height="52" rx="4" fill="#dbeafe" stroke="#60a5fa" strokeWidth="2" />
          {/* Architect Left */}
          <circle cx="205" cy="148" r="23" fill="#fed7aa" />
          <path d="M182 142 Q205 116 228 142 Z" fill="#1e293b" />
          <path d="M174 176 Q205 168 236 176 L246 244 L168 244 Z" fill="#0f766e" />
          <path d="M226 196 L282 226" stroke="#0f766e" strokeWidth="13" strokeLinecap="round" />
          {/* Architect Right */}
          <circle cx="418" cy="146" r="23" fill="#fdba74" />
          <path d="M394 140 Q418 114 442 140 Z" fill="#334155" />
          <path d="M386 176 Q418 168 450 176 L458 244 L378 244 Z" fill="#1e3a8a" />
          <path d="M394 196 L342 226" stroke="#1e3a8a" strokeWidth="13" strokeLinecap="round" />
          {/* Drafting Table + Spread Blueprint */}
          <rect x="115" y="236" width="435" height="22" rx="4" fill="#92400e" />
          <rect x="150" y="258" width="18" height="106" fill="#78350f" />
          <rect x="495" y="258" width="18" height="106" fill="#78350f" />
          <polygon points="220,236 420,236 440,214 240,214" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
        </svg>
      );

    case 'scene-factory-line':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai kỹ thuật viên đeo kính bảo hộ đang kiểm tra các thùng hàng chạy trên băng chuyền trong nhà máy" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e2e8f0" />
          <rect x="0" y="305" width="640" height="95" fill="#94a3b8" />
          {/* Factory Window Strip */}
          <rect x="36" y="28" width="568" height="58" rx="4" fill="#dbeafe" stroke="#64748b" strokeWidth="3" />
          {/* Technician Left */}
          <circle cx="210" cy="142" r="23" fill="#fed7aa" />
          <rect x="195" y="136" width="30" height="9" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <rect x="180" y="170" width="60" height="72" rx="8" fill="#1d4ed8" />
          {/* Technician Right */}
          <circle cx="430" cy="142" r="23" fill="#fdba74" />
          <rect x="415" y="136" width="30" height="9" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <rect x="400" y="170" width="60" height="72" rx="8" fill="#0f766e" />
          {/* Conveyor Belt */}
          <rect x="24" y="242" width="592" height="28" rx="14" fill="#334155" />
          <circle cx="62" cy="256" r="8" fill="#cbd5e1" />
          <circle cx="170" cy="256" r="8" fill="#cbd5e1" />
          <circle cx="280" cy="256" r="8" fill="#cbd5e1" />
          <circle cx="390" cy="256" r="8" fill="#cbd5e1" />
          <circle cx="500" cy="256" r="8" fill="#cbd5e1" />
          <circle cx="585" cy="256" r="8" fill="#cbd5e1" />
          <rect x="90" y="270" width="16" height="82" fill="#475569" />
          <rect x="315" y="270" width="16" height="82" fill="#475569" />
          <rect x="530" y="270" width="16" height="82" fill="#475569" />
          {/* Cartons Moving Along Belt */}
          <rect x="82" y="192" width="74" height="50" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <rect x="248" y="186" width="84" height="56" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x="470" y="192" width="78" height="50" fill="#d97706" stroke="#92400e" strokeWidth="2" />
        </svg>
      );

    case 'scene-expo-booth':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Khách tham quan đang xem tài liệu giới thiệu tại gian hàng triển lãm có biểu ngữ treo phía sau" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          <rect x="0" y="315" width="640" height="85" fill="#e2e8f0" />
          {/* Hanging Exhibition Banner */}
          <rect x="85" y="26" width="470" height="72" rx="6" fill="#1e3a8a" />
          <rect x="135" y="48" width="210" height="14" rx="4" fill="#93c5fd" />
          <rect x="135" y="70" width="140" height="10" rx="4" fill="#dbeafe" />
          {/* Vertical Display Stand */}
          <rect x="74" y="118" width="120" height="197" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="92" y="138" width="84" height="62" rx="4" fill="#dbeafe" />
          <rect x="92" y="214" width="84" height="12" rx="3" fill="#94a3b8" />
          <rect x="92" y="236" width="64" height="10" rx="3" fill="#cbd5e1" />
          {/* Booth Staff Behind Counter */}
          <circle cx="310" cy="166" r="22" fill="#fed7aa" />
          <path d="M282 194 Q310 186 338 194 L344 252 L276 252 Z" fill="#1d4ed8" />
          {/* Visitors Facing Counter */}
          <circle cx="468" cy="158" r="22" fill="#fdba74" />
          <rect x="442" y="184" width="52" height="76" rx="8" fill="#0f766e" />
          <rect x="448" y="260" width="16" height="68" fill="#1e293b" />
          <rect x="472" y="260" width="16" height="68" fill="#1e293b" />
          {/* Brochure Counter */}
          <rect x="220" y="246" width="210" height="78" rx="6" fill="#1e293b" />
          <rect x="242" y="234" width="44" height="12" rx="2" fill="#ffffff" />
          <rect x="298" y="234" width="44" height="12" rx="2" fill="#fef3c7" />
          <rect x="354" y="234" width="44" height="12" rx="2" fill="#dbeafe" />
        </svg>
      );

    case 'scene-pharmacy-counter':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Dược sĩ mặc áo blouse trắng đang trao túi thuốc qua quầy trước kệ dược phẩm" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f0fdf4" />
          <rect x="0" y="315" width="640" height="85" fill="#e2e8f0" />
          {/* Medicine Shelves */}
          <rect x="42" y="36" width="280" height="196" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          <line x1="42" y1="100" x2="322" y2="100" stroke="#94a3b8" strokeWidth="3" />
          <line x1="42" y1="164" x2="322" y2="164" stroke="#94a3b8" strokeWidth="3" />
          <rect x="60" y="64" width="24" height="34" rx="4" fill="#16a34a" />
          <rect x="94" y="58" width="24" height="40" rx="4" fill="#2563eb" />
          <rect x="128" y="68" width="24" height="30" rx="4" fill="#f59e0b" />
          <rect x="172" y="126" width="28" height="36" rx="4" fill="#0d9488" />
          <rect x="210" y="120" width="24" height="42" rx="4" fill="#dc2626" />
          {/* Pharmacy Cross Sign */}
          <rect x="490" y="42" width="90" height="90" rx="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
          <rect x="525" y="58" width="20" height="58" rx="3" fill="#16a34a" />
          <rect x="506" y="77" width="58" height="20" rx="3" fill="#16a34a" />
          {/* Pharmacist */}
          <circle cx="242" cy="166" r="22" fill="#fed7aa" />
          <path d="M212 192 Q242 184 272 192 L280 256 L204 256 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" />
          {/* Customer */}
          <circle cx="445" cy="164" r="22" fill="#fdba74" />
          <rect x="418" y="190" width="54" height="72" rx="8" fill="#334155" />
          <rect x="424" y="262" width="18" height="64" fill="#1e293b" />
          <rect x="448" y="262" width="18" height="64" fill="#1e293b" />
          {/* Counter & Prescription Bag */}
          <rect x="140" y="246" width="250" height="80" rx="6" fill="#0f766e" />
          <rect x="326" y="206" width="38" height="40" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        </svg>
      );

    case 'scene-hotel-checkin':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Khách hàng đang kéo vali về phía quầy lễ tân khách sạn có chậu cây cảnh trang trí" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fefce8" />
          <rect x="0" y="310" width="640" height="90" fill="#e7e5e4" />
          {/* Reception Backdrop */}
          <rect x="290" y="42" width="300" height="190" rx="6" fill="#78350f" />
          <rect x="355" y="74" width="170" height="26" rx="4" fill="#fbbf24" />
          {/* Receptionist */}
          <circle cx="440" cy="176" r="21" fill="#fed7aa" />
          <path d="M412 202 Q440 194 468 202 L474 246 L406 246 Z" fill="#1e293b" />
          {/* Reception Desk */}
          <rect x="285" y="236" width="308" height="84" rx="6" fill="#92400e" />
          {/* Potted Palm */}
          <rect x="52" y="246" width="44" height="68" rx="5" fill="#b45309" />
          <ellipse cx="74" cy="212" rx="34" ry="44" fill="#15803d" />
          {/* Guest Rolling Suitcase */}
          <circle cx="195" cy="148" r="22" fill="#fdba74" />
          <rect x="170" y="174" width="52" height="78" rx="8" fill="#1d4ed8" />
          <rect x="176" y="252" width="16" height="68" fill="#1e293b" />
          <rect x="200" y="252" width="16" height="68" fill="#1e293b" />
          {/* Rolling Suitcase */}
          <line x1="168" y1="224" x2="146" y2="256" stroke="#334155" strokeWidth="5" />
          <rect x="116" y="252" width="48" height="62" rx="6" fill="#475569" />
          <circle cx="126" cy="318" r="6" fill="#0f172a" />
          <circle cx="154" cy="318" r="6" fill="#0f172a" />
        </svg>
      );

    case 'scene-hospital-lab':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Nhà nghiên cứu đang soi kính hiển vi tại bàn thí nghiệm có giá ống nghiệm" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#eff6ff" />
          <rect x="0" y="310" width="640" height="90" fill="#cbd5e1" />
          {/* Overhead Cabinets */}
          <rect x="54" y="34" width="230" height="86" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          <line x1="169" y1="34" x2="169" y2="120" stroke="#94a3b8" strokeWidth="3" />
          <rect x="340" y="34" width="246" height="86" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          {/* Researcher Seated */}
          <circle cx="225" cy="158" r="23" fill="#fed7aa" />
          <path d="M192 186 Q225 178 258 186 L268 256 L184 256 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.5" />
          {/* Lab Bench */}
          <rect x="64" y="250" width="512" height="22" rx="4" fill="#334155" />
          <rect x="96" y="272" width="22" height="92" fill="#475569" />
          <rect x="520" y="272" width="22" height="92" fill="#475569" />
          {/* Microscope */}
          <rect x="292" y="236" width="64" height="14" rx="3" fill="#1e293b" />
          <path d="M336 236 Q356 202 328 176" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="306" y1="166" x2="328" y2="210" stroke="#0f172a" strokeWidth="12" strokeLinecap="round" />
          {/* Test Tube Rack */}
          <rect x="418" y="220" width="110" height="30" rx="3" fill="#94a3b8" />
          <rect x="434" y="182" width="12" height="58" rx="6" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <rect x="460" y="182" width="12" height="58" rx="6" fill="#4ade80" stroke="#16a34a" strokeWidth="2" />
          <rect x="486" y="182" width="12" height="58" rx="6" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
        </svg>
      );

    case 'scene-cargo-port':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Các container hàng hóa xếp chồng cạnh cần cẩu cao tại bến cảng có tàu chở hàng neo đậu" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#dbeafe" />
          {/* Harbor Water */}
          <rect x="0" y="270" width="640" height="130" fill="#0284c7" />
          {/* Dock Pier */}
          <rect x="0" y="246" width="420" height="68" fill="#64748b" />
          {/* Tall Port Crane */}
          <line x1="295" y1="246" x2="295" y2="52" stroke="#dc2626" strokeWidth="10" />
          <line x1="255" y1="246" x2="295" y2="95" stroke="#dc2626" strokeWidth="7" />
          <line x1="240" y1="68" x2="545" y2="68" stroke="#dc2626" strokeWidth="9" />
          <line x1="465" y1="68" x2="465" y2="155" stroke="#334155" strokeWidth="3" />
          <rect x="430" y="155" width="70" height="34" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          {/* Stacked Shipping Containers */}
          <rect x="42" y="196" width="96" height="50" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
          <rect x="144" y="196" width="96" height="50" fill="#15803d" stroke="#14532d" strokeWidth="2" />
          <rect x="64" y="146" width="96" height="50" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
          {/* Cargo Vessel */}
          <polygon points="405,270 618,270 594,308 424,308" fill="#1e293b" />
          <rect x="438" y="236" width="136" height="34" fill="#0f766e" />
          <rect x="546" y="192" width="42" height="78" fill="#ffffff" stroke="#475569" strokeWidth="2" />
        </svg>
      );

    case 'scene-solar-roof':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai công nhân đội mũ bảo hộ đang lắp đặt các tấm pin năng lượng mặt trời trên mái tòa nhà" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          <circle cx="562" cy="64" r="32" fill="#facc15" />
          {/* Commercial Rooftop */}
          <polygon points="20,275 620,275 640,400 0,400" fill="#94a3b8" />
          {/* Solar Panel Array */}
          <polygon points="62,282 225,282 252,202 88,202" fill="#1e3a8a" stroke="#e2e8f0" strokeWidth="3" />
          <line x1="142" y1="202" x2="116" y2="282" stroke="#60a5fa" strokeWidth="2" />
          <line x1="196" y1="202" x2="170" y2="282" stroke="#60a5fa" strokeWidth="2" />
          <polygon points="274,282 438,282 465,202 302,202" fill="#1e3a8a" stroke="#e2e8f0" strokeWidth="3" />
          <line x1="356" y1="202" x2="330" y2="282" stroke="#60a5fa" strokeWidth="2" />
          <line x1="410" y1="202" x2="384" y2="282" stroke="#60a5fa" strokeWidth="2" />
          {/* Worker 1 */}
          <circle cx="496" cy="176" r="20" fill="#fed7aa" />
          <path d="M474 170 Q496 148 518 170 Z" fill="#facc15" />
          <rect x="472" y="200" width="48" height="66" rx="8" fill="#ea580c" />
          <rect x="478" y="266" width="15" height="58" fill="#1e293b" />
          <rect x="499" y="266" width="15" height="58" fill="#1e293b" />
          {/* Worker 2 */}
          <circle cx="570" cy="184" r="20" fill="#fdba74" />
          <path d="M548 178 Q570 156 592 178 Z" fill="#facc15" />
          <rect x="546" y="208" width="48" height="64" rx="8" fill="#ea580c" />
          <rect x="552" y="272" width="15" height="54" fill="#1e293b" />
          <rect x="573" y="272" width="15" height="54" fill="#1e293b" />
        </svg>
      );

    case 'scene-bridge-walkway':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Người đi bộ đang băng qua cầu đi bộ dây văng bắc qua con sông" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#e0f2fe" />
          {/* River Below */}
          <rect x="0" y="286" width="640" height="114" fill="#38bdf8" />
          {/* Bridge Towers & Suspension Cables */}
          <rect x="130" y="52" width="22" height="234" fill="#475569" />
          <rect x="488" y="52" width="22" height="234" fill="#475569" />
          <path d="M20 220 Q141 72 141 72 Q320 218 499 72 Q499 72 620 220" fill="none" stroke="#334155" strokeWidth="5" />
          <line x1="220" y1="158" x2="220" y2="236" stroke="#64748b" strokeWidth="2.5" />
          <line x1="320" y1="176" x2="320" y2="236" stroke="#64748b" strokeWidth="2.5" />
          <line x1="420" y1="158" x2="420" y2="236" stroke="#64748b" strokeWidth="2.5" />
          {/* Bridge Deck & Railing */}
          <rect x="0" y="236" width="640" height="24" fill="#64748b" />
          <line x1="0" y1="210" x2="640" y2="210" stroke="#334155" strokeWidth="4" />
          {/* Pedestrians Walking */}
          <circle cx="246" cy="176" r="16" fill="#fed7aa" />
          <rect x="230" y="194" width="32" height="44" rx="6" fill="#1d4ed8" />
          <circle cx="366" cy="178" r="16" fill="#fdba74" />
          <rect x="350" y="196" width="32" height="42" rx="6" fill="#0f766e" />
        </svg>
      );

    case 'scene-podcast-studio':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Hai người dẫn chương trình đeo tai nghe đang nói vào micro gắn tay đòn trong phòng thu âm" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#1e293b" />
          {/* Acoustic Wall Panels */}
          <rect x="52" y="38" width="120" height="120" rx="6" fill="#334155" />
          <rect x="192" y="38" width="120" height="120" rx="6" fill="#334155" />
          <rect x="332" y="38" width="120" height="120" rx="6" fill="#334155" />
          {/* ON AIR Sign */}
          <rect x="484" y="48" width="110" height="42" rx="6" fill="#dc2626" />
          <rect x="506" y="64" width="66" height="10" rx="3" fill="#fee2e2" />
          {/* Host Left */}
          <circle cx="196" cy="176" r="24" fill="#fed7aa" />
          <path d="M168 176 A28 28 0 0 1 224 176" fill="none" stroke="#94a3b8" strokeWidth="6" />
          <rect x="164" y="206" width="64" height="68" rx="10" fill="#2563eb" />
          {/* Host Right */}
          <circle cx="444" cy="176" r="24" fill="#fdba74" />
          <path d="M416 176 A28 28 0 0 1 472 176" fill="none" stroke="#94a3b8" strokeWidth="6" />
          <rect x="412" y="206" width="64" height="68" rx="10" fill="#0d9488" />
          {/* Studio Desk & Boom Microphones */}
          <rect x="92" y="272" width="456" height="24" rx="5" fill="#475569" />
          <line x1="286" y1="272" x2="254" y2="210" stroke="#cbd5e1" strokeWidth="5" />
          <ellipse cx="246" cy="204" rx="12" ry="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="354" y1="272" x2="386" y2="210" stroke="#cbd5e1" strokeWidth="5" />
          <ellipse cx="394" cy="204" rx="12" ry="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2" />
        </svg>
      );

    case 'scene-courtroom-meeting':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Ba lãnh đạo đang ngồi quanh bàn họp bằng gỗ xem hồ sơ và ký kết tài liệu" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#f8fafc" />
          {/* Wood Panel Wall */}
          <rect x="36" y="30" width="568" height="175" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          {/* Three Executives */}
          <circle cx="176" cy="168" r="22" fill="#fed7aa" />
          <rect x="148" y="194" width="56" height="66" rx="8" fill="#1e293b" />
          <circle cx="320" cy="162" r="22" fill="#fdba74" />
          <rect x="292" y="188" width="56" height="72" rx="8" fill="#1e3a8a" />
          <circle cx="464" cy="168" r="22" fill="#fed7aa" />
          <rect x="436" y="194" width="56" height="66" rx="8" fill="#334155" />
          {/* Boardroom Table & Legal Folders */}
          <rect x="86" y="254" width="468" height="28" rx="6" fill="#78350f" />
          <rect x="132" y="282" width="22" height="92" fill="#451a03" />
          <rect x="486" y="282" width="22" height="92" fill="#451a03" />
          <rect x="152" y="242" width="68" height="12" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="286" y="242" width="76" height="12" rx="2" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
          <rect x="424" y="242" width="68" height="12" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );

    case 'scene-summit-stage':
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Diễn giả đang đứng phát biểu tại bục thuyết trình phía trước màn hình chiếu lớn hiển thị biểu đồ cột" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#0f172a" />
          {/* Wide Projection Screen */}
          <rect x="150" y="34" width="430" height="205" rx="6" fill="#ffffff" stroke="#38bdf8" strokeWidth="4" />
          <rect x="210" y="150" width="48" height="64" rx="3" fill="#93c5fd" />
          <rect x="284" y="122" width="48" height="92" rx="3" fill="#3b82f6" />
          <rect x="358" y="92" width="48" height="122" rx="3" fill="#1d4ed8" />
          <rect x="432" y="68" width="48" height="146" rx="3" fill="#0f766e" />
          {/* Stage Floor */}
          <rect x="0" y="300" width="640" height="100" fill="#1e293b" />
          {/* Keynote Speaker at Podium */}
          <circle cx="116" cy="176" r="22" fill="#fed7aa" />
          <rect x="90" y="202" width="52" height="72" rx="8" fill="#1d4ed8" />
          <rect x="86" y="240" width="64" height="84" rx="4" fill="#64748b" />
          <line x1="116" y1="240" x2="122" y2="212" stroke="#e2e8f0" strokeWidth="3" />
        </svg>
      );

    case 'scene-bookstore-display':
    default:
      return (
        <svg viewBox="0 0 640 400" role="img" aria-label="Khách hàng đang cầm sách xem gần kệ trưng bày gỗ trong cửa hàng sách có thang tựa vào giá" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#fef3c7" />
          <rect x="0" y="320" width="640" height="80" fill="#d6d3d1" />
          {/* Tall Wooden Bookcase */}
          <rect x="60" y="36" width="290" height="284" rx="4" fill="#92400e" />
          <rect x="76" y="54" width="258" height="68" fill="#451a03" />
          <rect x="76" y="138" width="258" height="68" fill="#451a03" />
          <rect x="76" y="222" width="258" height="68" fill="#451a03" />
          {/* Books on Shelves */}
          <rect x="86" y="64" width="18" height="58" fill="#dc2626" />
          <rect x="108" y="68" width="16" height="54" fill="#2563eb" />
          <rect x="128" y="62" width="20" height="60" fill="#16a34a" />
          <rect x="152" y="70" width="18" height="52" fill="#f59e0b" />
          <rect x="210" y="148" width="18" height="58" fill="#0284c7" />
          <rect x="232" y="146" width="22" height="60" fill="#b91c1c" />
          <rect x="260" y="152" width="16" height="54" fill="#ca8a04" />
          {/* Wooden Ladder Leaning Against Shelf */}
          <line x1="286" y1="88" x2="340" y2="320" stroke="#b45309" strokeWidth="8" strokeLinecap="round" />
          <line x1="322" y1="88" x2="376" y2="320" stroke="#b45309" strokeWidth="8" strokeLinecap="round" />
          <line x1="296" y1="130" x2="332" y2="130" stroke="#d97706" strokeWidth="6" />
          <line x1="308" y1="185" x2="344" y2="185" stroke="#d97706" strokeWidth="6" />
          <line x1="321" y1="240" x2="357" y2="240" stroke="#d97706" strokeWidth="6" />
          {/* Customer Holding Open Book */}
          <circle cx="478" cy="144" r="23" fill="#fed7aa" />
          <path d="M454 138 Q478 112 502 138 Z" fill="#334155" />
          <rect x="448" y="170" width="60" height="82" rx="10" fill="#0f766e" />
          <rect x="454" y="252" width="20" height="78" fill="#1e293b" />
          <rect x="482" y="252" width="20" height="78" fill="#1e293b" />
          {/* Open Book */}
          <polygon points="418,198 446,192 446,226 418,232" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <polygon points="446,192 474,198 474,232 446,226" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
        </svg>
      );
  }
};
