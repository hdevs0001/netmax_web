'use client'

import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type DoodleKind = 'sparkle' | 'gear' | 'node' | 'cursor'

const paths: Record<DoodleKind, React.ReactNode> = {
  sparkle: (
    <path
      d="M24 3v42M3 24h42M9 9l30 30M39 9L9 39"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  ),
  gear: (
    <g fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="24" cy="24" r="7" />
      <path d="M21 4h6l1 5 4 2 4.5-3 4.2 4.2-3 4.5 2 4 5 1v6l-5 1-2 4 3 4.5-4.2 4.2-4.5-3-4 2-1 5h-6l-1-5-4-2-4.5 3-4.2-4.2 3-4.5-2-4-5-1v-6l5-1 2-4-3-4.5L11.5 8l4.5 3 4-2z" />
    </g>
  ),
  node: (
    <g fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
      <circle cx="10" cy="12" r="5" />
      <circle cx="38" cy="14" r="5" />
      <circle cx="24" cy="38" r="5" />
      <path d="M15 13l18 1M12 17l9 16M36 19l-9 15" />
    </g>
  ),
  cursor: (
    <path
      d="M10 6l28 14-12 4-4 12z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  ),
}

type DoodleProps = {
  kind: DoodleKind
  className?: string
  /** Total rotation in degrees across the scroll span. */
  rotate?: number
}

/** Decorative sticker that slowly rotates as the page scrolls. */
export function Doodle({ kind, className, rotate = 90 }: DoodleProps) {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      gsap.fromTo(
        el,
        { rotation: -rotate / 2 },
        {
          rotation: rotate / 2,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={cn('pointer-events-none absolute size-12 md:size-16', className)}
    >
      {paths[kind]}
    </svg>
  )
}
