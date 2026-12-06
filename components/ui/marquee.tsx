'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { getLenis } from '@/lib/scroll'
import { cn } from '@/lib/utils'

type MarqueeProps = {
  children: ReactNode
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  className?: string
  groupClassName?: string
  fade?: boolean
}

/** Infinite CSS marquee with a small scroll-velocity skew driven by Lenis. */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
  groupClassName,
  fade = true,
}: MarqueeProps) {
  const skewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = skewRef.current
    if (!el || prefersReducedMotion()) return
    const setSkew = gsap.quickSetter(el, 'skewX', 'deg') as (v: number) => void
    let current = 0
    const tick = () => {
      const velocity = getLenis()?.velocity ?? 0
      const target = gsap.utils.clamp(-6, 6, velocity * -0.12)
      if (Math.abs(target - current) < 0.01 && Math.abs(current) < 0.01) return
      current += (target - current) * 0.1
      setSkew(current)
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <div
      className={cn('marquee overflow-hidden', reverse && 'marquee-reverse', fade && 'marquee-fade', className)}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
    >
      <div ref={skewRef}>
        <div className="marquee-track">
          <div className={cn('flex shrink-0 items-center gap-4 pr-4', groupClassName)}>{children}</div>
          <div aria-hidden="true" className={cn('flex shrink-0 items-center gap-4 pr-4', groupClassName)}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
