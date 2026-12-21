import React, { useMemo, useState } from 'react'
import {
  Calendar,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Flame,
  ArrowRight,
  MapPin,
  Compass,
} from 'lucide-react'
import { Acupoint } from '../types'
import {
  ACUPOINTS,
  DAILY_CURATED_ROUTINES,
  REGION_META,
  VISUAL_MAPS,
} from '../data/acupoints'
import { AcupressureTimer } from './AcupressureTimer'
import { KneeFootSvg } from './KneeFootSvg'
import { InteractiveMapImage } from './InteractiveMapImage'

interface DailyRecommendationProps {
  onSelectPoint: (point: Acupoint) => void
  onOpenInAtlas: (point: Acupoint) => void
  completedDates: string[]
  onMarkTodayDone: () => void
}

function getTodayKey(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getKoreanDateLabel(): string {
  const now = new Date()
  const weekdays = ['일', '월', '화', '수', '목', '금', '토']
  return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 (${weekdays[now.getDay()]})`
}

function getDaySeedIndex(total: number): number {
  const now = new Date()
  const daysSinceEpoch = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
  )
  return ((daysSinceEpoch % total) + total) % total
}

export const DailyRecommendation: React.FC<DailyRecommendationProps> = ({
  onSelectPoint,
  onOpenInAtlas,
  completedDates,
  onMarkTodayDone,
}) => {
  const baseIndex = useMemo(() => getDaySeedIndex(DAILY_CURATED_ROUTINES.length), [])
  const [offset, setOffset] = useState(0)

  const routineIndex = (baseIndex + offset) % DAILY_CURATED_ROUTINES.length
  const routine = DAILY_CURATED_ROUTINES[routineIndex]

  const primaryPoint = ACUPOINTS.find((a) => a.id === routine.primaryPointId) ?? ACUPOINTS[0]
  const secondaryPoints = routine.secondaryPointIds
    .map((id) => ACUPOINTS.find((a) => a.id === id))
    .filter((a): a is Acupoint => Boolean(a))

  const todayKey = getTodayKey()
  const isDoneToday = completedDates.includes(todayKey)
  const region = REGION_META[primaryPoint.region]
  const primaryCoord = primaryPoint.maps[0]
  const primaryMap = VISUAL_MAPS.find((m) => m.id === primaryCoord?.mapId)

  return (
    <section className="rounded-3xl bg-gradient-to-br from-[#F4EFE3] via-[#FAF7F0] to-[#EDF5F0] border border-[#DFD7C3] shadow-sm overflow-hidden">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-[#FFFDF9]/80 border-b border-[#E7E0CE]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#2D6A4F] text-white">
            <Sparkles className="w-3.5 h-3.5" />
            {offset === 0 ? '오늘의 추천 경락' : `추천 루틴 #${routineIndex + 1}`}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A645F]">
            <Calendar className="w-3.5 h-3.5" /> {getKoreanDateLabel()}
          </span>
          {completedDates.length > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FEF0E8] text-[#C84B28]">
              <Flame className="w-3.5 h-3.5" /> 누적 {completedDates.length}일 실천
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOffset((o) => (o + 1) % DAILY_CURATED_ROUTINES.length)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#DAD2BF] text-[#3B443F] hover:border-[#2D6A4F] hover:text-[#2D6A4F] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> 다른 추천 보기
          </button>
          <button
            type="button"
            onClick={onMarkTodayDone}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              isDoneToday
                ? 'bg-[#2D6A4F] text-white'
                : 'bg-[#FFF7F3] border border-[#EAB49F] text-[#C84B28] hover:bg-[#D95D39] hover:text-white hover:border-[#D95D39]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isDoneToday ? '오늘 지압 완료' : '오늘 실천 체크'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-start">
        {/* Left: Theme & Primary Point Details */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs font-semibold text-[#2D6A4F] tracking-wide mb-1">
              {routine.mood}
            </p>
            <h2 className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#1E2421] leading-snug">
              {routine.theme}
            </h2>
            <p className="text-sm text-[#4D5752] mt-2 leading-relaxed">{routine.summary}</p>
          </div>

          {/* Primary Acupoint Highlight Card */}
          <div className="rounded-2xl bg-white/95 border border-[#E4DEC9] p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                  style={{ backgroundColor: region.accent }}
                >
                  핵심 혈자리
                </span>
                <h3 className="font-serif-kr text-xl font-bold text-[#1E2421]">
                  {primaryPoint.name}
                  {primaryPoint.hanja && (
                    <span className="ml-1.5 text-sm font-normal text-[#78827C]">
                      ({primaryPoint.hanja})
                    </span>
                  )}
                </h3>
                <span className="px-2 py-0.5 rounded-md text-xs font-mono font-semibold bg-[#F2EDE2] text-[#3E4742]">
                  {primaryPoint.code}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectPoint(primaryPoint)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F] hover:underline cursor-pointer"
              >
                사전 상세보기 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-start gap-2 text-sm text-[#2F3733]">
              <MapPin className="w-4 h-4 text-[#D95D39] shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">위치:</strong> {primaryPoint.location}
              </span>
            </div>

            <p className="text-sm text-[#3F4843] leading-relaxed bg-[#FAF8F2] rounded-xl p-3 border border-[#EFE9D8]">
              <strong className="text-[#1E2421]">지압법:</strong> {primaryPoint.method}
            </p>

            {/* Synergy Pair Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-[#646E68]">함께 누르는 연계 혈:</span>
              {secondaryPoints.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => onSelectPoint(sp)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F3EFE5] text-[#26302B] hover:bg-[#2D6A4F] hover:text-white transition-colors cursor-pointer"
                >
                  {sp.name}
                  <span className="opacity-70 font-mono text-[11px]">{sp.code}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Built-in Timer */}
          <AcupressureTimer
            pointName={primaryPoint.name}
            durationSeconds={primaryPoint.durationSeconds}
            recommendedReps={primaryPoint.recommendedReps}
            compact
            onComplete={onMarkTodayDone}
          />
        </div>

        {/* Right: Visual Pinpointed Preview */}
        <div className="lg:col-span-5">
          {primaryMap && (
            <div className="rounded-2xl overflow-hidden border border-[#DFD7C3] bg-white shadow-sm">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAF7F0] border-b border-[#EAE3D2]">
                <span className="text-xs font-bold text-[#35403A] truncate">
                  그림으로 위치 확인 · {region.label}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenInAtlas(primaryPoint)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F] hover:underline shrink-0 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" /> 지도 열기
                </button>
              </div>

              <div className="p-2.5 bg-white">
                {primaryMap.isSvgDiagram ? (
                  <KneeFootSvg
                    selectedId={primaryPoint.id}
                    onSelectPoint={(id) => {
                      const pt = ACUPOINTS.find((a) => a.id === id)
                      if (pt) onSelectPoint(pt)
                    }}
                  />
                ) : (
                  <InteractiveMapImage
                    map={primaryMap}
                    selectedPointId={primaryPoint.id}
                    focusPointIds={[primaryPoint.id]}
                    onClickPoint={(pt) => onSelectPoint(pt)}
                  />
                )}
                <p className="text-[11px] text-center text-[#5A655F] mt-2">
                  그림 위의 혈점 이름이나 핀을 클릭하면 팝업 설명이 열립니다
                </p>
              </div>

              {primaryPoint.dailyTip && (
                <div className="px-4 py-3 bg-[#FAF8F3] border-t border-[#EFE9D8] text-xs text-[#4C5651] leading-relaxed">
                  <strong className="text-[#2D6A4F]">오늘의 팁:</strong> {primaryPoint.dailyTip}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
