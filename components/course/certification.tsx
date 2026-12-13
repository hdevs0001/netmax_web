'use client'

import { Award } from 'lucide-react'
import { useRef } from 'react'
import { Batch, Heading, Section } from '@/components/course/shared'
import { ClipImage } from '@/components/ui/clip-image'
import { gsap, useGSAP } from '@/lib/gsap'
import type { Course } from '@/types/course'

export function Certification({ certification }: { certification?: Course['certification'] }) {
  const tilt = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = tilt.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(el, { transformPerspective: 900 })
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const box = el.getBoundingClientRect()
          ry(((e.clientX - box.left) / box.width - 0.5) * 8)
          rx(-((e.clientY - box.top) / box.height - 0.5) * 8)
        }
        const leave = () => {
          rx(0)
          ry(0)
        }
        el.addEventListener('pointermove', move, { passive: true })
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
      })
      return () => mm.revert()
    },
    { scope: tilt },
  )

  if (!certification?.benefits.length) return null

  return (
    <Section id="certification" theme="light">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading id="certification" eyebrow="Certification" title={certification.heading} accent="certification" />
          <Batch>
            <ul className="flex flex-col gap-6">
              {certification.benefits.map((b) => (
                <li key={b.title} data-batch="" className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-leaf-500/20 text-forest-800">
                    <Award aria-hidden="true" className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-forest-800">{b.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink/75">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Batch>
        </div>
        {certification.image && (
          <div ref={tilt} className="rounded-[2rem] shadow-card">
            <ClipImage src={certification.image} alt="Netmax course completion certificate" sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3]" />
          </div>
        )}
      </div>
    </Section>
  )
}
