'use client'

import Image from 'next/image'
import { Batch, Heading, lightCard, Section } from '@/components/course/shared'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

/** Optional sections: each renders nothing until a course provides the data. */
export function Projects({ projects }: { projects?: Course['projects'] }) {
  if (!projects?.length) return null
  return (
    <Section id="projects" theme="light">
      <Heading id="projects" eyebrow="Build" title="Projects you will work on" accent="Projects" />
      <Batch className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} data-batch="" className={cn(lightCard, 'p-6')}>
            <h3 className="font-display text-xl font-bold text-forest-800">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-mist-100 px-3 py-1 text-xs font-medium text-forest-800">{s}</li>
              ))}
            </ul>
          </article>
        ))}
      </Batch>
    </Section>
  )
}

export function Mentors({ mentors }: { mentors?: Course['mentors'] }) {
  if (!mentors?.length) return null
  return (
    <Section id="mentors" theme="mist">
      <Heading id="mentors" eyebrow="Faculty" title="Meet your mentors" accent="mentors" />
      <Batch className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {mentors.map((m) => (
          <article key={m.name} data-batch="" className={cn(lightCard, 'overflow-hidden')}>
            <div className="relative aspect-square bg-forest-700">
              <Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold text-forest-800">{m.name}</h3>
              <p className="text-sm font-semibold text-forest-700">{m.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{m.bio}</p>
            </div>
          </article>
        ))}
      </Batch>
    </Section>
  )
}

export function Fees({ fees }: { fees?: Course['fees'] }) {
  if (!fees?.length) return null
  return (
    <Section id="fees" theme="light">
      <Heading id="fees" eyebrow="Pricing" title="Course fees" accent="fees" />
      <Batch className="grid gap-4 md:grid-cols-3">
        {fees.map((f) => (
          <div key={f.label} data-batch="" className={cn(lightCard, 'p-7')}>
            <h3 className="font-semibold text-forest-800">{f.label}</h3>
            <p className="mt-3 font-display text-4xl font-extrabold text-forest-800">{f.price}</p>
            {f.note && <p className="mt-2 text-sm text-ink/70">{f.note}</p>}
          </div>
        ))}
      </Batch>
    </Section>
  )
}
