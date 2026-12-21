import React, { useEffect } from 'react'
import {
  X,
  Heart,
  MapPin,
  Sparkles,
  Hand,
  AlertTriangle,
  Link2,
  Compass,
  Lightbulb,
} from 'lucide-react'
import { Acupoint } from '../types'
import { ACUPOINTS, REGION_META, VISUAL_MAPS } from '../data/acupoints'
import { AcupressureTimer } from './AcupressureTimer'
import { KneeFootSvg } from './KneeFootSvg'
import { InteractiveMapImage } from './InteractiveMapImage'

interface AcupointDetailModalProps {
  point: Acupoint | null
  onClose: () => void
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  onSelectPoint: (point: Acupoint) => void
  onOpenInAtlas: (point: Acupoint) => void
}

export const AcupointDetailModal: React.FC<AcupointDetailModalProps> = ({
  point,
  onClose,
  isFavorite,
  onToggleFavorite,
  onSelectPoint,
  onOpenInAtlas,
}) => {
  useEffect(() => {
    if (!point) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [point, onClose])

  if (!point) return null

  const region = REGION_META[point.region]
  const primaryCoord = point.maps[0]
  const primaryMap = VISUAL_MAPS.find((m) => m.id === primaryCoord?.mapId)
  const pairedPoints = (point.pairIds ?? [])
    .map((pid) => ACUPOINTS.find((a) => a.id === pid))
    .filter((a): a is Acupoint => Boolean(a))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${point.name} 경혈 상세 정보`}
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FFFDF9] border border-[#E5DEC9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-3 px-5 sm:px-6 py-4 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#ECE6D8]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: region.accent }}
              >
                {region.label}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#F0EBE0] text-[#3B443F]">
                {point.code}
              </span>
              <span className="text-xs text-[#646E68]">{point.meridian}</span>
            </div>
            <h2 className="font-serif-kr text-2xl sm:text-[26px] font-bold text-[#1E2421] flex items-baseline gap-2">
              {point.name}
              {point.hanja && (
                <span className="text-base font-normal text-[#7A827D]">{point.hanja}</span>
              )}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(point.id)}
              className={`p-2.5 rounded-full border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#FDF0ED] border-[#F0B8A8] text-[#D95D39]'
                  : 'bg-white border-[#E4DEC9] text-[#6B736E] hover:text-[#D95D39]'
              }`}
              title={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-full bg-[#F3EFE5] text-[#454E49] hover:bg-[#E7E0D0] transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Visual Location Preview */}
          {primaryMap && (
            <div className="rounded-2xl overflow-hidden border border-[#E6DFCE] bg-[#F5F1E8]">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8F5EC] border-b border-[#E8E2D2]">
                <span className="text-xs font-semibold text-[#3C4640]">{primaryMap.title}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onOpenInAtlas(point)
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F] hover:underline cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" /> 경혈 지도에서 크게 보기
                </button>
              </div>
              <div className="relative w-full">
                {primaryMap.isSvgDiagram ? (
                  <KneeFootSvg
                    selectedId={point.id}
                    onSelectPoint={(id) => {
                      const next = ACUPOINTS.find((a) => a.id === id)
                      if (next) onSelectPoint(next)
                    }}
                  />
                ) : (
                  <div className="bg-white p-2">
                    <InteractiveMapImage
                      map={primaryMap}
                      selectedPointId={point.id}
                      focusPointIds={[point.id]}
                      onClickPoint={(next) => onSelectPoint(next)}
                      maxWidthClass={
                        primaryMap.id === 'face-illustration' ? 'max-w-[320px] w-full' : 'w-full'
                      }
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Location & Symptoms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl p-4 bg-[#F8F5EE] border border-[#EAE4D5]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2D6A4F] mb-2">
                <MapPin className="w-4 h-4" /> 해부학적 위치 기준
              </div>
              <p className="text-sm leading-relaxed text-[#2A312D]">{point.location}</p>
            </div>

            <div className="rounded-2xl p-4 bg-[#F8F5EE] border border-[#EAE4D5]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D95D39] mb-2">
                <Sparkles className="w-4 h-4" /> 주요 통증 및 적응 증상
              </div>
              <div className="flex flex-wrap gap-1.5">
                {point.symptoms.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-[#E5DEC9] text-[#2F3732]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Effect & Acupressure Method */}
          <div className="rounded-2xl p-4 sm:p-5 bg-white border border-[#E5DEC9] space-y-3">
            <div>
              <h3 className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wider mb-1">
                주요 작용 및 효과
              </h3>
              <p className="text-sm leading-relaxed text-[#2C332F]">{point.effects}</p>
            </div>
            <div className="pt-3 border-t border-[#EFEADF]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E2421] mb-1.5">
                <Hand className="w-4 h-4 text-[#2D6A4F]" /> 효과적인 자가 지압법
              </div>
              <p className="text-sm leading-relaxed text-[#2C332F]">{point.method}</p>
            </div>
          </div>

          {/* Daily Tip */}
          {point.dailyTip && (
            <div className="flex items-start gap-3 rounded-2xl p-4 bg-[#EDF5F0] border border-[#CBE0D3]">
              <Lightbulb className="w-5 h-5 text-[#2D6A4F] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#1F503B] mb-0.5">생활 활용 팁</p>
                <p className="text-sm text-[#244636] leading-relaxed">{point.dailyTip}</p>
              </div>
            </div>
          )}

          {/* Caution */}
          {point.caution && (
            <div className="flex items-start gap-3 rounded-2xl p-4 bg-[#FDF4EF] border border-[#F1CFC0]">
              <AlertTriangle className="w-5 h-5 text-[#C84B28] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#A5381A] mb-0.5">주의사항</p>
                <p className="text-sm text-[#6E2D1A] leading-relaxed">{point.caution}</p>
              </div>
            </div>
          )}

          {/* Interactive Acupressure Timer */}
          <AcupressureTimer
            pointName={point.name}
            durationSeconds={point.durationSeconds}
            recommendedReps={point.recommendedReps}
          />

          {/* Paired / Synergy Points */}
          {pairedPoints.length > 0 && (
            <div className="rounded-2xl p-4 bg-[#F8F5EE] border border-[#EAE4D5]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#3A443F] mb-2">
                <Link2 className="w-4 h-4 text-[#2D6A4F]" /> 함께 누르면 좋은 연계 혈자리 (페어)
              </div>
              {point.pairNote && (
                <p className="text-xs text-[#5B645F] mb-3 leading-relaxed">{point.pairNote}</p>
              )}
              <div className="flex flex-wrap gap-2">
                {pairedPoints.map((pp) => (
                  <button
                    key={pp.id}
                    type="button"
                    onClick={() => onSelectPoint(pp)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#D9D1BE] text-[#1E2421] hover:border-[#2D6A4F] hover:text-[#2D6A4F] transition-colors cursor-pointer"
                  >
                    <span>{pp.name}</span>
                    <span className="text-[11px] font-mono text-[#76807A]">{pp.code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
