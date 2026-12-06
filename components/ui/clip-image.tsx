'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type ClipImageProps = {
  src: string
  alt: string
  sizes: string
  className?: string
  imageClassName?: string
  priority?: boolean
  parallax?: boolean
  objectPosition?: string
}

/**
 * Image that is visible by default (SSR, no-JS, mobile, reduced motion).
 * On md+ with motion allowed, GSAP hides it itself, reveals it with a clip-path wipe on the
 * wrapper, and scales the <img> on its own layer. Parallax runs only on lg+ on a third layer,
 * so no two tweens ever share a target property.
 */
export function ClipImage({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  priority,
  parallax = false,
  objectPosition,
}: ClipImageProps) {
  const wrap = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = wrap.current
      const layer = inner.current
      const img = layer?.querySelector('img')
      if (!el || !layer || !img) return

      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const below = el.getBoundingClientRect().top > window.innerHeight * 0.88
        if (below) gsap.set(el, { clipPath: 'inset(100% 0 0 0)' })

        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.1,
            ease: 'power4.out',
            immediateRender: false,
            clearProps: 'clipPath',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
        gsap.fromTo(
          img,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 1.4,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      if (parallax) {
        mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            layer,
            { yPercent: 6 },
            {
              yPercent: -6,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      }

      return () => mm.revert()
    },
    { scope: wrap },
  )

  return (
    <div
      ref={wrap}
      className={cn(
        'relative overflow-hidden rounded-[2rem] bg-forest-700 max-md:motion-safe:animate-in max-md:motion-safe:fade-in max-md:motion-safe:duration-700',
        className,
      )}
    >
      <div ref={inner} className={cn('absolute inset-0', parallax && 'lg:-inset-y-[8%]')}>
        <Image
          src={src || '/placeholder.svg'}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          style={objectPosition ? { objectPosition } : undefined}
          className={cn('object-cover', imageClassName)}
        />
      </div>
    </div>
  )
}
