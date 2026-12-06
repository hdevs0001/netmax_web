import { Star } from 'lucide-react'
import { ReviewDeck } from '@/components/sections/review-deck'
import { CountUp } from '@/components/ui/count-up'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Reveal } from '@/components/ui/reveal'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'

export function Reviews() {
  return (
    <section
      id="reviews"
      data-theme="dark"
      aria-labelledby="reviews-heading"
      className="grain section-layer section-y overflow-hidden bg-forest-900"
    >
      <div className="container-x grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Reviews</Eyebrow>
          <SplitHeading
            id="reviews-heading"
            className="font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-white"
          >
            Our students&apos; <UnderlineWord>reviews</UnderlineWord>
          </SplitHeading>
          <Reveal className="mt-10 flex items-end gap-5">
            <p className="font-display text-7xl font-extrabold leading-none text-white md:text-8xl">
              <CountUp value={4.8} decimals={1} />
              <span className="text-3xl text-white/65">/5</span>
            </p>
            <div className="pb-2">
              <div className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-5 fill-ember-500 text-ember-500" />
                ))}
              </div>
              <p className="mt-1 text-sm text-white/75">on Google</p>
            </div>
          </Reveal>
          <Reveal as="div" className="mt-6">
            <a
              href="https://www.google.com/maps/search/Netmax+Technologies+Chandigarh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-leaf-300 underline underline-offset-4"
            >
              Read all reviews
            </a>
          </Reveal>
        </div>
        <ReviewDeck />
      </div>
    </section>
  )
}
