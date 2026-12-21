import React from 'react'

interface KneeFootSvgProps {
  selectedId?: string | null
  onSelectPoint?: (id: string) => void
  showPins?: boolean
}

export const KneeFootSvg: React.FC<KneeFootSvgProps> = ({
  selectedId,
  onSelectPoint,
  showPins = true,
}) => {
  const points = [
    { id: 'sp10', name: '혈해 (SP10)', x: 230, y: 150, labelX: 88, labelY: 146, side: 'left' as const },
    { id: 'ex-le5', name: '독비 (내·외슬안)', x: 275, y: 232, labelX: 356, labelY: 228, side: 'right' as const },
    { id: 'sp9', name: '음릉천 (SP9)', x: 245, y: 298, labelX: 72, labelY: 294, side: 'left' as const },
    { id: 'sp6', name: '삼음교 (SP6)', x: 250, y: 416, labelX: 72, labelY: 412, side: 'left' as const },
    { id: 'lr3', name: '태충 (LR3)', x: 565, y: 316, labelX: 565, labelY: 190, side: 'top' as const },
    { id: 'ki1', name: '용천 (KI1)', x: 820, y: 258, labelX: 820, labelY: 145, side: 'top' as const },
  ]

  return (
    <svg
      viewBox="0 0 1000 560"
      className="w-full h-auto block select-none rounded-xl bg-[#F5F1E8]"
      role="img"
      aria-label="무릎 정강이 발등 발바닥 주요 경혈 도해"
    >
      <defs>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4DFC8" />
          <stop offset="100%" stopColor="#E6C3A1" />
        </linearGradient>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1E2421" floodOpacity="0.08" />
        </filter>
      </defs>

      {/* Panel cards */}
      <rect x="20" y="20" width="415" height="520" rx="18" fill="#FFFDF9" stroke="#E5DEC9" strokeWidth="1.5" />
      <rect x="455" y="20" width="245" height="520" rx="18" fill="#FFFDF9" stroke="#E5DEC9" strokeWidth="1.5" />
      <rect x="720" y="20" width="260" height="520" rx="18" fill="#FFFDF9" stroke="#E5DEC9" strokeWidth="1.5" />

      {/* Section Headers */}
      <text x="228" y="54" textAnchor="middle" fill="#1E2421" fontSize="17" fontWeight="700">
        무릎 · 정강이 안쪽 (비경·위경)
      </text>
      <text x="228" y="75" textAnchor="middle" fill="#6B726E" fontSize="12">
        퇴행성 무릎 통증 · 하체 부종 · 안면홍조
      </text>

      <text x="577" y="54" textAnchor="middle" fill="#1E2421" fontSize="17" fontWeight="700">
        발등 (간경)
      </text>
      <text x="577" y="75" textAnchor="middle" fill="#6B726E" fontSize="12">
        간 피로 · 숙취 · 스트레스
      </text>

      <text x="850" y="54" textAnchor="middle" fill="#1E2421" fontSize="17" fontWeight="700">
        발바닥 (신경)
      </text>
      <text x="850" y="75" textAnchor="middle" fill="#6B726E" fontSize="12">
        불면증 · 원기 회복 · 수승화강
      </text>

      {/* PANEL 1: Knee & Lower Leg Outline */}
      <g filter="url(#softShadow)">
        <path
          d="M 205 100 C 195 155, 200 195, 210 225 C 216 250, 224 275, 226 320 C 228 370, 232 425, 228 468 C 225 485, 212 496, 198 506 C 216 516, 260 516, 285 508 C 292 495, 286 476, 284 456 C 284 410, 294 360, 302 312 C 308 272, 314 238, 310 206 C 306 168, 312 130, 316 100 Z"
          fill="url(#skinGrad)"
          stroke="#B58E6D"
          strokeWidth="2.2"
        />
        {/* Patella / Knee cap landmark */}
        <ellipse cx="265" cy="204" rx="26" ry="22" fill="#F9E9D7" stroke="#C79E7B" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="265" y="208" textAnchor="middle" fill="#8C6A4A" fontSize="11" fontWeight="600">
          무릎뼈
        </text>
        {/* Inner malleolus landmark */}
        <circle cx="248" cy="472" r="10" fill="#F9E9D7" stroke="#C79E7B" strokeWidth="1.6" />
        <text x="292" y="476" fill="#8C6A4A" fontSize="11" fontWeight="600">
          안쪽 복사뼈
        </text>
        {/* 3-chon measurement bracket */}
        <line x1="258" y1="416" x2="258" y2="472" stroke="#2D6A4F" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="265" y="448" fill="#2D6A4F" fontSize="11" fontWeight="600">
          위 3촌
        </text>
        {/* Meridian flow line */}
        <path
          d="M 230 150 Q 238 225 245 298 Q 248 360 250 416"
          fill="none"
          stroke="#2D6A4F"
          strokeWidth="2"
          strokeDasharray="6 4"
          opacity="0.7"
        />
      </g>

      {/* PANEL 2: Dorsal Foot */}
      <g filter="url(#softShadow)">
        {/* Foot silhouette */}
        <path
          d="M 520 500 C 516 450, 514 395, 512 340 C 510 302, 515 268, 526 244 C 534 226, 550 225, 555 244 L 558 286 C 562 248, 578 244, 581 272 L 583 295 C 589 262, 603 262, 605 288 L 606 306 C 612 278, 625 280, 626 306 L 626 322 C 632 298, 644 304, 642 332 C 640 375, 634 432, 622 500 Z"
          fill="url(#skinGrad)"
          stroke="#B58E6D"
          strokeWidth="2.2"
        />
        {/* 1st & 2nd metatarsal V-bones */}
        <path
          d="M 544 268 L 560 342 M 574 282 L 568 342"
          stroke="#B07A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 3"
        />
        <text x="577" y="425" textAnchor="middle" fill="#8C6A4A" fontSize="11.5" fontWeight="500">
          1·2발가락 뼈 V자 홈
        </text>
      </g>

      {/* PANEL 3: Plantar Foot (Sole) */}
      <g filter="url(#softShadow)">
        <path
          d="M 812 496 C 788 494, 778 462, 782 418 C 786 382, 788 352, 778 318 C 768 282, 768 240, 784 218 C 795 204, 808 206, 813 224 C 818 202, 834 202, 838 220 C 844 204, 858 208, 860 226 C 867 214, 879 220, 880 238 C 888 232, 898 242, 895 264 C 892 296, 882 328, 878 366 C 874 405, 878 456, 858 486 C 847 498, 828 498, 812 496 Z"
          fill="url(#skinGrad)"
          stroke="#B58E6D"
          strokeWidth="2.2"
        />
        {/* Human character 人 arch crease */}
        <path
          d="M 820 258 L 800 288 M 820 258 L 845 288"
          fill="none"
          stroke="#A77450"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <text x="832" y="346" textAnchor="middle" fill="#8C6A4A" fontSize="11.5" fontWeight="500">
          발바닥 앞 1/3 人자 홈
        </text>
      </g>

      {/* Interactive Acupoints */}
      {showPins &&
        points.map((pt) => {
          const isSelected = selectedId === pt.id
          return (
            <g
              key={pt.id}
              className="cursor-pointer"
              onClick={() => onSelectPoint?.(pt.id)}
            >
              {/* Connector Line */}
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.side === 'left' ? pt.labelX + 58 : pt.side === 'right' ? pt.labelX - 58 : pt.labelX}
                y2={pt.side === 'top' ? pt.labelY + 18 : pt.labelY}
                stroke={isSelected ? '#D95D39' : '#2D6A4F'}
                strokeWidth={isSelected ? '2.2' : '1.4'}
                strokeDasharray={isSelected ? undefined : '3 2'}
              />
              {/* Pulse ring when selected */}
              {isSelected && (
                <circle cx={pt.x} cy={pt.y} r="18" fill="#D95D39" opacity="0.22">
                  <animate attributeName="r" from="10" to="22" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.45" to="0" dur="1.5s" repeatCount="indefinite" />
                </circle>
              )}
              {/* Pin Circle */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? 10 : 7.5}
                fill={isSelected ? '#D95D39' : '#2D6A4F'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              {/* Label Pill */}
              <g transform={`translate(${pt.labelX}, ${pt.labelY})`}>
                <rect
                  x="-64"
                  y="-14"
                  width="128"
                  height="28"
                  rx="14"
                  fill={isSelected ? '#D95D39' : '#FFFFFF'}
                  stroke={isSelected ? '#D95D39' : '#2D6A4F'}
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill={isSelected ? '#FFFFFF' : '#1E2421'}
                  fontSize="12"
                  fontWeight="700"
                >
                  {pt.name}
                </text>
              </g>
            </g>
          )
        })}
    </svg>
  )
}
