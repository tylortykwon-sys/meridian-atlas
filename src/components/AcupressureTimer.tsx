import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Volume2, VolumeX, CheckCircle2 } from 'lucide-react'

interface AcupressureTimerProps {
  pointName: string
  durationSeconds: number
  recommendedReps: number
  compact?: boolean
  onComplete?: () => void
}

export const AcupressureTimer: React.FC<AcupressureTimerProps> = ({
  pointName,
  durationSeconds,
  recommendedReps,
  compact = false,
  onComplete,
}) => {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'press' | 'rest' | 'done'>('press')
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds)
  const [currentRep, setCurrentRep] = useState(1)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const restSeconds = 3

  // Reset when point changes
  useEffect(() => {
    setIsRunning(false)
    setPhase('press')
    setSecondsLeft(durationSeconds)
    setCurrentRep(1)
  }, [pointName, durationSeconds, recommendedReps])

  const playChime = (freq: number) => {
    if (!soundEnabled) return
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      const ctx = audioCtxRef.current
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.35)
    } catch {
      // Ignore audio errors when blocked by autoplay policy
    }
  }

  useEffect(() => {
    if (!isRunning || phase === 'done') return

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1

        if (phase === 'press') {
          if (currentRep >= recommendedReps) {
            setPhase('done')
            setIsRunning(false)
            playChime(660)
            onComplete?.()
            return 0
          }
          setPhase('rest')
          playChime(440)
          return restSeconds
        } else {
          setCurrentRep((r) => r + 1)
          setPhase('press')
          playChime(528)
          return durationSeconds
        }
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning, phase, currentRep, recommendedReps, durationSeconds, onComplete])

  const handleReset = () => {
    setIsRunning(false)
    setPhase('press')
    setSecondsLeft(durationSeconds)
    setCurrentRep(1)
  }

  const totalCurrent = phase === 'press' ? durationSeconds : restSeconds
  const progress = phase === 'done' ? 100 : ((totalCurrent - secondsLeft) / totalCurrent) * 100

  return (
    <div
      className={`rounded-2xl border border-[#E4DEC9] bg-[#FAF7F0] ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2D6A4F]">
            실전 지압 타이머
          </span>
          <p className="text-sm font-semibold text-[#1E2421]">
            {pointName} · {durationSeconds}초 압박 × {recommendedReps}회
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSoundEnabled((s) => !s)}
          className="p-2 rounded-full text-[#5A635E] hover:bg-[#ECE6D6] transition-colors"
          title={soundEnabled ? '알림음 끄기' : '알림음 켜기'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex items-center gap-4">
        {/* Breathing Circle */}
        <div
          className={`relative flex items-center justify-center w-16 h-16 shrink-0 rounded-full border-2 transition-colors ${
            phase === 'done'
              ? 'bg-[#2D6A4F] border-[#2D6A4F] text-white'
              : phase === 'press'
                ? 'bg-[#D95D39]/12 border-[#D95D39] text-[#B84323]'
                : 'bg-[#2D6A4F]/12 border-[#2D6A4F] text-[#2D6A4F]'
          } ${isRunning ? 'animate-breathe' : ''}`}
        >
          {phase === 'done' ? (
            <CheckCircle2 className="w-7 h-7" />
          ) : (
            <div className="text-center leading-tight">
              <span className="text-xl font-bold tabular-nums">{secondsLeft}</span>
              <span className="block text-[10px] font-medium">초</span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-[#1E2421]">
              {phase === 'done'
                ? '지압 루틴 완료! 수고하셨습니다'
                : phase === 'press'
                  ? '지그시 누르며 숨 길게 내쉬기'
                  : '잠시 힘 빼고 숨 들이쉬기'}
            </span>
            <span className="text-[#5A635E] font-medium tabular-nums">
              {Math.min(currentRep, recommendedReps)} / {recommendedReps}회
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#E8E2D2] overflow-hidden mb-3">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                phase === 'press' ? 'bg-[#D95D39]' : 'bg-[#2D6A4F]'
              }`}
              style={{ width: `${Math.max(progress, isRunning ? 8 : 0)}%` }}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (phase === 'done') {
                  handleReset()
                  setIsRunning(true)
                } else {
                  setIsRunning((r) => !r)
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#2D6A4F] text-white hover:bg-[#23543E] transition-colors cursor-pointer"
            >
              {isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> 일시정지
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> {phase === 'done' ? '다시 시작' : '타이머 시작'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-[#525B56] bg-white border border-[#DDD6C5] hover:bg-[#F3EFE4] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 초기화
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
