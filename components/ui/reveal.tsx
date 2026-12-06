'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type RevealProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  delay?: number
}

/** Fades a single element up when it enters the viewport. */
export function Reveal({ as: Tag = 'div', children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} data-reveal="" className={className}>
      {children}
    </Tag>
  )
}

type GroupProps = {
  as?: ElementType
  children: ReactNode
  className?: string
  /** Seconds between each `[data-reveal]` descendant. */
  stagger?: number
  start?: string
}

/** Staggers every `[data-reveal]` descendant in when the group enters the viewport. */
export function RevealGroup({
  as: Tag = 'div',
  children,
  className,
  stagger = 0.08,
  start = 'top 82%',
}: GroupProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const items = el.querySelectorAll('[data-reveal]')
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  )
}
