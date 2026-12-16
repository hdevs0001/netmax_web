'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronRight, Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { courseIcons } from '@/components/course/icon-map'
import { CountUp } from '@/components/ui/count-up'
import { Eyebrow } from '@/components/ui/eyebrow'
import { RollingButton } from '@/components/ui/rolling-button'
import { SplitHeading } from '@/components/ui/split-heading'
import { useReducedMotion } from '@/hooks/use-media'
import { openEnroll, openLead } from '@/lib/course-events'
import { gsap, useGSAP } from '@/lib/gsap'
import type { Course } from '@/types/course'

function RotatingRoles({ roles, prefix = 'Become a' }: { roles: string[]; prefix?: string }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (reduced || paused || roles.length < 2) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2400)
    return () => window.clearInterval(timer)
  }, [reduced, paused, roles.length])
  return (
    <p onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} className="mt-6 font-display text-[length:clamp(1.25rem,2vw,1.75rem)] font-bold leading-[1.4] text-white">
      {prefix}{' '}
      <span className="relative inline-flex h-[1.4em] items-center overflow-hidden align-bottom text-leaf-500">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={reduced ? 0 : index} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="inline-block whitespace-nowrap">
            {roles[reduced ? 0 : index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

function FloatingChips({ chips, label = 'Technologies covered', constrained = false }: { chips: string[]; label?: string; constrained?: boolean }) {
  const ref = useRef<HTMLUListElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      ref.current?.querySelectorAll('li').forEach((chip, i) => {
        gsap.to(chip, { y: i % 2 ? 6 : -6, x: i % 3 ? 3 : -3, duration: 4 + (i % 3), ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <ul ref={ref} aria-label={label} className={constrained ? "mt-10 hidden max-w-[58%] flex-wrap gap-3 lg:flex" : "mt-10 hidden flex-wrap gap-3 lg:flex"}>
      {chips.slice(0, 6).map((chip) => <li key={chip} className="rounded-full border border-leaf-500/25 bg-forest-800 px-4 py-2 text-xs font-semibold text-leaf-300">{chip}</li>)}
    </ul>
  )
}

function FactValue({ value }: { value: string }) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return <>{value}</>
  return <CountUp value={Number(match[1])} decimals={match[1].split('.')[1]?.length ?? 0} suffix={match[2]} />
}

export function CourseHero({ title, hero, facts }: { title: string; hero: Course['hero']; facts: Course['facts'] }) {
  const at = hero.accent ? hero.h1.indexOf(hero.accent) : -1
  return (
    <section id="course-hero" data-theme="dark" aria-labelledby="course-title" className="relative overflow-hidden bg-forest-900 pb-16 pt-28 text-white md:pb-24 md:pt-36 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(168,217,179,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(168,217,179,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 size-[36rem] bg-[radial-gradient(circle,rgba(101,177,118,0.22),transparent_65%)]" />
      <div data-shell="" className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/65">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><a href="/" className="inline-flex min-h-11 items-center hover:text-white">Home</a></li>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <li><a href="/#courses" className="inline-flex min-h-11 items-center hover:text-white">Courses</a></li>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <li aria-current="page" className="text-white">{title}</li>
          </ol>
        </nav>
        {hero.image && <div className="pointer-events-none absolute right-0 top-24 hidden aspect-[4/3] w-[40%] overflow-hidden rounded-[2rem] border border-white/10 lg:block"><Image src={hero.image} alt={hero.imageAlt ?? 'Course training environment'} fill priority sizes="(min-width: 1024px) 40vw, 0px" className="object-cover" /><div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-forest-900/70 via-transparent to-transparent" /></div>}
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        {hero.tagline && <p className="mt-3 text-sm font-semibold text-leaf-300">{hero.tagline}</p>}
        <SplitHeading as="h1" id="course-title" className={hero.image ? "max-w-4xl lg:max-w-[58%] font-display text-[length:clamp(2.5rem,5.5vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] [&_.split-mask]:-mb-[0.12em] [&_.split-mask]:pb-[0.12em]" : "max-w-4xl font-display text-[length:clamp(2.5rem,5.5vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] [&_.split-mask]:-mb-[0.12em] [&_.split-mask]:pb-[0.12em]">
          {at < 0 || !hero.accent ? hero.h1 : <>{hero.h1.slice(0, at)}<span className="text-leaf-500">{hero.accent}</span>{hero.h1.slice(at + hero.accent.length)}</>}
        </SplitHeading>
        {hero.rating.score > 0 && (
          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span aria-hidden="true" className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-ember-500 text-ember-500" />)}</span>
            {hero.rating.score}
            {hero.rating.count > 0 && <span className="font-normal text-white/65">({hero.rating.count} {hero.rating.courseSpecific === false ? 'ratings shown on source; not verified as course-specific' : 'ratings'})</span>}
          </p>
        )}
        {(Array.isArray(hero.intro) ? hero.intro : [hero.intro]).map((paragraph, i) => (
          <p key={paragraph} className={`${i === 0 ? 'mt-5' : 'mt-4'} max-w-2xl text-base leading-relaxed text-white/75 md:text-lg ${hero.image ? 'lg:max-w-[58%]' : ''}`}>{paragraph}</p>
        ))}
        {hero.rotatingRoles?.length ? <RotatingRoles roles={hero.rotatingRoles} prefix={hero.rotatingRolesPrefix} /> : null}
        <div className="mt-8 flex flex-wrap gap-3">
          {hero.primaryCtaHref ? <RollingButton magnetic href={hero.primaryCtaHref}>{hero.primaryCtaLabel ?? 'Explore'}</RollingButton> : <RollingButton magnetic onClick={openEnroll}>{hero.primaryCtaLabel ?? 'Enroll Now'}</RollingButton>}
          {hero.secondaryCtaLabel ? <RollingButton variant="secondary-dark" onClick={hero.secondaryCtaAction === 'lead' ? openLead : openEnroll}>{hero.secondaryCtaLabel}</RollingButton> : <RollingButton variant="secondary-dark" icon="download" onClick={hero.syllabusRequest ? openEnroll : openLead}>{hero.syllabusRequest ? 'Request Syllabus' : 'Download Syllabus'}</RollingButton>}
          {hero.demoCta && <RollingButton variant="secondary-dark" onClick={openEnroll}>Book a Free Demo</RollingButton>}
        </div>
        {hero.image && <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-white/10 lg:hidden"><Image src={hero.image} alt={hero.imageAlt ?? 'Course training environment'} fill sizes="100vw" className="object-cover" /></div>}
        {facts.length > 0 && (
          <ul className={hero.image ? "mt-12 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-5 lg:max-w-[58%]" : "mt-12 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-5"}>
            {facts.map((fact) => {
              const Icon = courseIcons[fact.icon]
              return <li key={fact.label} className="border-l border-white/15 pl-4"><Icon aria-hidden="true" className="mb-3 size-5 text-leaf-500" /><p className="font-display text-lg font-bold leading-tight"><FactValue value={fact.value} /></p><p className="mt-1 text-xs leading-snug text-white/65">{fact.label}</p></li>
            })}
          </ul>
        )}
        {hero.floatingChips?.length ? <FloatingChips chips={hero.floatingChips} label={hero.floatingChipsLabel} constrained={!!hero.image} /> : null}
      </div>
    </section>
  )
}
