'use client'

import { ArrowUpRight, Star } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import type { CourseSummary } from '@/types/course'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export function CourseCard({ course, className }: { course: CourseSummary; className?: string }) {
  const card = useRef<HTMLElement>(null)

  // 3D tilt: fine pointers only, rAF-throttled, composited via quickTo.
  useGSAP(
    () => {
      const el = card.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(el, { transformPerspective: 900 })
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })
        let frame = 0
        let last: PointerEvent | null = null

        const apply = () => {
          frame = 0
          if (!last) return
          const r = el.getBoundingClientRect()
          const px = (last.clientX - r.left) / r.width - 0.5
          const py = (last.clientY - r.top) / r.height - 0.5
          ry(px * 6)
          rx(-py * 6)
        }
        const onMove = (e: PointerEvent) => {
          last = e
          if (!frame) frame = requestAnimationFrame(apply)
        }
        const onEnter = () => {
          el.style.willChange = 'transform'
        }
        const onLeave = () => {
          last = null
          rx(0)
          ry(0)
          window.setTimeout(() => {
            el.style.willChange = ''
          }, 550)
        }
        el.addEventListener('pointerenter', onEnter)
        el.addEventListener('pointermove', onMove, { passive: true })
        el.addEventListener('pointerleave', onLeave)
        return () => {
          cancelAnimationFrame(frame)
          el.removeEventListener('pointerenter', onEnter)
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
          el.style.willChange = ''
          gsap.set(el, { rotationX: 0, rotationY: 0 })
        }
      })
      return () => mm.revert()
    },
    { scope: card },
  )

  return (
    <article
      ref={card}
      data-cursor="View"
      data-course-card=""
      className={cn(
        'group flex flex-col overflow-hidden rounded-3xl border border-forest-800/10 bg-white shadow-card transition-[translate,border-color] duration-500 [contain:layout_paint] hover:-translate-y-1.5 hover:border-leaf-500',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={course.image || '/placeholder.svg'}
          alt={`${course.title} classroom`}
          fill
          sizes="(min-width: 1024px) 380px, 80vw"
          style={{ objectPosition: course.imagePosition }}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-forest-900 px-3 py-1 text-xs font-semibold text-leaf-300">
          {course.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[length:var(--text-h3)] font-extrabold leading-tight text-forest-800">
          {course.title}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-forest-800">
          {[course.durationLabel, course.modulesLabel, course.modeLabel].map((m) => (
            <li key={m} className="rounded-full bg-mist-100 px-3 py-1.5">
              {m}
            </li>
          ))}
        </ul>
        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-ink/75">{course.blurb}</p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800">
            <Star aria-hidden="true" className="size-4 fill-ember-500 text-ember-500" />
            {course.rating} · Top Rated
          </span>
          <a
            href={course.href}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-forest-800 underline-offset-4 hover:underline"
          >
            View course<span className="sr-only">: {course.title}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  )
}
