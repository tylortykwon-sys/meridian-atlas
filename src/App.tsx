import React, { useEffect, useState } from 'react'
import {
  BookOpen,
  Compass,
  Sparkles,
  HeartHandshake,
  Search,
  Heart,
  ArrowRight,
  Info,
  Download,
} from 'lucide-react'
import { Acupoint, RegionId } from './types'
import { ACUPOINTS, REGION_META, SYMPTOM_FILTERS } from './data/acupoints'
import { DailyRecommendation } from './components/DailyRecommendation'
import { VisualAtlas } from './components/VisualAtlas'
import { DictionarySearch } from './components/DictionarySearch'
import { CuratedGuides } from './components/CuratedGuides'
import { AcupointDetailModal } from './components/AcupointDetailModal'

type ActiveTab = 'home' | 'atlas' | 'dictionary' | 'guides'

const STORAGE_FAV_KEY = 'meridian-atlas-favorites-v1'
const STORAGE_DONE_KEY = 'meridian-atlas-daily-done-v1'

function getTodayKey(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home')
  const [modalPoint, setModalPoint] = useState<Acupoint | null>(null)
  const [atlasRegion, setAtlasRegion] = useState<RegionId>('face-scalp')
  const [atlasPointId, setAtlasPointId] = useState<string | null>(null)
  const [dictionarySymptom, setDictionarySymptom] = useState<string | null>(null)

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAV_KEY)
      return raw ? (JSON.parse(raw) as string[]) : ['li4', 'gb20', 'ht7']
    } catch {
      return ['li4', 'gb20', 'ht7']
    }
  })

  const [completedDates, setCompletedDates] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_DONE_KEY)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(favorites))
    } catch {
      // ignore storage quota errors
    }
  }, [favorites])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(completedDates))
    } catch {
      // ignore storage quota errors
    }
  }, [completedDates])

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleMarkTodayDone = () => {
    const key = getTodayKey()
    setCompletedDates((prev) =>
      prev.includes(key) ? prev.filter((d) => d !== key) : [...prev, key]
    )
  }

  const handleOpenInAtlas = (point: Acupoint) => {
    setAtlasRegion(point.region)
    setAtlasPointId(point.id)
    setActiveTab('atlas')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '오늘의 추천', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'atlas', label: '그림 경혈 지도', icon: <Compass className="w-4 h-4" /> },
    { id: 'dictionary', label: '경혈 사전 · 검색', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'guides', label: '맞춤 루틴 가이드', icon: <HeartHandshake className="w-4 h-4" /> },
  ]

  const regionCards: RegionId[] = [
    'face-scalp',
    'hand',
    'neck-shoulder',
    'chest-abdomen',
    'waist-leg',
    'knee-foot',
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1E2421]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#E7E0CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#2D6A4F] text-white flex items-center justify-center shadow-xs font-serif-kr font-bold text-lg">
              經
            </div>
            <div>
              <span className="font-serif-kr font-bold text-lg tracking-tight text-[#1E2421] block leading-none">
                경혈도감
              </span>
              <span className="text-[11px] text-[#66706A]">그림으로 보는 경락 · 경혈 사전</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F1ECE0] p-1 rounded-full">
            {navItems.map((item) => {
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E2421] shadow-xs'
                      : 'text-[#555F5A] hover:text-[#1E2421]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('dictionary')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#DFD7C3] text-[#35403A] hover:border-[#2D6A4F] hover:text-[#2D6A4F] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">증상·혈자리 검색</span>
              <span className="sm:hidden">검색</span>
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-[#FDF0ED] text-[#D95D39]">
              <Heart className="w-3.5 h-3.5 fill-current" />
              {favorites.length}
            </span>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="md:hidden flex items-center gap-1 overflow-x-auto px-4 pb-2.5">
          {navItems.map((item) => {
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2D6A4F] text-white'
                    : 'bg-white border border-[#E5DEC9] text-[#4C5651]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {activeTab === 'home' && (
          <>
            {/* 1. Daily Recommendation Hero */}
            <DailyRecommendation
              onSelectPoint={(pt) => setModalPoint(pt)}
              onOpenInAtlas={handleOpenInAtlas}
              completedDates={completedDates}
              onMarkTodayDone={handleMarkTodayDone}
            />

            {/* 2. Visual Atlas Quick Entry Grid */}
            <section className="space-y-4">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wider">
                    Visual Meridian Atlas
                  </span>
                  <h2 className="font-serif-kr text-2xl font-bold text-[#1E2421]">
                    부위별 그림 경혈 지도
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('atlas')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#2D6A4F] hover:underline cursor-pointer"
                >
                  전체 지도 보기 <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {regionCards.map((rid) => {
                  const meta = REGION_META[rid]
                  const pts = ACUPOINTS.filter((a) => a.region === rid)
                  return (
                    <button
                      key={rid}
                      type="button"
                      onClick={() => {
                        setAtlasRegion(rid)
                        setAtlasPointId(pts[0]?.id ?? null)
                        setActiveTab('atlas')
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      className="group text-left rounded-2xl bg-white border border-[#E5DEC9] p-5 hover:border-[#2D6A4F] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                            style={{ backgroundColor: meta.accent }}
                          >
                            {meta.label}
                          </span>
                          <span className="text-xs font-semibold text-[#7A847E]">
                            {pts.length}개 혈자리
                          </span>
                        </div>
                        <p className="text-xs text-[#55605A] leading-relaxed">{meta.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-2 border-t border-[#F2EDE1]">
                        {pts.slice(0, 5).map((pt) => (
                          <span
                            key={pt.id}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#FAF8F2] text-[#35403A]"
                          >
                            {pt.name}
                          </span>
                        ))}
                        {pts.length > 5 && (
                          <span className="text-[11px] text-[#7A847E] px-1">
                            +{pts.length - 5}
                          </span>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* 3. Quick Dictionary & Symptom Entry */}
            <section className="rounded-3xl bg-white border border-[#E4DEC9] p-5 sm:p-7 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-[#D95D39] uppercase tracking-wider">
                    Quick Search Dictionary
                  </span>
                  <h2 className="font-serif-kr text-2xl font-bold text-[#1E2421]">
                    증상으로 바로 찾는 경혈 사전
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('dictionary')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#1E2421] text-white hover:bg-[#2D6A4F] transition-colors cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" /> 통합 검색 열기 ({ACUPOINTS.length}개 경혈)
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {SYMPTOM_FILTERS.map((sf) => (
                  <button
                    key={sf.id}
                    type="button"
                    onClick={() => {
                      setDictionarySymptom(sf.id)
                      setActiveTab('dictionary')
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FAF8F2] border border-[#E5DEC9] text-[#2F3834] hover:border-[#2D6A4F] hover:text-[#2D6A4F] transition-colors cursor-pointer"
                  >
                    <span>{sf.emoji}</span>
                    <span>{sf.label}</span>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'atlas' && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wider">
                Interactive Visual Atlas
              </span>
              <h1 className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#1E2421]">
                그림으로 보는 경혈 지도
              </h1>
              <p className="text-sm text-[#5C6660] mt-1">
                부위별 실제 사진 및 도해 위의 경혈 핀을 클릭하면 정확한 위치, 증상, 자가 지압법과 타이머가 즉시 연동됩니다.
              </p>
            </div>
            <VisualAtlas
              initialRegion={atlasRegion}
              initialPointId={atlasPointId}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onOpenDetailModal={(pt) => setModalPoint(pt)}
            />
          </div>
        )}

        {activeTab === 'dictionary' && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wider">
                Meridian & Acupoint Dictionary
              </span>
              <h1 className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#1E2421]">
                경혈 사전 · 통합 검색
              </h1>
              <p className="text-sm text-[#5C6660] mt-1">
                혈자리명, 국제 표준 코드(LI4, GB20 등), 경락명, 증상 키워드로 원하는 경혈을 빠르게 찾아보세요.
              </p>
            </div>
            <DictionarySearch
              initialSymptom={dictionarySymptom}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectPoint={(pt) => setModalPoint(pt)}
              onOpenInAtlas={handleOpenInAtlas}
            />
          </div>
        )}

        {activeTab === 'guides' && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wider">
                Curated Self-Care Protocols
              </span>
              <h1 className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#1E2421]">
                맞춤 경락 루틴 & 실전 가이드
              </h1>
              <p className="text-sm text-[#5C6660] mt-1">
                직장인·중년남성·중년여성·학생 맞춤 TOP 10과 얼굴 V라인 림프 배출, 바로 효과보는 손마사지 가이드를 한곳에서 따라 해보세요.
              </p>
            </div>
            <CuratedGuides onSelectPoint={(pt) => setModalPoint(pt)} />
          </div>
        )}
      </main>

      {/* Footer Disclaimer */}
      <footer className="border-t border-[#E7E0CE] bg-[#F6F2E8] mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#646E68]">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
            <p>
              본 앱의 경락·경혈 정보는 일상 건강 관리와 자가 지압 학습을 위한 참고 자료이며,
              급성 통증이나 질환이 지속될 경우 반드시 한의사·의사 등 전문가와 상담하시기 바랍니다.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {import.meta.env.DEV && (
              <a
                href="/download/meridian-atlas-github.zip"
                download="meridian-atlas-github.zip"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#2D6A4F] text-white hover:bg-[#23543E] transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                GitHub 배포용 ZIP 다운로드
              </a>
            )}
            <span className="font-serif-kr font-semibold text-[#3C4640]">
              경혈도감 · Meridian Atlas
            </span>
          </div>
        </div>
      </footer>

      {/* Acupoint Detail Modal */}
      <AcupointDetailModal
        point={modalPoint}
        onClose={() => setModalPoint(null)}
        isFavorite={modalPoint ? favorites.includes(modalPoint.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onSelectPoint={(pt) => setModalPoint(pt)}
        onOpenInAtlas={handleOpenInAtlas}
      />
    </div>
  )
}

export default App
