'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Marquee } from '@/components/ui/marquee'
import { RollingButton } from '@/components/ui/rolling-button'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { automationProducts, projectChips } from '@/data/content'
import { useReducedMotion } from '@/hooks/use-media'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

const DURATION = 6000

export function Automation() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (paused || reduced) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % automationProducts.length), DURATION)
    return () => window.clearTimeout(id)
  }, [active, paused, reduced, tick])

  const p = automationProducts[active]

  return (
    <section
      id="automation"
      data-theme="dark"
      aria-labelledby="automation-heading"
      className="grain section-layer section-y overflow-hidden bg-forest-900"
    >
      <div className="container-x">
        <Eyebrow num="06">Automation &amp; products</Eyebrow>
        <SplitHeading
          id="automation-heading"
          className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-white"
        >
          Industrial automation products we <UnderlineWord>build and deploy</UnderlineWord>
        </SplitHeading>

        <div
          role="tablist"
          aria-label="Automation products"
          className="no-scrollbar mt-12 flex gap-1 overflow-x-auto border-b border-white/10"
        >
          {automationProducts.map((t, i) => (
            <button
              key={t.tab}
              id={`auto-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls="auto-panel"
              onClick={() => {
                setActive(i)
                setTick((n) => n + 1)
              }}
              className={cn(
                'relative min-h-11 shrink-0 px-4 py-3 text-sm font-semibold transition-colors md:px-5',
                active === i ? 'text-white' : 'text-white/65 hover:text-white',
              )}
            >
              {t.tab}
              {active === i && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden bg-white/10">
                  <span
                    key={`${active}-${tick}`}
                    className="block h-full origin-left bg-leaf-500"
                    style={{
                      animation: reduced ? 'none' : `autoProgress ${DURATION}ms linear forwards`,
                      animationPlayState: paused ? 'paused' : 'running',
                      transform: reduced ? 'none' : undefined,
                    }}
                  />
                </span>
              )}
            </button>
          ))}
        </div>

        <div
          id="auto-panel"
          role="tabpanel"
          aria-labelledby={`auto-tab-${active}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-display text-3xl font-extrabold leading-tight text-white md:text-5xl">{p.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.pills.map((pill) => (
                  <li key={pill} className="rounded-full border border-leaf-500/40 bg-leaf-500/10 px-3.5 py-1.5 text-sm font-medium text-leaf-300">
                    {pill}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">{p.text}</p>
              <RollingButton href={site.automationPhoneHref} icon="phone" className="mt-8 px-7 py-4">
                Talk to our automation team
              </RollingButton>
            </motion.div>
          </AnimatePresence>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-forest-800">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={p.image || '/placeholder.svg'} alt={`${p.title} interface`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <motion.div
              key={`status-${active}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-forest-900/90 px-4 py-3 backdrop-blur"
            >
              <span className="relative flex size-3">
                <span className={cn('absolute inline-flex size-full animate-ping rounded-full opacity-60', p.status.tone === 'warn' ? 'bg-ember-500' : 'bg-leaf-500')} />
                <span className={cn('relative inline-flex size-3 rounded-full', p.status.tone === 'warn' ? 'bg-ember-500' : 'bg-leaf-500')} />
              </span>
              <span>
                <span className="block text-sm font-bold text-white">{p.status.label}</span>
                <span className="block text-xs text-white/70">{p.status.detail}</span>
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <Marquee duration={50} groupClassName="list-none">
          {projectChips.map((c) => (
            <span key={c} className="whitespace-nowrap rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80">
              {c}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
