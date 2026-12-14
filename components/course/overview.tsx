'use client'

import { TrendingUp } from 'lucide-react'
import { useRef } from 'react'
import { Batch, Heading, Section } from '@/components/course/shared'
import { gsap, useGSAP } from '@/lib/gsap'
import type { Course } from '@/types/course'

/** First paragraph brightens word by word on desktop; everywhere else it is plain readable text. */
function ScrubParagraph({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ref.current!.querySelectorAll('span'),
          { opacity: 0.2 },
          { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 55%', scrub: true, invalidateOnRefresh: true } },
        )
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <p ref={ref} data-batch="" className="text-xl leading-relaxed text-forest-800 md:text-2xl">
      {text.split(' ').map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  )
}

export function Overview({ overview }: { overview: Course['overview'] }) {
  if (!overview.paragraphs.length) return null
  const [first, ...rest] = overview.paragraphs

  return (
    <Section id="overview" theme="light">
      <Heading id="overview" eyebrow="Overview" title={overview.heading} accent="web development" />
      <Batch className="flex max-w-3xl flex-col gap-6">
        <ScrubParagraph text={first} />
        {rest.map((p) => (
          <p key={p} data-batch="" className="text-base leading-relaxed text-ink/75 md:text-lg">{p}</p>
        ))}
        {overview.demand && (
          <div data-batch="" className="mt-4 rounded-3xl border-l-4 border-leaf-500 bg-leaf-500/10 p-6 md:p-8">
            <TrendingUp aria-hidden="true" className="size-6 text-forest-700" />
            <h3 className="mt-4 font-display text-[length:clamp(1.25rem,2vw,1.75rem)] font-bold text-forest-800">{overview.demand.heading}</h3>
            {overview.demand.paragraphs.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-ink/75">{p}</p>
            ))}
            {overview.demand.sourceUrl && (
              <p className="mt-3 text-sm text-ink/65">
                Source:{' '}
                <a href={overview.demand.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-800 underline underline-offset-4">
                  Glassdoor
                </a>
              </p>
            )}
          </div>
        )}
      </Batch>
    </Section>
  )
}
