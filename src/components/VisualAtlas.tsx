import React, { useEffect, useState } from 'react'
import {
  Eye,
  EyeOff,
  ZoomIn,
  X,
  Heart,
  MapPin,
  Hand,
  Sparkles,
  Link2,
} from 'lucide-react'
import { Acupoint, RegionId } from '../types'
import { ACUPOINTS, REGION_META, VISUAL_MAPS } from '../data/acupoints'
import { KneeFootSvg } from './KneeFootSvg'
import { AcupressureTimer } from './AcupressureTimer'
import { InteractiveMapImage } from './InteractiveMapImage'

interface VisualAtlasProps {
  initialRegion?: RegionId
  initialPointId?: string | null
  favorites: string[]
  onToggleFavorite: (id: string) => void
  onOpenDetailModal: (point: Acupoint) => void
}

const REGION_ORDER: RegionId[] = [
  'face-scalp',
  'hand',
  'neck-shoulder',
  'chest-abdomen',
  'waist-leg',
  'knee-foot',
]

export const VisualAtlas: React.FC<VisualAtlasProps> = ({
  initialRegion = 'face-scalp',
  initialPointId = null,
  favorites,
  onToggleFavorite,
  onOpenDetailModal,
}) => {
  const [activeRegion, setActiveRegion] = useState<RegionId>(initialRegion)
  const regionMaps = VISUAL_MAPS.filter((m) => m.region === activeRegion)
  const [activeMapId, setActiveMapId] = useState<string>(regionMaps[0]?.id ?? 'face-scalp-map')
  const [selectedPointId, setSelectedPointId] = useState<string | null>(initialPointId)
  const [showPins, setShowPins] = useState(true)
  const [isZoomed, setIsZoomed] = useState(false)

  // Sync when parent jumps to a specific point
  useEffect(() => {
    if (initialPointId) {
      const pt = ACUPOINTS.find((a) => a.id === initialPointId)
      if (pt) {
        setActiveRegion(pt.region)
        if (pt.maps[0]?.mapId) {
          setActiveMapId(pt.maps[0].mapId)
        }
        setSelectedPointId(pt.id)
      }
    }
  }, [initialPointId])

  const handleRegionChange = (regionId: RegionId) => {
    setActiveRegion(regionId)
    const maps = VISUAL_MAPS.filter((m) => m.region === regionId)
    const firstMapId = maps[0]?.id ?? ''
    setActiveMapId(firstMapId)
    const firstPoint = ACUPOINTS.find((a) => a.maps.some((c) => c.mapId === firstMapId))
    setSelectedPointId(firstPoint?.id ?? null)
  }

  const handleMapChange = (mapId: string) => {
    setActiveMapId(mapId)
    const hasCurrent = ACUPOINTS.find(
      (a) => a.id === selectedPointId && a.maps.some((c) => c.mapId === mapId)
    )
    if (!hasCurrent) {
      const firstPoint = ACUPOINTS.find((a) => a.maps.some((c) => c.mapId === mapId))
      setSelectedPointId(firstPoint?.id ?? null)
    }
  }

  const currentMap = VISUAL_MAPS.find((m) => m.id === activeMapId) ?? regionMaps[0]
  const pointsOnCurrentMap = ACUPOINTS.filter((a) =>
    a.maps.some((c) => c.mapId === currentMap?.id)
  )
  const selectedPoint =
    ACUPOINTS.find((a) => a.id === selectedPointId) ?? pointsOnCurrentMap[0] ?? null

  const jumpToPoint = (pt: Acupoint) => {
    setActiveRegion(pt.region)
    if (pt.maps[0]?.mapId) {
      setActiveMapId(pt.maps[0].mapId)
    }
    setSelectedPointId(pt.id)
  }

  return (
    <div className="space-y-5">
      {/* Region Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {REGION_ORDER.map((rid) => {
          const meta = REGION_META[rid]
          const count = ACUPOINTS.filter((a) => a.region === rid).length
          const isActive = activeRegion === rid
          return (
            <button
              key={rid}
              type="button"
              onClick={() => handleRegionChange(rid)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1E2421] text-white border-[#1E2421] shadow-sm'
                  : 'bg-white text-[#38423D] border-[#E4DEC9] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: meta.accent }}
              />
              <span>{meta.label}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#F3EFE5] text-[#66706A]'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Main Two-Column Atlas Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Interactive Visual Map */}
        <div className="xl:col-span-8 rounded-3xl bg-white border border-[#E4DEC9] shadow-xs overflow-hidden">
          {/* Map Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#FAF8F2] border-b border-[#EAE3D2]">
            <div>
              <h3 className="font-serif-kr text-lg font-bold text-[#1E2421]">
                {currentMap?.title}
              </h3>
              <p className="text-xs text-[#646E68]">{currentMap?.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {regionMaps.length > 1 && (
                <div className="inline-flex rounded-full bg-[#EFE9DA] p-0.5">
                  {regionMaps.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleMapChange(m.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        currentMap?.id === m.id
                          ? 'bg-white text-[#1E2421] shadow-xs'
                          : 'text-[#5C6660] hover:text-[#1E2421]'
                      }`}
                    >
                      {idx === 0 ? '정밀 표해' : '일러스트 · 페어'}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowPins((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#DDD6C5] text-[#3B443F] hover:border-[#2D6A4F] cursor-pointer"
              >
                {showPins ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {showPins ? '핀 표시' : '원본 보기'}
              </button>

              {!currentMap?.isSvgDiagram && (
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#DDD6C5] text-[#3B443F] hover:border-[#2D6A4F] cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" /> 크게 보기
                </button>
              )}
            </div>
          </div>

          {/* Interactive Map Canvas */}
          <div className="p-3 sm:p-4 bg-[#FAF8F4]">
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <p className="text-xs font-medium text-[#2D6A4F]">
                💡 그림 위의 <strong>혈점 단어</strong> 또는 <strong>핀</strong>을 클릭하면 상세 설명 팝업이 열립니다.
              </p>
            </div>

            {currentMap?.isSvgDiagram ? (
              <KneeFootSvg
                selectedId={selectedPoint?.id}
                onSelectPoint={(id) => {
                  setSelectedPointId(id)
                  const pt = ACUPOINTS.find((a) => a.id === id)
                  if (pt) onOpenDetailModal(pt)
                }}
                showPins={showPins}
              />
            ) : (
              currentMap && (
                <InteractiveMapImage
                  map={currentMap}
                  selectedPointId={selectedPoint?.id}
                  showPins={showPins}
                  onClickPoint={(pt) => {
                    setSelectedPointId(pt.id)
                    onOpenDetailModal(pt)
                  }}
                />
              )
            )}

            {/* Quick Point Selector Chips Under Map */}
            <div className="mt-4 pt-3.5 border-t border-[#EAE3D2]">
              <p className="text-xs font-semibold text-[#5E6862] mb-2">
                이 도해의 경혈점 ({pointsOnCurrentMap.length}개) — 클릭하면 팝업으로 설명이 열립니다:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {pointsOnCurrentMap.map((pt) => {
                  const active = selectedPoint?.id === pt.id
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => {
                        setSelectedPointId(pt.id)
                        onOpenDetailModal(pt)
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#D95D39] text-white shadow-xs'
                          : 'bg-white border border-[#DFD7C3] text-[#2F3733] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
                      }`}
                    >
                      <span>{pt.name}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? 'text-white/85' : 'text-[#7A847E]'
                        }`}
                      >
                        {pt.code}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Synchronized Inspector Panel */}
        <div className="xl:col-span-4 space-y-4">
          {selectedPoint && (
            <div className="rounded-3xl bg-white border border-[#E4DEC9] shadow-xs p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-[#F2EDE2] text-[#35403A]">
                      {selectedPoint.code}
                    </span>
                    <span className="text-xs text-[#6B746E]">{selectedPoint.meridian}</span>
                  </div>
                  <h3 className="font-serif-kr text-2xl font-bold text-[#1E2421]">
                    {selectedPoint.name}
                    {selectedPoint.hanja && (
                      <span className="ml-1.5 text-sm font-normal text-[#7B857F]">
                        {selectedPoint.hanja}
                      </span>
                    )}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(selectedPoint.id)}
                  className={`p-2 rounded-full border transition-colors cursor-pointer ${
                    favorites.includes(selectedPoint.id)
                      ? 'bg-[#FDF0ED] border-[#F0B8A8] text-[#D95D39]'
                      : 'bg-white border-[#E4DEC9] text-[#6B736E] hover:text-[#D95D39]'
                  }`}
                  title="즐겨찾기"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(selectedPoint.id) ? 'fill-current' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="rounded-2xl p-3.5 bg-[#FAF8F2] border border-[#EFE9D8] space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F]">
                  <MapPin className="w-3.5 h-3.5" /> 해부학적 위치
                </div>
                <p className="text-sm text-[#2A322E] leading-relaxed">{selectedPoint.location}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#D95D39] mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> 주요 적응 증상
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPoint.symptoms.map((sym) => (
                    <span
                      key={sym}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F7F4EC] border border-[#E7E0CE] text-[#2F3733]"
                    >
                      {sym}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E2421]">
                  <Hand className="w-3.5 h-3.5 text-[#2D6A4F]" /> 효과적인 지압법
                </div>
                <p className="text-sm text-[#38423D] leading-relaxed">{selectedPoint.method}</p>
              </div>

              <AcupressureTimer
                pointName={selectedPoint.name}
                durationSeconds={selectedPoint.durationSeconds}
                recommendedReps={selectedPoint.recommendedReps}
                compact
              />

              {/* Linked Pair Points */}
              {selectedPoint.pairIds && selectedPoint.pairIds.length > 0 && (
                <div className="pt-3 border-t border-[#EFE9D8]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#49534E] mb-2">
                    <Link2 className="w-3.5 h-3.5 text-[#2D6A4F]" /> 연계 페어 혈자리
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPoint.pairIds.map((pid) => {
                      const target = ACUPOINTS.find((a) => a.id === pid)
                      if (!target) return null
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => jumpToPoint(target)}
                          className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3EFE5] text-[#27302B] hover:bg-[#2D6A4F] hover:text-white transition-colors cursor-pointer"
                        >
                          {target.name} ({target.code})
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => onOpenDetailModal(selectedPoint)}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#1E2421] text-white hover:bg-[#2D6A4F] transition-colors cursor-pointer"
              >
                전체 사전 정보 · 주의사항 보기
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {isZoomed && currentMap?.image && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setIsZoomed(false)}
            className="absolute top-4 right-4 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer z-50"
            aria-label="확대 닫기"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-6xl w-full max-h-[92vh] overflow-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <InteractiveMapImage
              map={currentMap}
              selectedPointId={selectedPoint?.id}
              showPins={showPins}
              onClickPoint={(pt) => {
                setSelectedPointId(pt.id)
                onOpenDetailModal(pt)
              }}
              maxWidthClass={currentMap.id === 'face-illustration' ? 'max-w-[520px] w-full' : 'w-full'}
            />
          </div>
        </div>
      )}
    </div>
  )
}
