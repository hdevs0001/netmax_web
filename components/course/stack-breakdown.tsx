'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { toolIcons } from '@/components/course/icon-map'
import { Batch, Heading, lightCard, Section } from '@/components/course/shared'
import { useReducedMotion } from '@/hooks/use-media'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

type Data = NonNullable<Course['stackBreakdown']>
type StackCardData = Data['stacks'][number]['cards'][number]

/** Same tilt as the home page course cards: fine pointers only, composited via quickTo, will-change only while hovering. */
function TiltCard({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(el, { transformPerspective: 900 })
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })
        let frame = 0
        let last: PointerEvent | null = null

        const apply = () => {
          frame = 0
          if (!last) return
          const r = el.getBoundingClientRect()
          ry(((last.clientX - r.left) / r.width - 0.5) * 5)
          rx(-((last.clientY - r.top) / r.height - 0.5) * 5)
        }
        const onMove = (e: PointerEvent) => {
          last = e
          if (!frame) frame = requestAnimationFrame(apply)
        }
        const onEnter = () => {
          el.style.willChange = 'transform'
        }
        const onLeave = () => {
          last = null
          rx(0)
          ry(0)
          window.setTimeout(() => {
            el.style.willChange = ''
          }, 550)
        }
        el.addEventListener('pointerenter', onEnter)
        el.addEventListener('pointermove', onMove, { passive: true })
        el.addEventListener('pointerleave', onLeave)
        return () => {
          cancelAnimationFrame(frame)
          el.removeEventListener('pointerenter', onEnter)
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
          el.style.willChange = ''
          gsap.set(el, { rotationX: 0, rotationY: 0 })
        }
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div ref={ref} data-cursor={label} className="h-full">
      {children}
    </div>
  )
}

function StackCard({ card, animateLetter = false }: { card: StackCardData; animateLetter?: boolean }) {
  const Icon = toolIcons[card.icon]
  const letterClass =
    'block font-display text-[7rem] font-extrabold leading-[0.85] text-transparent [-webkit-text-stroke:2px_var(--color-leaf-500)] md:text-[8rem]'

  return (
    <article className={cn(lightCard, 'flex h-full flex-col overflow-hidden p-6 md:p-7')}>
      <div className="flex items-start justify-between gap-4">
        {animateLetter ? (
          // The big letter morphs (R <-> A) a beat after the card slides in.
          <motion.span
            aria-hidden="true"
            className={letterClass}
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {card.letter}
          </motion.span>
        ) : (
          <span aria-hidden="true" className={letterClass}>
            {card.letter}
          </span>
        )}
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mist-100 text-forest-800">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold text-forest-800">{card.name}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {card.points.map((point) => (
          <li key={point} className="flex gap-2.5 text-sm leading-snug text-ink/75">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-leaf-500" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  )
}

/**
 * The one slot that differs between stacks. Every variant is rendered once, invisible, in the same grid cell,
 * so the cell is always as tall as the tallest variant at the current width and the page height never changes.
 */
function SwapSlot({ card, variants, reduced }: { card: StackCardData; variants: StackCardData[]; reduced: boolean }) {
  return (
    <div className="grid h-full">
      {variants.map((v) => (
        <div key={v.name} aria-hidden="true" inert className="invisible col-start-1 row-start-1">
          <StackCard card={v} />
        </div>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={card.name}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -24 }}
          transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <StackCard card={card} animateLetter={!reduced} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function StackBreakdown({ data }: { data?: Course['stackBreakdown'] }) {
  const reduced = useReducedMotion()
  const [activeId, setActiveId] = useState(data?.stacks[0]?.id)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  if (!data?.stacks.length) return null
  const { stacks } = data
  const index = Math.max(0, stacks.findIndex((s) => s.id === activeId))
  const active = stacks[index]

  // Slot i is static when every stack shows the same card there; only differing slots animate.
  const slots = stacks[0].cards.map((first, i) => {
    const variants = stacks.map((s) => s.cards[i]).filter((c): c is StackCardData => !!c)
    return { i, variants, same: variants.every((v) => v.name === first.name) }
  })

  const select = (next: number) => {
    const to = (next + stacks.length) % stacks.length
    setActiveId(stacks[to].id)
    tabs.current[to]?.focus()
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') select(index + 1)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') select(index - 1)
    else if (e.key === 'Home') select(0)
    else if (e.key === 'End') select(stacks.length - 1)
    else return
    e.preventDefault()
  }

  return (
    <Section id="stacks" theme="light">
      <Heading id="stacks" eyebrow="The stack, piece by piece" title={data.heading} accent="course details" />
      <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-ink/75">{data.intro}</p>

      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div role="tablist" aria-label="Choose a stack" className="flex w-fit gap-1 rounded-full bg-white p-1.5 shadow-card">
          {stacks.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`stack-tab-${s.id}`}
              aria-selected={i === index}
              aria-controls="stack-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => setActiveId(s.id)}
              onKeyDown={onKeyDown}
              className="relative min-h-11 min-w-24 rounded-full px-6 text-sm font-semibold text-forest-800 focus-visible:outline-offset-[-2px]"
            >
              {i === index && <motion.span layoutId="stack-toggle" className="absolute inset-0 rounded-full bg-leaf-500" transition={{ duration: reduced ? 0 : 0.35 }} />}
              <span className="relative">{s.label}</span>
            </button>
          ))}
        </div>
        {/* Both taglines are the same length, and the line keeps its height, so nothing below moves. */}
        <p aria-live="polite" className="min-h-6 text-sm font-semibold text-forest-700">
          {active.tagline}
        </p>
      </div>

      {/* Two columns from `md` up: on desktop the sticky lead card reserves the right-hand 440px, so four across would be ~190px each. */}
      <Batch>
        <div role="tabpanel" id="stack-panel" aria-labelledby={`stack-tab-${active.id}`} className="grid gap-4 md:grid-cols-2">
          {slots.map(({ i, variants, same }) => {
            const card = active.cards[i] ?? variants[0]
            return (
              <div key={i} data-batch="" className="min-w-0">
                <TiltCard label={card.name}>{same ? <StackCard card={card} /> : <SwapSlot card={card} variants={variants} reduced={reduced} />}</TiltCard>
              </div>
            )
          })}
        </div>
      </Batch>
    </Section>
  )
}
