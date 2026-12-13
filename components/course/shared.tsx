'use client'

import { useRef, type ReactNode } from 'react'
import { Eyebrow } from '@/components/ui/eyebrow'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Theme = 'dark' | 'light' | 'mist'

const themes: Record<Theme, string> = {
  dark: 'bg-forest-900 text-white',
  light: 'bg-paper text-ink',
  mist: 'bg-mist-100 text-ink',
}

/** `data-shell` lets the page reserve room for the desktop lead card. */
export function Section({
  id,
  theme,
  className,
  children,
}: {
  id?: string
  theme: Theme
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      data-theme={theme === 'dark' ? 'dark' : 'light'}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className={cn('relative py-20 md:py-28 lg:py-36', themes[theme], className)}
    >
      <div data-shell="" className="container-x">
        {children}
      </div>
    </section>
  )
}

/** One accent word per heading: leaf text on dark, hand-drawn orange underline on light. */
export function Heading({
  id,
  eyebrow,
  title,
  accent,
  dark,
  className,
}: {
  id: string
  eyebrow: string
  title: string
  accent?: string
  dark?: boolean
  className?: string
}) {
  const at = accent ? title.indexOf(accent) : -1
  return (
    <div className="mb-10 md:mb-14">
      <Eyebrow className={cn(!dark && 'text-forest-700')}>{eyebrow}</Eyebrow>
      <SplitHeading
        id={`${id}-heading`}
        className={cn(
          'max-w-3xl font-display text-[length:clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em] [&_.split-mask]:-mb-[0.12em] [&_.split-mask]:pb-[0.12em]',
          dark ? 'text-white' : 'text-forest-800',
          className,
        )}
      >
        {at < 0 || !accent ? (
          title
        ) : (
          <>
            {title.slice(0, at)}
            {dark ? <span className="text-leaf-500">{accent}</span> : <UnderlineWord>{accent}</UnderlineWord>}
            {title.slice(at + accent.length)}
          </>
        )}
      </SplitHeading>
    </div>
  )
}

/** Fades `[data-batch]` descendants up in groups. Content is visible without JS or with reduced motion. */
export function Batch({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const items = Array.from(ref.current.querySelectorAll<HTMLElement>('[data-batch]')).filter(
        (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
      )
      if (!items.length) return
      gsap.set(items, { opacity: 0, y: 40 })
      ScrollTrigger.batch(items, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'opacity,transform' }),
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export const lightCard = 'rounded-3xl border border-forest-800/10 bg-white shadow-card'
export const darkCard = 'rounded-3xl border border-white/10 bg-forest-700/60'
