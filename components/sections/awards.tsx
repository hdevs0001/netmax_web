import { Trophy } from 'lucide-react'
import { Eyebrow } from '@/components/ui/eyebrow'
import { ClipImage } from '@/components/ui/clip-image'
import { Marquee } from '@/components/ui/marquee'
import { RevealGroup } from '@/components/ui/reveal'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { awards, badges } from '@/data/content'

export function Awards() {
  return (
    <section
      id="awards"
      data-theme="light"
      aria-labelledby="awards-heading"
      className="section-layer section-y overflow-hidden bg-paper"
    >
      <div className="container-x">
        <Eyebrow num="05">Recognition</Eyebrow>
        <SplitHeading
          id="awards-heading"
          className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest-800"
        >
          Award-winning <UnderlineWord>innovation</UnderlineWord>
        </SplitHeading>

        <div className="mt-16 flex flex-col gap-16 lg:gap-24">
          {awards.map((a, i) => (
            <article key={a.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <ClipImage
                src={a.image}
                alt={a.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                parallax
                className={`aspect-[4/3] rounded-3xl md:aspect-[16/10] ${i % 2 ? 'lg:order-2' : ''}`}
              />
              <div>
                <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-ember-500 text-forest-900">
                  <Trophy aria-hidden="true" className="size-6" />
                </span>
                <h3 className="font-display text-3xl font-extrabold leading-tight text-forest-800 md:text-4xl">{a.title}</h3>
                <RevealGroup as="ul" className="mt-6 flex flex-col gap-3" stagger={0.1}>
                  {a.points.map((p) => (
                    <li key={p} data-reveal className="flex gap-3 leading-relaxed text-ink/80">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-leaf-500" />
                      {p}
                    </li>
                  ))}
                </RevealGroup>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <Marquee duration={30} groupClassName="list-none">
          {badges.map((b) => (
            <span key={b} className="flex items-center gap-4 whitespace-nowrap font-display text-3xl font-extrabold text-forest-800/80 md:text-4xl">
              {b}
              <span aria-hidden="true" className="text-leaf-500">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
