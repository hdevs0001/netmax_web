'use client'

import { courseIcons } from '@/components/course/icon-map'
import { Batch, Heading, lightCard, Section } from '@/components/course/shared'
import { RollingButton } from '@/components/ui/rolling-button'
import { openEnroll } from '@/lib/course-events'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

const tilts = ['lg:hover:-rotate-2', 'lg:hover:rotate-1', 'lg:hover:-rotate-1', 'lg:hover:rotate-2']

export function Audience({ who, phone }: { who: Course['whoIsFor']; phone: string }) {
  if (!who.items.length) return null
  return (
    <Section id="audience" theme="mist">
      <Heading id="audience" eyebrow="Is it for you" title={who.heading} accent="program" />
      {who.subheading && <p className="-mt-4 mb-10 max-w-3xl leading-relaxed text-ink/75">{who.subheading}</p>}
      <Batch>
        <ul className={cn('grid gap-4 md:grid-cols-2', who.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
          {who.items.map((item, i) => {
            const Icon = courseIcons[item.icon]
            return (
              <li key={item.label} data-batch="">
                <div className={cn(lightCard, 'h-full p-7 transition-[rotate] duration-300 motion-reduce:!rotate-0', tilts[i % tilts.length])}>
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-leaf-500/20 text-forest-800">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-forest-800">{item.label}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
        {who.trial.heading && (
          <div data-batch="" className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl bg-forest-800 p-7 text-white md:flex-row md:items-center md:p-10">
            <div>
              <h3 className="font-display text-2xl font-extrabold">{who.trial.heading}</h3>
              <p className="mt-2 text-white/80">
                {who.trial.text}{' '}
                <a href={`tel:${phone}`} className="inline-flex min-h-11 items-center font-bold text-leaf-300 underline underline-offset-4">Call now</a>
              </p>
            </div>
            <RollingButton variant="secondary-dark" onClick={openEnroll} className="max-sm:whitespace-normal">Book 2 free demo classes</RollingButton>
          </div>
        )}
      </Batch>
    </Section>
  )
}
