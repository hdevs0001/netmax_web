'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CourseCard } from '@/components/sections/course-card'
import { Doodle } from '@/components/ui/doodle'
import { Eyebrow } from '@/components/ui/eyebrow'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { courseFilters, type CourseFilter } from '@/data/course-filters'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { getLenis } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import type { CourseSummary } from '@/types/course'

function EndCard({ className }: { className?: string }) {
  return (
    <a
      href="#contact"
      data-cursor="View"
      data-course-card=""
      className={cn(
        'group flex flex-col justify-between rounded-3xl bg-forest-800 p-8 text-white transition-[translate] duration-500 hover:-translate-y-1.5',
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

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

export function Courses({ courses }: { courses: CourseSummary[] }) {
  /** `selected` drives the tab UI instantly; `filter` is the list currently rendered. */
  const [selected, setSelected] = useState<CourseFilter>('All')
  const [filter, setFilter] = useState<CourseFilter>('All')
  const [busy, setBusy] = useState(false)
  const [active, setActive] = useState(0)

  const list = useMemo(() => (filter === 'All' ? courses : courses.filter((c) => c.category === filter)), [courses, filter])
  const total = list.length + 1
  const totalRef = useRef(total)
  totalRef.current = total

  const section = useRef<HTMLElement>(null)
  const carousel = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const running = useRef(false)

  // One ScrollTrigger for the whole lifetime of the section. Filtering never recreates it;
  // it only calls ScrollTrigger.refresh() so `end` / `x` are re-measured.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const s = section.current
        const t = track.current
        const w = carousel.current
        if (!s || !t || !w) return
        w.style.overflowX = 'hidden'
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth)

        const tween = gsap.to(t, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: s,
            start: 'top top',
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
              if (counter.current) {
                const n = Math.round(self.progress * (totalRef.current - 1)) + 1
                counter.current.textContent = `${String(n).padStart(2, '0')} / ${String(totalRef.current).padStart(2, '0')}`
              }
            },
          },
        })
        trigger.current = tween.scrollTrigger ?? null

        return () => {
          w.style.overflowX = ''
          trigger.current = null
        }
      })
      return () => mm.revert()
    },
    { scope: section },
  )

  // Native carousel: track the active dot (mobile / tablet / reduced motion).
  useEffect(() => {
    const el = carousel.current
    if (!el) return
    const onScroll = () => {
      const first = el.firstElementChild?.firstElementChild as HTMLElement | null
      if (!first) return
      setActive(Math.round(el.scrollLeft / (first.offsetWidth + 16)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const changeFilter = async (next: CourseFilter) => {
    if (next === selected || running.current) return
    running.current = true
    setBusy(true)
    setSelected(next)

    const cards = () => Array.from(track.current?.querySelectorAll<HTMLElement>('[data-course-card]') ?? [])
    const animate = !prefersReducedMotion()

    // 1. If we're scrolled inside the pinned range, glide back to the pin start first.
    const st = trigger.current
    if (st && window.scrollY > st.start + 4) {
      const lenis = getLenis()
      if (lenis) {
        lenis.scrollTo(st.start, { duration: 0.6, force: true })
        await wait(650)
      } else {
        window.scrollTo(0, st.start)
        await wait(50)
      }
    }
    carousel.current?.scrollTo({ left: 0 })

    // 2. Cards out.
    if (animate) {
      await gsap.to(cards(), { opacity: 0, y: -16, duration: 0.25, ease: 'power2.in', stagger: 0.04 }).then()
    }

    // 3. Swap the list synchronously, hide the result, then re-measure once.
    flushSync(() => {
      setFilter(next)
      setActive(0)
    })
    const incoming = cards()
    if (animate) gsap.set(incoming, { opacity: 0, y: 24 })
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    ScrollTrigger.refresh()

    // 4. Cards in.
    if (animate) {
      await gsap
        .to(incoming, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          stagger: 0.06,
          clearProps: 'opacity,y',
        })
        .then()
    }

    running.current = false
    setBusy(false)
  }

  const heading = (
    <div className="container-x relative">
      <Doodle kind="gear" className="-top-6 right-4 text-leaf-500 md:right-12" />
      <Eyebrow num="01">Courses</Eyebrow>
      <SplitHeading className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest-800">
        Learn in-demand skills with <UnderlineWord>job-oriented</UnderlineWord> courses
      </SplitHeading>

      <div
        role="group"
        aria-label="Filter courses"
        className="mt-10 flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-card no-scrollbar md:w-fit"
      >
        {courseFilters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={selected === f}
            disabled={busy && selected !== f}
            onClick={() => changeFilter(f)}
            className="relative min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold text-forest-800 focus-visible:outline-2 focus-visible:outline-leaf-500 disabled:cursor-wait"
          >
            {selected === f && (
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
      className="section-layer section-y relative overflow-hidden bg-mist-100 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-24"
    >
      {heading}

      <div
        ref={carousel}
        tabIndex={0}
        aria-label="Course carousel"
        className="no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto pb-4 lg:mt-12 lg:snap-none lg:pb-0"
      >
        <div
          ref={track}
          className="flex w-max gap-4 px-5 md:px-8 lg:gap-6 lg:px-[max(3rem,calc((100vw-1320px)/2+3rem))]"
        >
          {list.map((c) => (
            <CourseCard
              key={c.slug}
              course={c}
              className="w-[80vw] max-w-sm shrink-0 snap-center md:w-[42vw] lg:w-[380px] lg:max-w-none"
            />
          ))}
          <EndCard className="min-h-72 w-[80vw] max-w-sm shrink-0 snap-center md:w-[42vw] lg:w-[380px] lg:max-w-none" />
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2 lg:hidden" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-leaf-500' : 'w-2 bg-forest-800/20')}
          />
        ))}
      </div>

      <div className="container-x mt-10 hidden items-center gap-6 lg:flex">
        <span ref={counter} className="font-display text-lg font-bold text-forest-800 tabular-nums">
          01 / {String(total).padStart(2, '0')}
        </span>
        <div className="h-0.5 flex-1 overflow-hidden bg-forest-800/10">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-leaf-500" />
        </div>
      </div>
    </section>
  )
}
