'use client'

import { animate, motion, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Heading, Section } from '@/components/course/shared'
import { useMediaQuery } from '@/hooks/use-media'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

/** Drag strip for mouse users; native snap scrolling for touch, reduced motion and no-JS. */
export function Gallery({ gallery, heading }: { gallery?: Course['gallery']; heading?: string }) {
  const drag = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const x = useMotionValue(0)
  const [min, setMin] = useState(0)

  useEffect(() => {
    if (!drag || !box.current || !track.current) return void x.set(0)
    const measure = () => setMin(Math.min(0, box.current!.clientWidth - track.current!.scrollWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(box.current)
    observer.observe(track.current)
    measure()
    return () => observer.disconnect()
  }, [drag, x])

  if (!gallery?.length) return null

  const nudge = (by: number) => animate(x, Math.max(min, Math.min(0, x.get() + by)), { duration: 0.4 })

  return (
    <Section id="gallery" theme="dark" className="pt-0 md:pt-0 lg:pt-0">
      <Heading id="gallery" dark eyebrow="Campus" title={heading ?? "Life at Netmax"} accent="Netmax" />
      <div
        ref={box}
        tabIndex={0}
        aria-label="Photo gallery"
        data-cursor={drag ? 'Drag' : undefined}
        onKeyDown={(e) => {
          if (!drag) return
          if (e.key === 'ArrowRight') nudge(-340)
          if (e.key === 'ArrowLeft') nudge(340)
        }}
        className={cn('[scrollbar-width:none] [&::-webkit-scrollbar]:hidden', drag ? 'overflow-clip' : 'snap-x snap-mandatory overflow-x-auto')}
      >
        <motion.ul
          ref={track}
          drag={drag ? 'x' : false}
          dragConstraints={{ left: min, right: 0 }}
          dragElastic={0.08}
          style={{ x }}
          className={cn('flex w-max gap-4', drag && 'cursor-grab active:cursor-grabbing')}
        >
          {gallery.map((photo) => (
            <li key={photo.src} className="relative aspect-[4/3] w-[78vw] max-w-sm shrink-0 snap-center overflow-hidden rounded-[2rem] bg-forest-700 md:w-80">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 320px, 78vw" draggable={false} className="pointer-events-none object-cover" />
            </li>
          ))}
        </motion.ul>
      </div>
    </Section>
  )
}
