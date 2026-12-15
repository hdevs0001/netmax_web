'use client'

import { BadgeCheck } from 'lucide-react'
import { courseIcons } from '@/components/course/icon-map'
import { Batch, darkCard, Heading, Section } from '@/components/course/shared'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

export function Outcomes({ outcomes, career }: { outcomes?: Course['outcomes']; career?: Course['careerAssistance'] }) {
  const abilities = outcomes?.abilities ?? []
  const roles = outcomes?.roles ?? []
  const items = career?.items ?? []
  if (!abilities.length && !roles.length && !items.length && !career?.text) return null

  return (
    <Section id="career" theme="dark">
      <Heading id="career" dark eyebrow="Career" title={outcomes?.heading ?? career!.heading} accent={outcomes ? 'able to do' : 'our mission'} />
      <Batch>
        {outcomes && (abilities.length > 0 || roles.length > 0) && (
          <div className={cn(abilities.length > 0 && 'grid gap-12 lg:grid-cols-[1.3fr_1fr]')}>
            {abilities.length > 0 && (
              <ol className="flex flex-col divide-y divide-white/10">
                {abilities.map((a, i) => (
                  <li key={a.title} data-batch="" className="flex gap-5 py-5 first:pt-0">
                    <span className="font-display text-2xl font-extrabold text-leaf-500">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-xl font-bold">{a.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-white/70">{a.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf-300">Roles you can apply for</h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {outcomes.roles.map((role) => {
                  const title = typeof role === 'string' ? role : role.title
                  const salary = typeof role === 'string' ? undefined : role.salary
                  const description = typeof role === 'string' ? undefined : role.text
                  const Icon = typeof role === 'string' || !role.icon ? null : courseIcons[role.icon]
                  return (
                    <li key={title} data-batch="" className={cn('rounded-2xl border border-leaf-500/40 bg-forest-800 px-5 py-3 text-sm', (Icon || description) && 'flex items-start gap-3')}>
                      {Icon && <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-leaf-500" />}
                      <span className="block min-w-0">
                        <span className="block font-semibold">{title}</span>
                        {description && <span className="mt-1 block text-xs leading-relaxed text-white/70">{description}</span>}
                        {salary && <span className="mt-1 block text-xs font-medium text-leaf-300">{salary}</span>}
                      </span>
                    </li>
                  )
                })}
              </ul>
              {outcomes.rolesNote && <p data-batch="" className="mt-8 leading-relaxed text-white/70">{outcomes.rolesNote}</p>}
            </div>
          </div>
        )}
        {career && (items.length > 0 || career.text) && (
          <div className={cn((abilities.length > 0 || roles.length > 0) && 'mt-16')}>
            {outcomes && <h3 className="mb-6 font-display text-[length:clamp(1.25rem,2vw,1.75rem)] font-bold">{career.heading}</h3>}
            {career.text && <p data-batch="" className="max-w-3xl leading-relaxed text-white/75">{career.text}</p>}
            {items.length > 0 && (
              <ul className={cn('grid gap-3 sm:grid-cols-2 lg:grid-cols-4', career.text && 'mt-6')}>
                {items.map((item) => (
                  <li key={item} data-batch="" className={cn(darkCard, 'flex items-center gap-3 p-5 text-sm font-semibold')}>
                    <BadgeCheck aria-hidden="true" className="size-6 shrink-0 text-leaf-500" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Batch>
    </Section>
  )
}
