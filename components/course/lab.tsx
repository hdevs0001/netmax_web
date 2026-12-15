import Image from 'next/image'
import { Heading, Section } from '@/components/course/shared'
import type { Course } from '@/types/course'

export function Lab({ lab }: { lab?: Course['lab'] }) {
  if (!lab) return null

  return (
    <Section id="lab" theme="mist">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading id="lab" eyebrow="Practical learning" title={lab.heading} accent="Practical Training" />
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 md:text-lg">{lab.description}</p>
        </div>
        <div className="relative aspect-[5/3] overflow-hidden rounded-[2rem] bg-white shadow-card">
          <Image src={lab.image} alt={lab.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
      </div>
    </Section>
  )
}
