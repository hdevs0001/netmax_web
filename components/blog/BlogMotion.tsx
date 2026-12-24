'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

/**
 * data-enter: entrance · data-card: hover lift + image scale · data-press: button feedback.
 * Everything runs only when motion is allowed and is reverted on unmount.
 */
export function BlogMotion({ children, className, watch }: { children: React.ReactNode; className?: string; watch?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)
        const enter = q('[data-enter]')
        if (enter.length)
          gsap.from(enter, { y: 24, autoAlpha: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'all' })

        const cleanups: (() => void)[] = []
        const on = (el: Element, type: string, fn: () => void) => {
          el.addEventListener(type, fn)
          cleanups.push(() => el.removeEventListener(type, fn))
        }
        const tween = (target: Element | null, vars: gsap.TweenVars) =>
          target && gsap.to(target, { duration: 0.4, ease: 'power2.out', overwrite: 'auto', ...vars })

        q('[data-card]').forEach((card: Element) => {
          const image = card.querySelector('[data-image]')
          const title = card.querySelector('[data-title]')
          const set = (active: boolean) => () => {
            tween(image, { scale: active ? 1.06 : 1 })
            tween(title, { x: active ? 4 : 0 })
          }
          on(card, 'pointerenter', set(true))
          on(card, 'pointerleave', set(false))
          on(card, 'focusin', set(true))
          on(card, 'focusout', set(false))
        })
        q('[data-press]').forEach((button: Element) => {
          on(button, 'pointerdown', () => tween(button, { scale: 0.95, duration: 0.1 }))
          on(button, 'pointerup', () => tween(button, { scale: 1 }))
          on(button, 'pointerleave', () => tween(button, { scale: 1 }))
        })
        return () => cleanups.forEach((fn) => fn())
      })
      return () => media.revert()
    },
    { scope: root, dependencies: [watch], revertOnUpdate: true },
  )

  return <div ref={root} className={className}>{children}</div>
}
