'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'
import { setLenis } from '@/lib/scroll'

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement
    ScrollTrigger.config({ ignoreMobileResize: true })
    const reduce = prefersReducedMotion()
    let lenis: Lenis | null = null
    let tick: ((t: number) => void) | null = null

    if (reduce) {
      root.dataset.motion = 'off'
    } else {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: { offset: -16 } })
      setLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)
      tick = (t: number) => lenis?.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    // Tween the body colour between dark and light scenes.
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.utils.toArray<HTMLElement>('[data-theme]').forEach((section) => {
        const color = section.dataset.theme === 'dark' ? '#05201a' : '#ebeefb'
        ScrollTrigger.create({
          trigger: section,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => {
            if (self.isActive) gsap.to(document.body, { backgroundColor: color, duration: 0.6, ease: 'power3.out' })
          },
        })
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    document.fonts.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  return <>{children}</>
}
