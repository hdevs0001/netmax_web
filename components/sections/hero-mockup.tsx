'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { BriefcaseBusiness, CheckCircle2, Gauge, PartyPopper } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/use-media'
import { gsap } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const path = ['Python', 'ML', 'Deployment'] as const
const progressByStep = [8, 34, 68, 100, 100]

const chips = [
  { icon: CheckCircle2, text: 'Live project: AI parking camera', mark: 'Done', pos: '-left-2 top-6 md:-left-10', from: -1, hideOnMobile: false },
  { icon: Gauge, text: 'Mock test score 92%', mark: '', pos: '-right-2 top-1/2 md:-right-8', from: 1, hideOnMobile: false },
  { icon: PartyPopper, text: 'Placed at Orion eSolution', mark: '', pos: 'left-4 -bottom-6 md:left-0', from: -1, hideOnMobile: true },
] as const

export function HeroMockup() {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(reduced ? 4 : 0)
  const wrap = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) {
      setStep(4)
      return
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % 6), 1700)
    return () => window.clearInterval(id)
  }, [reduced])

  useEffect(() => {
    const el = wrap.current
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const moves = [
      { target: glow.current, f: 18 },
      { target: card.current, f: -10 },
    ].map(({ target, f }) => ({
      f,
      x: gsap.quickTo(target, 'x', { duration: 0.8, ease: 'power3.out' }),
      y: gsap.quickTo(target, 'y', { duration: 0.8, ease: 'power3.out' }),
    }))
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      moves.forEach((m) => {
        m.x(nx * m.f)
        m.y(ny * m.f)
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced])

  const progress = progressByStep[Math.min(step, 4)]
  const visibleChips = step === 5 ? 0 : step

  return (
    <div ref={wrap} className="relative mx-auto w-full max-w-md pb-8 lg:max-w-none">
      <div ref={glow} aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-4 overflow-hidden rounded-[2rem]">
          <Image
            src="/images/hero-student.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover opacity-45 blur-sm"
          />
        </div>
        <div className="absolute left-1/2 top-1/2 size-[120%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(101,177,118,0.35),transparent_60%)]" />
      </div>

      <div ref={card}>
        <div className="relative rounded-3xl border border-white/10 bg-forest-700/60 p-6 backdrop-blur-xl md:p-8">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-bold text-white">Your learning path</p>
            <span className="rounded-full bg-leaf-500/15 px-3 py-1 text-xs font-semibold text-leaf-300">
              {progress}%
            </span>
          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Learning progress">
            <motion.div
              className="h-full rounded-full bg-leaf-500"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <ol className="mt-5 flex justify-between">
            {path.map((label, i) => {
              const done = progress >= (i + 1) * 33
              return (
                <li key={label} className="flex items-center gap-2 text-sm">
                  <span
                    className={cn(
                      'size-2.5 rounded-full transition-colors duration-500',
                      done ? 'bg-leaf-500' : 'bg-white/25',
                    )}
                  />
                  <span className={cn('transition-colors', done ? 'text-white' : 'text-white/65')}>{label}</span>
                </li>
              )
            })}
          </ol>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              ['24', 'Courses'],
              ['20', 'Projects'],
              ['4.8', 'Rating'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-white/5 px-2 py-4">
                <p className="font-display text-2xl font-extrabold text-white">{v}</p>
                <p className="text-xs text-white/65">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {chips.map((chip, i) =>
            visibleChips > i ? (
              <motion.div
                key={chip.text}
                initial={{ opacity: 0, scale: 0.8, x: chip.from * 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  'absolute items-center gap-2 rounded-full border border-white/15 bg-forest-900/90 px-4 py-2.5 text-sm font-medium text-white shadow-xl backdrop-blur',
                  chip.pos,
                  chip.hideOnMobile ? 'hidden md:flex' : 'flex',
                )}
              >
                <chip.icon aria-hidden="true" className="size-4 text-leaf-500" />
                {chip.text}
                {chip.mark && <span className="text-leaf-500">✓</span>}
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>
        <BriefcaseBusiness className="sr-only" aria-hidden="true" />
      </div>
    </div>
  )
}
