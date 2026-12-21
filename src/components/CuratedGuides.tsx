import React, { useState } from 'react'
import { Users, Sparkles, Hand, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Acupoint } from '../types'
import { ACUPOINTS } from '../data/acupoints'
import {
  FACE_LIFTING_STEPS,
  HAND_MASSAGE_10,
  HAND_QUICK_CARDS,
  HAND_TECHNIQUES_6,
  TARGET_PROFILES,
} from '../data/guides'

interface CuratedGuidesProps {
  onSelectPoint: (point: Acupoint) => void
}

export const CuratedGuides: React.FC<CuratedGuidesProps> = ({ onSelectPoint }) => {
  const [subTab, setSubTab] = useState<'targets' | 'face-lifting' | 'hand-massage'>('targets')
  const [profileId, setProfileId] = useState<'office' | 'mid-male' | 'mid-female' | 'student'>('office')

  const activeProfile =
    TARGET_PROFILES.find((p) => p.id === profileId) ?? TARGET_PROFILES[0]

  const openPointById = (id: string) => {
    const pt = ACUPOINTS.find((a) => a.id === id)
    if (pt) onSelectPoint(pt)
  }

  return (
    <div className="space-y-5">
      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('targets')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border transition-all cursor-pointer ${
            subTab === 'targets'
              ? 'bg-[#1E2421] text-white border-[#1E2421]'
              : 'bg-white text-[#38423D] border-[#E4DEC9] hover:border-[#2D6A4F]'
          }`}
        >
          <Users className="w-4 h-4" /> 대상별 맞춤 TOP 10
        </button>
        <button
          type="button"
          onClick={() => setSubTab('face-lifting')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border transition-all cursor-pointer ${
            subTab === 'face-lifting'
              ? 'bg-[#1E2421] text-white border-[#1E2421]'
              : 'bg-white text-[#38423D] border-[#E4DEC9] hover:border-[#2D6A4F]'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 얼굴 V라인 · 림프 4단계
        </button>
        <button
          type="button"
          onClick={() => setSubTab('hand-massage')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border transition-all cursor-pointer ${
            subTab === 'hand-massage'
              ? 'bg-[#1E2421] text-white border-[#1E2421]'
              : 'bg-white text-[#38423D] border-[#E4DEC9] hover:border-[#2D6A4F]'
          }`}
        >
          <Hand className="w-4 h-4" /> 손 지압 6선 · 손마사지 10가지
        </button>
      </div>

      {/* TAB 1: Target Profiles */}
      {subTab === 'targets' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {TARGET_PROFILES.map((prof) => {
              const active = prof.id === profileId
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => setProfileId(prof.id)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-2 shadow-sm'
                      : 'bg-[#FAF8F2] border-[#E5DEC9] hover:bg-white'
                  }`}
                  style={{ borderColor: active ? prof.color : undefined }}
                >
                  <span
                    className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold text-white mb-1.5"
                    style={{ backgroundColor: prof.color }}
                  >
                    {prof.badge}
                  </span>
                  <h3 className="font-serif-kr font-bold text-base text-[#1E2421]">{prof.title}</h3>
                  <p className="text-xs text-[#66706A] mt-1 line-clamp-2">{prof.subtitle}</p>
                </button>
              )
            })}
          </div>

          <div className="rounded-3xl bg-white border border-[#E4DEC9] overflow-hidden shadow-xs">
            <div className="px-5 py-4 bg-[#FAF8F2] border-b border-[#EAE3D2] flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif-kr text-xl font-bold text-[#1E2421]">
                  {activeProfile.title}
                </h3>
                <p className="text-xs text-[#66706A]">{activeProfile.subtitle}</p>
              </div>
              <span className="text-xs text-[#6E7872]">
                혈자리 버튼을 누르면 그림 위치와 타이머가 바로 열립니다
              </span>
            </div>

            <div className="divide-y divide-[#F0EBE0]">
              {activeProfile.items.map((item) => (
                <div
                  key={item.rank}
                  className="p-4 sm:p-5 hover:bg-[#FCFBF8] transition-colors grid grid-cols-1 lg:grid-cols-12 gap-3 items-start"
                >
                  <div className="lg:col-span-4 flex items-start gap-3">
                    <span
                      className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white mt-0.5"
                      style={{ backgroundColor: activeProfile.color }}
                    >
                      {item.rank}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-[#1E2421]">
                        {item.symptom}
                      </h4>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {item.pointIds.map((pid) => {
                          const pt = ACUPOINTS.find((a) => a.id === pid)
                          if (!pt) return null
                          return (
                            <button
                              key={pid}
                              type="button"
                              onClick={() => openPointById(pid)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EEF5F1] text-[#22543D] hover:bg-[#2D6A4F] hover:text-white transition-colors cursor-pointer"
                            >
                              {pt.name} ({pt.code})
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-3 text-xs sm:text-sm text-[#49534E]">
                    <span className="block text-[11px] font-bold text-[#7A847E] mb-0.5">
                      주요 작용 및 효과
                    </span>
                    {item.effect}
                  </div>

                  <div className="lg:col-span-5 text-xs sm:text-sm text-[#2E3632] bg-[#FAF8F2] rounded-xl p-3 border border-[#EFE9D8]">
                    <span className="block text-[11px] font-bold text-[#2D6A4F] mb-0.5">
                      실전 자가 지압법
                    </span>
                    {item.method}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Face Lifting & Lymph Drainage 4-Step Protocol */}
      {subTab === 'face-lifting' && (
        <div className="space-y-5">
          {/* Intro + Visual Reference Images */}
          <div className="rounded-3xl bg-white border border-[#E4DEC9] p-5 sm:p-6 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF0ED] text-[#C84B28]">
                <Sparkles className="w-3.5 h-3.5" /> 안면 윤곽 리프팅 & 림프 배출 표준 프로토콜
              </span>
              <h3 className="font-serif-kr text-2xl font-bold text-[#1E2421]">
                얼굴 작아지는 4단계 경락 마사지 동선
              </h3>
              <p className="text-sm text-[#49534E] leading-relaxed">
                얼굴이 커 보이는 주된 원인은 뼈 자체의 크기보다 <strong>저작근(교근·측두근) 비대</strong>,{' '}
                <strong>안면 림프 순환 저하로 인한 부종</strong>, 그리고 <strong>목·어깨 긴장</strong>입니다.
                핵심은 <strong>얼굴은 강하게 올리고(리프팅)</strong>, <strong>목선은 부드럽게 쓸어내리는(배출)</strong>{' '}
                리듬을 유지하는 것입니다.
              </p>

              <div className="rounded-2xl p-3.5 bg-[#FDF4EF] border border-[#F1CFC0] flex items-start gap-2.5 text-xs text-[#6E2D1A]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C84B28]" />
                <span>
                  <strong>필수 체크:</strong> 마른 피부에 진행하면 마찰열과 주름을 유발할 수 있으니{' '}
                  <strong>페이스 오일·마사지 크림·알로에 젤</strong>을 충분히 바른 뒤 시작하세요. 턱관절 염증이나 심한 피부 트러블 부위는 피해주세요.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden border border-[#E6DFCE] bg-[#FAF8F4] p-2 text-center">
                <div className="relative inline-block w-full">
                  <img
                    src="./images/face-front-crop.png"
                    alt="안면 정면 V라인 및 부종 배출 경로"
                    className="w-full h-auto block rounded-xl bg-white"
                  />
                  {[
                    { id: 'gb14', label: '양백 (GB14)', x: 52, y: 24, w: 18, h: 9 },
                    { id: 'gb14', label: '양백 ↔ 태양', x: 80, y: 25, w: 24, h: 8 },
                    { id: 'st4', label: '지창 ↔ 협거', x: 80, y: 31, w: 24, h: 8 },
                    { id: 'ex-hn5', label: '태양 (EX-HN5)', x: 52, y: 30, w: 20, h: 8 },
                    { id: 'bl2', label: '찬죽 (BL2)', x: 42, y: 36, w: 14, h: 8 },
                    { id: 'st2', label: '사백 (ST2)', x: 52, y: 46, w: 14, h: 8 },
                    { id: 'li20', label: '영향 (LI20)', x: 52, y: 54, w: 15, h: 8 },
                    { id: 'st4', label: '지창 (ST4)', x: 52, y: 59, w: 14, h: 8 },
                    { id: 'te17', label: '예풍 (TE17)', x: 47, y: 71, w: 16, h: 8 },
                  ].map((s, idx) => (
                    <button
                      key={`front-${idx}`}
                      type="button"
                      onClick={() => openPointById(s.id)}
                      style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, height: `${s.h}%` }}
                      title={`${s.label} — 클릭하여 설명 보기`}
                      aria-label={`${s.label} 상세 설명 열기`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 rounded hover:bg-[#D95D39]/20 hover:ring-2 hover:ring-[#D95D39] transition-all cursor-pointer"
                    />
                  ))}
                </div>
                <p className="text-xs font-semibold text-[#3C4640] mt-2">
                  정면 · 혈점 클릭 시 설명 팝업
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#E6DFCE] bg-[#FAF8F4] p-2 text-center">
                <div className="relative inline-block w-full">
                  <img
                    src="./images/face-side-crop.png"
                    alt="안면 측면 사각턱 축소 및 쇄골 림프 배출"
                    className="w-full h-auto block rounded-xl bg-white"
                  />
                  {[
                    { id: 'gv20', label: '백회 (GV20)', x: 44, y: 5, w: 26, h: 8 },
                    { id: 'ex-hn1', label: '사신총 (EX-HN1)', x: 53, y: 18, w: 24, h: 10 },
                    { id: 'ex-hn5', label: '태양 (EX-HN5)', x: 18, y: 34, w: 26, h: 10 },
                    { id: 'gb12', label: '뇌공 (GB19)', x: 87, y: 40, w: 24, h: 9 },
                    { id: 'gb12', label: '완골 (GB12)', x: 56, y: 63, w: 22, h: 10 },
                    { id: 'st2', label: '사백 (ST2)', x: 14, y: 55, w: 14, h: 7 },
                    { id: 'li20', label: '영향 (LI20)', x: 15, y: 63, w: 15, h: 7 },
                    { id: 'st4', label: '지창 (ST4)', x: 14, y: 68, w: 14, h: 7 },
                    { id: 'st6', label: '협거 (ST6)', x: 14, y: 82, w: 14, h: 7 },
                  ].map((s, idx) => (
                    <button
                      key={`side-${idx}`}
                      type="button"
                      onClick={() => openPointById(s.id)}
                      style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, height: `${s.h}%` }}
                      title={`${s.label} — 클릭하여 설명 보기`}
                      aria-label={`${s.label} 상세 설명 열기`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 rounded hover:bg-[#D95D39]/20 hover:ring-2 hover:ring-[#D95D39] transition-all cursor-pointer"
                    />
                  ))}
                </div>
                <p className="text-xs font-semibold text-[#3C4640] mt-2">
                  측면 · 혈점 클릭 시 설명 팝업
                </p>
              </div>
            </div>
          </div>

          {/* 4 Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FACE_LIFTING_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl bg-white border border-[#E5DEC9] p-5 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#2D6A4F]">
                    <span className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center">
                      {st.step}
                    </span>
                    STEP {st.step}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      st.pressure === '깊고 지그시'
                        ? 'bg-[#FDF0ED] text-[#C84B28]'
                        : st.pressure === '사선 리프팅'
                          ? 'bg-[#EEF5F1] text-[#2D6A4F]'
                          : 'bg-[#EEF3F8] text-[#2F5B78]'
                    }`}
                  >
                    압력: {st.pressure}
                  </span>
                </div>

                <h4 className="font-serif-kr text-lg font-bold text-[#1E2421]">{st.title}</h4>

                <div className="rounded-xl px-3 py-2 bg-[#FAF8F2] border border-[#ECE6D6] text-xs font-semibold text-[#2E3833]">
                  동선: {st.path}
                </div>

                <p className="text-sm text-[#38423D] leading-relaxed">{st.technique}</p>
                <p className="text-xs text-[#66706A] leading-relaxed">
                  <strong>목적:</strong> {st.purpose}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {st.pointIds.map((pid) => {
                    const pt = ACUPOINTS.find((a) => a.id === pid)
                    if (!pt) return null
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => openPointById(pid)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F3EFE5] text-[#27302B] hover:bg-[#D95D39] hover:text-white transition-colors cursor-pointer"
                      >
                        {pt.name} ({pt.code})
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Hand Quick 6 + Hand Massage 10 + 6 Basic Techniques */}
      {subTab === 'hand-massage' && (
        <div className="space-y-6">
          {/* Quick 6 Symptoms Hand Acupressure */}
          <div className="rounded-3xl bg-white border border-[#E4DEC9] p-5 sm:p-6 shadow-xs">
            <div className="mb-4">
              <h3 className="font-serif-kr text-xl font-bold text-[#1E2421]">
                증상별 즉각 손 지압 6선
              </h3>
              <p className="text-xs text-[#66706A]">
                일상에서 가장 자주 겪는 6가지 증상을 손 한 번으로 가볍게 관리하세요.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5">
                <img
                  src="./images/hand-symptoms-6.png"
                  alt="증상별 손 지압 6가지 도해"
                  className="w-full h-auto rounded-2xl border border-[#EAE3D2] bg-white"
                />
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HAND_QUICK_CARDS.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => openPointById(card.relatedPointId)}
                    className="rounded-2xl p-4 bg-[#FAF8F2] border border-[#E8E2D2] hover:border-[#2D6A4F] transition-all cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: card.color }}
                      >
                        {card.id}
                      </span>
                      <h4 className="font-bold text-sm text-[#1E2421]">{card.title}</h4>
                    </div>
                    <p className="text-[11px] font-semibold text-[#2D6A4F]">{card.subtitle}</p>
                    <p className="text-xs text-[#3C4640] leading-relaxed">{card.description}</p>
                    <p className="text-[11px] text-[#6B756F]">→ {card.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 10 Hand Massage Techniques */}
          <div className="rounded-3xl bg-white border border-[#E4DEC9] p-5 sm:p-6 shadow-xs">
            <div className="mb-4">
              <h3 className="font-serif-kr text-xl font-bold text-[#1E2421]">
                바로 효과보는 ‘손마사지’ 방법 10가지
              </h3>
              <p className="text-xs text-[#66706A]">
                그림 번호(1~10)에 맞춰 따라 할 수 있는 일상 손 마사지 사전입니다.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5">
                <img
                  src="./images/hand-massage-10.png"
                  alt="바로 효과보는 손마사지 방법 10가지"
                  className="w-full h-auto rounded-2xl border border-[#EAE3D2] bg-white"
                />
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HAND_MASSAGE_10.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl p-3.5 bg-[#FAF8F2] border border-[#EAE3D2] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-[#1E2421]">
                        {m.id}. {m.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EEF5F1] text-[#2D6A4F] shrink-0">
                        {m.symptomTag}
                      </span>
                    </div>
                    <p className="text-xs text-[#47514C] leading-relaxed">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6 Basic Hand Massage Flow */}
          <div className="rounded-3xl bg-[#F4EFE3] border border-[#E2DAC6] p-5 sm:p-6">
            <h3 className="font-serif-kr text-lg font-bold text-[#1E2421] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#2D6A4F]" /> 기본 손 마사지 6단계 마무리 기술
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {HAND_TECHNIQUES_6.map((tech) => (
                <div
                  key={tech.step}
                  className="rounded-2xl bg-white/95 border border-[#E6DFCE] p-4 space-y-1.5"
                >
                  <span className="text-xs font-bold text-[#D95D39]">STEP {tech.step}</span>
                  <h4 className="font-bold text-sm text-[#1E2421]">{tech.title}</h4>
                  <p className="text-xs text-[#4C5651] leading-relaxed">{tech.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
