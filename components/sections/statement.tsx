'use client'

import { useRef } from 'react'
import { CountUp } from '@/components/ui/count-up'
import { Doodle } from '@/components/ui/doodle'
import { RevealGroup } from '@/components/ui/reveal'
import { stats, statementText } from '@/data/content'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

export function Statement() {
  const root = useRef<HTMLElement>(null)
  const words = statementText.split(' ')

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const targets = root.current?.querySelectorAll('[data-word]')
      if (!targets?.length) return
      gsap.fromTo(
        targets,
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      data-theme="dark"
      aria-label="About Netmax"
      className="grain section-layer section-y relative overflow-hidden bg-forest-900"
    >
      <Doodle kind="sparkle" className="left-6 top-16 text-leaf-500 md:left-16" />
      <Doodle kind="cursor" className="bottom-24 right-6 text-ember-500 md:right-20" rotate={60} />
      <div className="container-x">
        <p
          data-statement
          className="max-w-5xl font-display text-[clamp(1.875rem,4.8vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
        >
          <span className="sr-only">{statementText}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i} data-word>
                {w}
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </span>
        </p>

        <RevealGroup className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/10 pt-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal>
              <p className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl lg:text-7xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 text-base font-semibold text-leaf-300">{s.label}</p>
              <p className="text-sm text-white/65">{s.note}</p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
