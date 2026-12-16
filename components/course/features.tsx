'use client'

import { Check } from 'lucide-react'
import { Batch, Heading, lightCard, Section } from '@/components/course/shared'
import { cn } from '@/lib/utils'

export function Features({ items, heading = 'Course features' }: { items: string[]; heading?: string }) {
  if (!items.length) return null
  return (
    <Section id="features" theme="light">
      <Heading id="features" eyebrow="Included" title={heading} accent="features" />
      <Batch>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item} data-batch="" className={cn(lightCard, 'flex items-center gap-4 p-5')}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-leaf-500/20 text-forest-800">
                <Check aria-hidden="true" className="size-5" />
              </span>
              <span className="font-semibold leading-snug text-forest-800">{item}</span>
            </li>
          ))}
        </ul>
      </Batch>
    </Section>
  )
}
