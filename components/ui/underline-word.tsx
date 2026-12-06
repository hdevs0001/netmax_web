'use client'

import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

/** Headline word with an orange hand-drawn underline that draws in on scroll. */
export function UnderlineWord({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLSpanElement>(null)
  const path = useRef<SVGPathElement>(null)

  useGSAP(
    () => {
      const el = path.current
      if (!el || prefersReducedMotion()) return
      const length = el.getTotalLength()
      gsap.set(el, { strokeDasharray: length, strokeDashoffset: length })
      gsap.to(el, {
        strokeDashoffset: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5,
        scrollTrigger: { trigger: wrap.current, start: 'top 85%', once: true },
      })
    },
    { scope: wrap },
  )

  return (
    <span ref={wrap} className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.05em] left-0 h-[0.18em] w-full text-ember-500"
      >
        <path
          ref={path}
          d="M3 9c30-6 60-7 95-4s62 4 99-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
