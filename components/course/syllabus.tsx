'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { Heading, lightCard, Section } from '@/components/course/shared'
import { RollingButton } from '@/components/ui/rolling-button'
import { useReducedMotion } from '@/hooks/use-media'
import { openLead } from '@/lib/course-events'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { scheduleRefresh } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

type Groups = NonNullable<Course['syllabus']>['groups']

export function Syllabus({ groups, heading = 'Course syllabus' }: { groups: Groups; heading?: string }) {
  const reduced = useReducedMotion()
  const [group, setGroup] = useState(0)
  const [open, setOpen] = useState<Set<string>>(() => new Set([`0-0`]))
  const list = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const st = useRef<ScrollTrigger | null>(null)

  // One trigger for the life of the section: the rail draws with scroll and fills the badges it passes.
  const paint = (progress: number) => {
    const el = list.current
    if (!el || !rail.current) return
    gsap.set(rail.current, { scaleY: progress })
    const box = el.getBoundingClientRect()
    el.querySelectorAll<HTMLElement>('[data-badge]').forEach((badge) => {
      const reached = badge.getBoundingClientRect().top - box.top <= box.height * progress + 1
      badge.dataset.on = String(reached && progress > 0)
    })
  }

  useGSAP(
    () => {
      if (!list.current || prefersReducedMotion()) return
      st.current = ScrollTrigger.create({
        trigger: list.current,
        start: 'top 70%',
        end: 'bottom 70%',
        invalidateOnRefresh: true,
        onUpdate: (self) => paint(self.progress),
        onRefresh: (self) => paint(self.progress),
      })
    },
    { scope: list },
  )

  if (!groups.length) return null

  const settle = () => scheduleRefresh(() => ScrollTrigger.refresh())
  const ids = groups[group].modules.map((_, i) => `${group}-${i}`)
  const allOpen = ids.every((id) => open.has(id))
  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
  const toggleAll = () =>
    setOpen((current) => {
      const next = new Set(current)
      ids.forEach((id) => (allOpen ? next.delete(id) : next.add(id)))
      return next
    })
  const offset = (g: number) => groups.slice(0, g).reduce((n, x) => n + x.modules.length, 0)

  return (
    <Section id="syllabus" theme="mist">
      <Heading id="syllabus" eyebrow="Curriculum" title={heading} accent="syllabus" />

      {groups.length > 1 && (
        <div role="group" aria-label="Syllabus sections" className="mb-6 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {groups.map((g, i) => (
            <button
              key={g.title}
              type="button"
              aria-pressed={group === i}
              onClick={() => {
                setGroup(i)
                settle()
              }}
              className="relative min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold text-forest-800 focus-visible:outline-offset-[-2px]"
            >
              {group === i && <motion.span layoutId="syllabus-tab" className="absolute inset-0 rounded-full bg-leaf-500" transition={{ duration: reduced ? 0 : 0.35 }} />}
              <span className="relative">{g.title}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="font-medium text-ink/70">Showing {ids.length} modules</p>
        <button type="button" onClick={toggleAll} className="min-h-11 font-semibold text-forest-800 underline underline-offset-4">
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div ref={list} className="relative pl-6 md:pl-8">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-forest-800/10">
          <div ref={rail} className="size-full origin-top scale-y-0 bg-leaf-500 motion-reduce:scale-y-100" />
        </div>
        {/* Every group stays in the DOM so all topics are crawlable. */}
        {groups.map((g, gi) => (
          <ol key={g.title} hidden={gi !== group} className="flex flex-col gap-4">
            {g.modules.map((module, mi) => {
              const id = `${gi}-${mi}`
              const isOpen = open.has(id)
              const number = offset(gi) + mi + 1
              return (
                <li key={module.title} className={lightCard}>
                  <h3>
                    <button
                      type="button"
                      data-cursor="Open"
                      aria-expanded={isOpen}
                      aria-controls={`module-${id}`}
                      onClick={() => toggle(id)}
                      className="flex w-full items-center gap-4 rounded-3xl p-4 text-left md:p-6"
                    >
                      <span
                        data-badge=""
                        className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-mist-100 font-display text-sm font-extrabold text-forest-800 transition-colors data-[on=true]:bg-leaf-500 motion-reduce:bg-leaf-500 md:size-14 md:text-lg"
                      >
                        {String(number).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-base font-bold leading-snug text-forest-800 md:text-xl">{module.title}</span>
                        <span className="mt-1 inline-block rounded-full bg-mist-100 px-2.5 py-0.5 text-xs font-medium text-forest-800">
                          {module.topics.length} topics
                        </span>
                      </span>
                      <ChevronDown aria-hidden="true" className={cn('size-5 shrink-0 text-forest-800 transition-transform duration-300', isOpen && 'rotate-180')} />
                    </button>
                  </h3>
                  <motion.div
                    id={`module-${id}`}
                    inert={!isOpen}
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0 }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    onAnimationComplete={settle}
                    className="overflow-hidden"
                  >
                    <motion.ul
                      initial={false}
                      animate={isOpen ? 'open' : 'closed'}
                      variants={{ open: { transition: { staggerChildren: reduced ? 0 : 0.03 } }, closed: {} }}
                      className="grid gap-2 px-4 pb-5 md:grid-cols-2 md:px-6 md:pb-6"
                    >
                      {module.topics.map((topic) => (
                        <motion.li
                          key={topic}
                          variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: 0, y: reduced ? 0 : 10 } }}
                          className="rounded-2xl bg-mist-100 px-4 py-2.5 text-sm leading-snug text-forest-800"
                        >
                          {topic}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>
                </li>
              )
            })}
          </ol>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-forest-800/25 p-6">
        <p className="font-display text-lg font-bold text-forest-800">Want the full syllabus as a PDF?</p>
        <RollingButton variant="secondary-light" icon="download" onClick={openLead}>Get the PDF</RollingButton>
      </div>
    </Section>
  )
}
