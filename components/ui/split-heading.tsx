'use client'

import { createElement, useRef, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { onIntroReady } from '@/lib/scroll'
import { cn } from '@/lib/utils'

type SplitHeadingProps = {
  as?: 'h1' | 'h2' | 'h3' | 'p'
  children: ReactNode
  className?: string
  /** `scroll` plays when the heading enters the viewport, `intro` waits for the intro wipe to clear. */
  trigger?: 'scroll' | 'intro'
  /** Stagger by word instead of by line. */
  byWord?: boolean
  id?: string
}

export function SplitHeading({
  as = 'h2',
  children,
  className,
  trigger = 'scroll',
  byWord = false,
  id,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return

      let cancelled = false
      let split: SplitText | undefined
      let stopIntro: (() => void) | undefined
      let ctx: gsap.Context | undefined

      document.fonts.ready.then(() => {
        if (cancelled) return
        ctx = gsap.context(() => {
          split = SplitText.create(el, {
            type: byWord ? 'lines,words' : 'lines',
            mask: 'lines',
            maskClass: 'split-mask',
            autoSplit: true,
            onSplit(self) {
              el.style.visibility = 'visible'
              const tween = gsap.from(byWord ? self.words : self.lines, {
                yPercent: 110,
                duration: 0.9,
                ease: 'power4.out',
                stagger: byWord ? 0.08 : 0.1,
                paused: trigger === 'intro',
                scrollTrigger:
                  trigger === 'scroll'
                    ? { trigger: el, start: 'top 80%', once: true }
                    : undefined,
              })
              if (trigger === 'intro') {
                stopIntro?.()
                stopIntro = onIntroReady(() => tween.play())
              }
              return tween
            },
          })
        }, el)
      })

      return () => {
        cancelled = true
        stopIntro?.()
        split?.revert()
        ctx?.revert()
      }
    },
    { scope: ref },
  )

  return createElement(
    as,
    { ref, id, 'data-split': '', className: cn('text-balance', className) },
    children,
  )
}
