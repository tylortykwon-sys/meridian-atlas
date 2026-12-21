import React from 'react'
import { Acupoint, VisualMap } from '../types'
import { ACUPOINTS, MAP_LABEL_HOTSPOTS } from '../data/acupoints'

interface InteractiveMapImageProps {
  map: VisualMap
  selectedPointId?: string | null
  showPins?: boolean
  /** When set, only pins for these point IDs are highlighted as primary; all printed words remain clickable */
  focusPointIds?: string[]
  onClickPoint: (point: Acupoint) => void
  maxWidthClass?: string
}

export const InteractiveMapImage: React.FC<InteractiveMapImageProps> = ({
  map,
  selectedPointId,
  showPins = true,
  focusPointIds,
  onClickPoint,
  maxWidthClass,
}) => {
  const pointsOnMap = ACUPOINTS.filter((pt) => {
    const onMap = pt.maps.some((c) => c.mapId === map.id)
    if (!onMap) return false
    if (focusPointIds && focusPointIds.length > 0) {
      return focusPointIds.includes(pt.id)
    }
    return true
  })

  const wordHotspots = MAP_LABEL_HOTSPOTS.filter((h) => h.mapId === map.id)

  const handleSelectById = (pointId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const pt = ACUPOINTS.find((a) => a.id === pointId)
    if (pt) onClickPoint(pt)
  }

  return (
    <div className="flex justify-center">
      <div
        className={`relative inline-block ${
          maxWidthClass ??
          (map.id === 'face-illustration' ? 'max-w-[380px] w-full' : 'w-full')
        }`}
      >
        <img
          src={map.image}
          alt={map.title}
          className="w-full h-auto block rounded-2xl border border-[#EAE3D2] bg-white select-none"
          draggable={false}
        />

        {/* Layer 1: Directly clickable hitboxes over printed acupoint words on the picture */}
        {wordHotspots.map((spot, idx) => {
          const isSelected = selectedPointId === spot.pointId
          return (
            <button
              key={`word-${spot.pointId}-${idx}`}
              type="button"
              onClick={(e) => handleSelectById(spot.pointId, e)}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                width: `${spot.w}%`,
                height: `${spot.h}%`,
              }}
              title={`${spot.label} — 클릭하여 상세 설명 팝업 보기`}
              aria-label={`${spot.label} 상세 설명 열기`}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-lg transition-all cursor-pointer z-10 focus:outline-none focus:ring-2 focus:ring-[#D95D39] ${
                isSelected
                  ? 'bg-[#D95D39]/14 ring-2 ring-[#D95D39]/80'
                  : 'bg-transparent hover:bg-[#D95D39]/15 hover:ring-2 hover:ring-[#D95D39]/75'
              }`}
            >
              <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-7 whitespace-nowrap px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#1E2421]/92 text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                {spot.label} · 설명 보기
              </span>
            </button>
          )
        })}

        {/* Layer 2: Interactive acupoint pins + clickable word pills */}
        {showPins &&
          pointsOnMap.map((pt) => {
            const coords = pt.maps.filter((c) => c.mapId === map.id)
            const isSelected = selectedPointId === pt.id
            return coords.map((coord, idx) => (
              <div
                key={`pin-${pt.id}-${idx}`}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isSelected ? 'z-30' : 'z-20 hover:z-30'
                }`}
              >
                {/* Clickable Pin Circle */}
                <button
                  type="button"
                  onClick={(e) => handleSelectById(pt.id, e)}
                  aria-label={`${pt.name} (${pt.code}) 상세 설명 보기`}
                  title={`${pt.name} (${pt.code}) — 클릭하여 설명 보기`}
                  className="group relative flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block rounded-full border-2 border-white shadow-md transition-transform ${
                      isSelected
                        ? 'w-5 h-5 sm:w-6 sm:h-6 bg-[#D95D39] scale-110 pin-pulse text-[#D95D39]'
                        : 'w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#2D6A4F]/92 group-hover:bg-[#D95D39] group-hover:scale-125'
                    }`}
                  />
                  {/* Clickable Word Pill right beside/above the pin */}
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold shadow-md border transition-all ${
                      coord.labelPosition === 'bottom' ? 'top-6' : '-top-7'
                    } ${
                      isSelected
                        ? 'bg-[#D95D39] text-white border-white/80 scale-105'
                        : 'bg-white/92 text-[#1E2421] border-[#2D6A4F]/40 group-hover:bg-[#D95D39] group-hover:text-white group-hover:border-white'
                    }`}
                  >
                    {pt.name}
                  </span>
                </button>
              </div>
            ))
          })}
      </div>
    </div>
  )
}
