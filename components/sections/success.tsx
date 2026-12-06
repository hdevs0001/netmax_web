import Image from 'next/image'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Marquee } from '@/components/ui/marquee'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { students, type Student } from '@/data/content'

function StudentCard({ s }: { s: Student }) {
  return (
    <figure className="group relative h-72 w-56 shrink-0 overflow-hidden rounded-3xl bg-forest-800 md:h-80 md:w-64">
      <Image
        src={s.photo || '/placeholder.svg'}
        alt={`Portrait of ${s.name}`}
        fill
        sizes="256px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-900 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-display text-xl font-bold text-white">{s.name}</p>
        <p className="mt-1 inline-block rounded-full bg-leaf-500 px-3 py-1 text-xs font-bold text-forest-900">
          {s.company}
        </p>
      </figcaption>
    </figure>
  )
}

export function Success() {
  const half = Math.ceil(students.length / 2)
  return (
    <section
      id="success"
      data-theme="dark"
      aria-labelledby="success-heading"
      className="grain section-layer section-y overflow-hidden bg-forest-900"
    >
      <div className="container-x mb-14">
        <Eyebrow num="04">Success stories</Eyebrow>
        <SplitHeading
          id="success-heading"
          className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-white"
        >
          Placed at top companies after <UnderlineWord>training</UnderlineWord>
        </SplitHeading>
      </div>
      <div className="flex flex-col gap-4">
        <Marquee duration={55} groupClassName="list-none">
          {students.slice(0, half).map((s) => (
            <StudentCard key={s.name} s={s} />
          ))}
        </Marquee>
        <Marquee duration={65} reverse groupClassName="list-none">
          {students.slice(half).map((s) => (
            <StudentCard key={s.name} s={s} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
