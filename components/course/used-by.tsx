'use client'

import { Heading, Section } from '@/components/course/shared'
import { Marquee } from '@/components/ui/marquee'
import type { Course } from '@/types/course'

/** Plain wordmark chips, no third-party logos. TODO real logos. */
export function UsedBy({ usedBy }: { usedBy?: Course['usedBy'] }) {
  if (!usedBy?.names.length) return null
  // The marquee loops two copies of its children, so each copy repeats the names to be wider than the screen.
  const chips = Array.from({ length: 3 }, () => usedBy.names).flat()

  return (
    <Section id="used-by" theme="mist" className="!py-16 md:!py-20 lg:!py-24">
      <Heading id="used-by" eyebrow="In the real world" title={usedBy.heading} accent="Python" className="max-w-4xl" />
      <ul className="sr-only">
        {usedBy.names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <div aria-hidden="true">
        <Marquee duration={30} groupClassName="list-none">
          {chips.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex h-14 items-center whitespace-nowrap rounded-full border border-forest-800/15 bg-white px-8 font-display text-lg font-bold tracking-tight text-forest-800/70 md:text-xl"
            >
              {name}
            </div>
          ))}
        </Marquee>
      </div>
    </Section>
  )
}
