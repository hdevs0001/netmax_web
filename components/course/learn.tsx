'use client'

import { motion } from 'framer-motion'
import { Award, Check, Code2, FileText, Video } from 'lucide-react'
import { Batch, darkCard, Heading, Section } from '@/components/course/shared'
import { useReducedMotion } from '@/hooks/use-media'
import { cn } from '@/lib/utils'

const icons = [Award, FileText, Video, Code2]

export function Learn({ items, includes, heading = "What you'll learn", includesHeading = 'This course includes', includesIntro }: { items: string[]; includes?: string[]; heading?: string; includesHeading?: string; includesIntro?: string }) {
  const reduced = useReducedMotion()
  if (!items.length && !includes?.length) return null

  return (
    <Section id="learn" theme="dark">
      <Heading id="learn" dark eyebrow="Outcomes" title={heading} accent="learn" />
      <Batch className="grid gap-10 xl:grid-cols-[1.4fr_1fr]">
        <ul className="flex flex-col gap-4">
          {items.map((item, i) => (
            <li key={item} data-batch="" className="flex gap-3.5">
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf-500/15 text-leaf-500">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path
                    d="M5 13l4 4L19 7"
                    initial={false}
                    whileInView={reduced ? undefined : { pathLength: [0, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + (i % 6) * 0.08 }}
                  />
                </svg>
              </span>
              <span className="leading-relaxed text-white/85">{item}</span>
            </li>
          ))}
        </ul>
        {includes?.length ? (
          <div data-batch="" className={cn(darkCard, 'h-fit p-7')}>
            <h3 className="font-display text-xl font-bold">{includesHeading}</h3>
            {includesIntro && <p className="mt-2 text-sm leading-relaxed text-white/70">{includesIntro}</p>}
            <ul className="mt-5 flex flex-col divide-y divide-white/10">
              {includes.map((item, i) => {
                const Icon = icons[i] ?? Check
                return (
                  <li key={item} className="flex items-center gap-4 py-4 text-sm text-white/85">
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-leaf-500" />
                    {item}
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
      </Batch>
    </Section>
  )
}
