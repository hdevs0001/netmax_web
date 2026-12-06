'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CourseCard } from '@/components/sections/course-card'
import { Doodle } from '@/components/ui/doodle'
import { Eyebrow } from '@/components/ui/eyebrow'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { courseFilters, courses, type CourseFilter } from '@/data/courses'
import { useIsDesktop, useReducedMotion } from '@/hooks/use-media'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

function EndCard({ className }: { className?: string }) {
  return (
    <a
      href="#contact"
      data-cursor="View"
      className={cn(
        'group flex flex-col justify-between rounded-3xl bg-forest-800 p-8 text-white transition-transform duration-500 hover:-translate-y-1.5',
        className,
      )}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500">More to explore</span>
      <span className="font-display text-3xl font-extrabold leading-tight">Explore all 24 courses</span>
      <span className="flex size-14 items-center justify-center rounded-full bg-ember-500 text-forest-900">
        <ArrowUpRight aria-hidden="true" className="size-6 transition-transform duration-300 group-hover:rotate-45" />
      </span>
    </a>
  )
}

export function Courses() {
  const [filter, setFilter] = useState<CourseFilter>('All')
  const [active, setActive] = useState(0)
  const isDesktop = useIsDesktop()
  const reduced = useReducedMotion()
  const pinned = isDesktop && !reduced

  const list = useMemo(() => (filter === 'All' ? courses : courses.filter((c) => c.category === filter)), [filter])
  const total = list.length + 1

  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const carousel = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const t = track.current
      const s = section.current
      if (!pinned || !t || !s) return
      const dist = () => t.scrollWidth - window.innerWidth
      if (dist() <= 0) return
      gsap.to(t, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: s,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
            if (counter.current) {
              const n = Math.round(self.progress * (total - 1)) + 1
              counter.current.textContent = `${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
            }
          },
        },
      })
    },
    { scope: section, dependencies: [pinned, filter], revertOnUpdate: true },
  )

  useEffect(() => {
    const el = carousel.current
    if (!el || pinned) return
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null
      if (!first) return
      setActive(Math.round(el.scrollLeft / (first.offsetWidth + 16)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [pinned, filter])

  const heading = (
    <div className="container-x relative">
      <Doodle kind="gear" className="-top-6 right-4 text-leaf-500 md:right-12" />
      <Eyebrow num="01">Courses</Eyebrow>
      <SplitHeading className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest-800">
        Learn in-demand skills with <UnderlineWord>job-oriented</UnderlineWord> courses
      </SplitHeading>

      <div role="group" aria-label="Filter courses" className="mt-10 flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-card no-scrollbar md:w-fit">
        {courseFilters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f)
              setActive(0)
            }}
            className="relative min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold text-forest-800 focus-visible:outline-2 focus-visible:outline-leaf-500"
          >
            {filter === f && (
              <motion.span
                layoutId="course-filter"
                className="absolute inset-0 rounded-full bg-leaf-500"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <section
      id="courses"
      ref={section}
      data-theme="light"
      aria-label="Courses"
      className={cn(
        'section-layer relative overflow-hidden bg-mist-100',
        pinned ? 'flex min-h-svh flex-col justify-center py-24' : 'section-y',
      )}
    >
      {heading}

      {pinned ? (
        <>
          <div
            ref={track}
            className="mt-12 flex w-max gap-6"
            style={{ paddingInline: 'max(3rem, calc((100vw - 1320px) / 2 + 3rem))' }}
          >
            {list.map((c) => (
              <CourseCard key={c.slug} course={c} className="w-[380px] shrink-0" />
            ))}
            <EndCard className="w-[380px] shrink-0" />
          </div>
          <div className="container-x mt-10 flex items-center gap-6">
            <span ref={counter} className="font-display text-lg font-bold text-forest-800 tabular-nums">
              01 / {String(total).padStart(2, '0')}
            </span>
            <div className="h-0.5 flex-1 overflow-hidden bg-forest-800/10">
              <div ref={bar} className="h-full origin-left scale-x-0 bg-leaf-500" />
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            ref={carousel}
            tabIndex={0}
            aria-label="Course carousel"
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-8"
          >
            {list.map((c) => (
              <CourseCard key={c.slug} course={c} className="w-[80vw] max-w-sm shrink-0 snap-center md:w-[42vw]" />
            ))}
            <EndCard className="min-h-72 w-[80vw] max-w-sm shrink-0 snap-center md:w-[42vw]" />
          </div>
          <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
            {Array.from({ length: total }).map((_, i) => (
              <span key={i} className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-leaf-500' : 'w-2 bg-forest-800/20')} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
