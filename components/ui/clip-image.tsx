'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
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

/** Image with a clip-path + scale reveal on scroll and optional scrubbed parallax. */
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
      const img = inner.current
      if (!el || !img || prefersReducedMotion()) return

      gsap.to(el, {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.1,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
      gsap.fromTo(
        img,
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      )
      if (parallax) {
        gsap.fromTo(
          img,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }
    },
    { scope: wrap },
  )

  return (
    <div
      ref={wrap}
      data-clip=""
      className={cn('relative overflow-hidden rounded-[2rem]', className)}
    >
      <div
        ref={inner}
        className={cn('absolute inset-0', parallax && '-inset-y-[8%] inset-x-0')}
      >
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
