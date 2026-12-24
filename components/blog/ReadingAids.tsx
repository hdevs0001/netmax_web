'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap'
import type { Heading } from '@/lib/blog/content'

export function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = document.getElementById(targetId)
        if (!el || !bar.current) return
        const { top, height } = el.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)))
        bar.current.style.transform = `scaleX(${progress})`
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [targetId])
  return <div ref={bar} aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-1 origin-left scale-x-0 bg-ember-500" />
}

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id)
  const nav = useRef<HTMLElement>(null)
  const marker = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const update = () => {
      let current = headings[0]?.id
      for (const { id } of headings) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top < 160) current = id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [headings])

  useGSAP(
    () => {
      const link = nav.current?.querySelector<HTMLElement>(`a[data-id="${active}"]`)
      if (link && marker.current)
        gsap.to(marker.current, { y: link.offsetTop, height: link.offsetHeight, duration: prefersReducedMotion() ? 0 : 0.35, ease: 'power3.out' })
    },
    { dependencies: [active], scope: nav },
  )

  if (!headings.length) return null
  return (
    <nav ref={nav} aria-label="Table of contents" className="relative border-l border-white/15">
      <span ref={marker} aria-hidden="true" className="absolute -left-px top-0 h-0 w-0.5 bg-leaf-500" />
      {headings.map((h) => (
        <a key={h.id} data-id={h.id} href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}
          className={`block py-1.5 text-sm leading-snug transition-colors hover:text-white ${h.level > 2 ? 'pl-7' : 'pl-4'} ${active === h.id ? 'text-white' : 'text-white/55'}`}>
          {h.text}
        </a>
      ))}
    </nav>
  )
}
