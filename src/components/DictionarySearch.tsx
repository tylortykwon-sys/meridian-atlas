import React, { useMemo, useState } from 'react'
import { Search, X, Heart, MapPin, Compass, SlidersHorizontal } from 'lucide-react'
import { Acupoint, RegionId } from '../types'
import { ACUPOINTS, REGION_META, SYMPTOM_FILTERS } from '../data/acupoints'

interface DictionarySearchProps {
  initialSymptom?: string | null
  favorites: string[]
  onToggleFavorite: (id: string) => void
  onSelectPoint: (point: Acupoint) => void
  onOpenInAtlas: (point: Acupoint) => void
}

const REGION_KEYS: RegionId[] = [
  'face-scalp',
  'hand',
  'neck-shoulder',
  'chest-abdomen',
  'waist-leg',
  'knee-foot',
]

export const DictionarySearch: React.FC<DictionarySearchProps> = ({
  initialSymptom = null,
  favorites,
  onToggleFavorite,
  onSelectPoint,
  onOpenInAtlas,
}) => {
  const [query, setQuery] = useState('')
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(initialSymptom)
  const [selectedRegion, setSelectedRegion] = useState<RegionId | 'all'>('all')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  React.useEffect(() => {
    setSelectedSymptom(initialSymptom)
  }, [initialSymptom])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ACUPOINTS.filter((pt) => {
      if (onlyFavorites && !favorites.includes(pt.id)) return false
      if (selectedRegion !== 'all' && pt.region !== selectedRegion) return false
      if (selectedSymptom && !pt.symptomTags.includes(selectedSymptom)) return false
      if (!q) return true

      const haystack = [
        pt.name,
        pt.hanja ?? '',
        pt.code,
        pt.meridian,
        REGION_META[pt.region].label,
        pt.location,
        pt.effects,
        pt.method,
        ...pt.symptoms,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [query, selectedSymptom, selectedRegion, onlyFavorites, favorites])

  const clearAll = () => {
    setQuery('')
    setSelectedSymptom(null)
    setSelectedRegion('all')
    setOnlyFavorites(false)
  }

  const hasFilters =
    query.trim().length > 0 ||
    selectedSymptom !== null ||
    selectedRegion !== 'all' ||
    onlyFavorites

  return (
    <div className="space-y-5">
      {/* Search & Filter Panel */}
      <div className="rounded-3xl bg-white border border-[#E4DEC9] p-4 sm:p-6 shadow-xs space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-[#78827C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="혈자리명(합곡, 풍지), 코드(LI4, GB20), 증상(두통, 불면증, 소화불량, 수족냉증) 검색..."
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-[#FAF8F4] border border-[#DFD7C3] text-sm sm:text-base text-[#1E2421] placeholder:text-[#8A938D] focus:outline-none focus:border-[#2D6A4F] focus:ring-2 focus:ring-[#2D6A4F]/15 transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#6B746E] hover:bg-[#EAE3D2] cursor-pointer"
              aria-label="검색어 지우기"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Symptom Chips */}
        <div>
          <p className="text-xs font-bold text-[#5C6660] mb-2 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" /> 증상별 빠른 찾기
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SYMPTOM_FILTERS.map((sf) => {
              const active = selectedSymptom === sf.id
              return (
                <button
                  key={sf.id}
                  type="button"
                  onClick={() => setSelectedSymptom(active ? null : sf.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D95D39] text-white border-[#D95D39]'
                      : 'bg-[#FAF8F2] text-[#35403A] border-[#E5DEC9] hover:border-[#D95D39] hover:text-[#D95D39]'
                  }`}
                >
                  <span>{sf.emoji}</span>
                  <span>{sf.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Region Filter + Favorites Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFE9D8]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedRegion('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedRegion === 'all'
                  ? 'bg-[#2D6A4F] text-white'
                  : 'bg-[#F4EFE4] text-[#4E5852] hover:bg-[#E7E0CE]'
              }`}
            >
              전체 부위 ({ACUPOINTS.length})
            </button>
            {REGION_KEYS.map((rid) => (
              <button
                key={rid}
                type="button"
                onClick={() => setSelectedRegion(rid)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedRegion === rid
                    ? 'bg-[#2D6A4F] text-white'
                    : 'bg-[#F4EFE4] text-[#4E5852] hover:bg-[#E7E0CE]'
                }`}
              >
                {REGION_META[rid].shortLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                onlyFavorites
                  ? 'bg-[#FDF0ED] border-[#EAB49F] text-[#D95D39]'
                  : 'bg-white border-[#DDD6C5] text-[#4B544F] hover:border-[#D95D39]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-current' : ''}`} />
              즐겨찾기 ({favorites.length})
            </button>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-[#6E7872] hover:text-[#1E2421] underline cursor-pointer"
              >
                필터 초기화
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm font-semibold text-[#3C4640]">
          검색 결과 <span className="text-[#2D6A4F] font-bold">{filtered.length}</span>개 경혈
        </p>
        <p className="text-xs text-[#727C76]">카드를 클릭하면 그림 위치와 지압 타이머가 열립니다</p>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E4DEC9] p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[#35403A]">일치하는 경혈점을 찾지 못했습니다.</p>
          <p className="text-xs text-[#737D77]">
            다른 증상 키워드(예: 두통, 불면, 소화, 어깨, 무릎)로 검색하거나 필터를 초기화해 보세요.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="px-4 py-2 rounded-full text-xs font-bold bg-[#2D6A4F] text-white hover:bg-[#23543E] cursor-pointer"
          >
            전체 경혈 사전 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((pt) => {
            const region = REGION_META[pt.region]
            const isFav = favorites.includes(pt.id)
            return (
              <article
                key={pt.id}
                onClick={() => onSelectPoint(pt)}
                className="group relative flex flex-col justify-between rounded-2xl bg-white border border-[#E5DEC9] p-5 hover:border-[#2D6A4F] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="space-y-3">
                  {/* Top meta */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-bold text-white"
                        style={{ backgroundColor: region.accent }}
                      >
                        {region.shortLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#F3EFE4] text-[#3F4843]">
                        {pt.code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavorite(pt.id)
                      }}
                      className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                        isFav
                          ? 'text-[#D95D39] bg-[#FDF0ED]'
                          : 'text-[#9AA39E] hover:text-[#D95D39] hover:bg-[#FAF8F2]'
                      }`}
                      aria-label="즐겨찾기"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="font-serif-kr text-xl font-bold text-[#1E2421] group-hover:text-[#2D6A4F] transition-colors">
                      {pt.name}
                      {pt.hanja && (
                        <span className="ml-1.5 text-sm font-normal text-[#808A84]">
                          {pt.hanja}
                        </span>
                      )}
                    </h3>
                    <p className="text-[11px] text-[#75807A] mt-0.5">{pt.meridian}</p>
                  </div>

                  {/* Location */}
                  <p className="text-xs text-[#48524C] leading-relaxed line-clamp-2 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D95D39] shrink-0 mt-0.5" />
                    <span>{pt.location}</span>
                  </p>

                  {/* Symptoms */}
                  <div className="flex flex-wrap gap-1">
                    {pt.symptoms.slice(0, 4).map((sym) => (
                      <span
                        key={sym}
                        className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F8F5EE] text-[#3B443F] border border-[#ECE6D8]"
                      >
                        {sym}
                      </span>
                    ))}
                    {pt.symptoms.length > 4 && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] text-[#7C8680]">
                        +{pt.symptoms.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-4 pt-3 border-t border-[#F1ECE0] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#2D6A4F]">자세히 · 타이머</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenInAtlas(pt)
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold text-[#4B554F] bg-[#F5F1E8] hover:bg-[#2D6A4F] hover:text-white transition-colors cursor-pointer"
                  >
                    <Compass className="w-3 h-3" /> 그림 위치
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
