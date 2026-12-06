'use client'

import type Lenis from 'lenis'

let lenis: Lenis | null = null
let locked = false

export const getLenis = () => lenis

export function setLenis(instance: Lenis | null) {
  lenis = instance
  if (instance && locked) instance.stop()
}

export function lockScroll() {
  locked = true
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  locked = false
  lenis?.start()
  document.documentElement.style.overflow = ''
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.4 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

/** Intro coordination: runs the callback once the intro wipe has cleared (or immediately if skipped). */
export function onIntroReady(cb: () => void) {
  const root = document.documentElement
  if (root.dataset.introDone === '1') {
    cb()
    return () => {}
  }
  const handler = () => cb()
  window.addEventListener('netmax:intro-done', handler, { once: true })
  return () => window.removeEventListener('netmax:intro-done', handler)
}

export function markIntroDone() {
  document.documentElement.dataset.introDone = '1'
  window.dispatchEvent(new Event('netmax:intro-done'))
}
