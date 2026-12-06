'use client'

import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

type CountUpProps = {
  value: number
  suffix?: string
  decimals?: number
  className?: string
}

const format = (n: number, decimals: number) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

export function CountUp({ value, suffix = '', decimals = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      const state = { n: 0 }
      el.textContent = format(0, decimals) + suffix
      gsap.to(state, {
        n: value,
        duration: 2,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = format(state.n, decimals) + suffix
        },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <span ref={ref} className={className}>
      {format(value, decimals)}
      {suffix}
    </span>
  )
}
