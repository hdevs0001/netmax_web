'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || prefersReducedMotion()) return
    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.1, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.1, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3.out' })

    const move = (e: MouseEvent) => {
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }
    const over = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(target?.dataset.cursor ?? '')
    }
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', over, { passive: true })
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div ref={dot} className="absolute left-0 top-0 -ml-1 -mt-1 size-2 rounded-full bg-leaf-500" />
      <div
        ref={ring}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-leaf-500/70 text-[0.7rem] font-semibold uppercase tracking-wider text-forest-900 transition-[width,height,margin,background-color] duration-300"
        style={{
          width: label ? 84 : 32,
          height: label ? 84 : 32,
          marginLeft: label ? -42 : -16,
          marginTop: label ? -42 : -16,
          backgroundColor: label ? 'var(--color-leaf-500)' : 'transparent',
        }}
      >
        {label}
      </div>
    </div>
  )
}
