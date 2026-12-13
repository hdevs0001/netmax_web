'use client'

import { useRef } from 'react'
import { courseIcons } from '@/components/course/icon-map'
import { Batch, darkCard, Heading, Section } from '@/components/course/shared'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

export function Why({ why }: { why: Course['whyChoose'] }) {
  const grid = useRef<HTMLUListElement>(null)

  // Cursor spotlight: desktop only, written to CSS variables without React state.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const cleanups = Array.from(grid.current?.querySelectorAll<HTMLElement>('[data-spot]') ?? []).map((card) => {
          const pos = { x: 0, y: 0 }
          const write = () => {
            card.style.setProperty('--mx', `${pos.x}px`)
            card.style.setProperty('--my', `${pos.y}px`)
          }
          const x = gsap.quickTo(pos, 'x', { duration: 0.35, ease: 'power3.out', onUpdate: write })
          const y = gsap.quickTo(pos, 'y', { duration: 0.35, ease: 'power3.out', onUpdate: write })
          const move = (e: PointerEvent) => {
            const box = card.getBoundingClientRect()
            x(e.clientX - box.left)
            y(e.clientY - box.top)
          }
          card.addEventListener('pointermove', move, { passive: true })
          return () => card.removeEventListener('pointermove', move)
        })
        return () => cleanups.forEach((fn) => fn())
      })
      return () => mm.revert()
    },
    { scope: grid },
  )

  if (!why.items.length) return null

  return (
    <Section id="why" theme="dark">
      <Heading id="why" dark eyebrow="Why us" title={why.heading} accent="Netmax" />
      {why.subheading && <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-white/75">{why.subheading}</p>}
      <Batch>
        <ul ref={grid} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item) => {
            const Icon = courseIcons[item.icon]
            return (
              <li key={item.title} data-batch="">
                <div data-spot="" className={cn(darkCard, 'group relative h-full overflow-hidden p-6')}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,50%),rgba(101,177,118,0.22),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <Icon aria-hidden="true" className="relative size-7 text-leaf-500" />
                  <h3 className="relative mt-5 font-display text-lg font-bold leading-tight">{item.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </Batch>
    </Section>
  )
}
