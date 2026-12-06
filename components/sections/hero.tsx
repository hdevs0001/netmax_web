import { Star } from 'lucide-react'
import { HeroMockup } from '@/components/sections/hero-mockup'
import { ScrollBadge } from '@/components/sections/scroll-badge'
import { Eyebrow } from '@/components/ui/eyebrow'
import { RollingButton } from '@/components/ui/rolling-button'
import { SplitHeading } from '@/components/ui/split-heading'
import { site } from '@/data/site'

export function Hero() {
  return (
    <section
      id="home"
      data-theme="dark"
      aria-labelledby="hero-heading"
      className="grain relative flex min-h-svh items-center overflow-hidden bg-forest-900 pb-28 pt-28 md:pb-32 md:pt-32"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="relative z-10">
          <Eyebrow>ISO-certified · Since 2001 · Sector 34A, Chandigarh</Eyebrow>
          <SplitHeading
            as="h1"
            id="hero-heading"
            trigger="intro"
            byWord
            className="font-display text-[length:var(--text-h1)] font-extrabold leading-[0.98] tracking-[-0.03em] text-balance text-white"
          >
            <span className="text-leaf-500">Future-ready</span> industrial training &amp; AI automation.
          </SplitHeading>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Job-ready skills in AI, Data Analytics and Cloud/DevOps — taught by the team that also designs and
            deploys real industrial automation, from motor monitoring to smart manufacturing.
          </p>

          <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <RollingButton href="#contact" magnetic className="justify-center px-7 py-4">
              Book a Free Demo Class
            </RollingButton>
            <RollingButton href={site.phoneHref} variant="secondary-dark" icon="phone" className="justify-center px-7 py-4">
              Call an Expert
            </RollingButton>
            <a
              href={site.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center px-2 text-sm font-semibold text-leaf-300 underline-offset-4 hover:underline"
            >
              Get Directions →
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/75">
            <span>100% Placement Support</span>
            <span aria-hidden="true" className="hidden size-1 rounded-full bg-leaf-500 sm:block" />
            <span>6 Weeks &amp; 6 Months Programs</span>
            <span aria-hidden="true" className="hidden size-1 rounded-full bg-leaf-500 sm:block" />
            <span>Offline + Online</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-white">
              <Star aria-hidden="true" className="size-4 fill-leaf-500 text-leaf-500" />
              {site.rating} on Google
            </span>
          </div>
        </div>

        <HeroMockup />
      </div>

      <ScrollBadge />
    </section>
  )
}
