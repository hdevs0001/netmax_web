'use client'

import { toolIcons } from '@/components/course/icon-map'
import { Batch, darkCard, Heading, Section } from '@/components/course/shared'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

export function Tools({ tools }: { tools?: Course['tools'] }) {
  if (!tools?.groups.length) return null

  return (
    <Section id="tools" theme="dark">
      <Heading id="tools" dark eyebrow="Stack" title={tools.heading ?? 'Tools & technologies'} accent="technologies" />
      {tools.intro && <p className="-mt-4 mb-10 max-w-2xl leading-relaxed text-white/75">{tools.intro}</p>}
      <Batch className="flex flex-col gap-10">
        {tools.groups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-300">{group.label}</h3>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
              {group.items.map((tool) => {
                const Icon = toolIcons[tool.icon]
                return (
                  <li key={tool.name} data-batch="">
                    <div className={cn(darkCard, 'group flex h-full flex-col items-center gap-3 p-5 transition-[translate,box-shadow,border-color] duration-300 lg:hover:-translate-y-1 lg:hover:border-leaf-500/60 lg:hover:shadow-[0_10px_40px_-12px_rgba(101,177,118,0.45)]')}>
                      <Icon aria-hidden="true" className="size-9 text-white/55 transition-colors group-hover:text-leaf-500" />
                      <span className="text-sm font-semibold">{tool.name}</span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        {tools.highlights?.length ? (
          <ul className="grid gap-3 xl:grid-cols-3">
            {tools.highlights.map((h) => (
              <li key={h.title} data-batch="" className={cn(darkCard, 'p-6')}>
                <h3 className="font-display text-lg font-bold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{h.text}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </Batch>
    </Section>
  )
}
