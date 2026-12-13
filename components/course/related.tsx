'use client'

import { Heading, Section } from '@/components/course/shared'
import { CourseCard } from '@/components/sections/course-card'
import type { CourseSummary } from '@/types/course'

export function Related({ items }: { items: CourseSummary[] }) {
  if (!items.length) return null
  return (
    <Section id="related" theme="mist" className="[contain-intrinsic-size:auto_800px] [content-visibility:auto]">
      <Heading id="related" eyebrow="Keep exploring" title="Related courses" accent="courses" />
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((c) => (
          <CourseCard key={c.slug} course={c} className="w-[80vw] max-w-sm shrink-0 snap-center md:w-[380px]" />
        ))}
      </div>
    </Section>
  )
}
