'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Reveal } from '@/components/ui/reveal'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { whySteps } from '@/data/content'
import { useIsDesktop } from '@/hooks/use-media'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export function Why() {
  const [active, setActive] = useState(0)
  const isDesktop = useIsDesktop()
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!isDesktop) return
      const steps = root.current?.querySelectorAll<HTMLElement>('[data-step]')
      steps?.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    },
    { scope: root, dependencies: [isDesktop], revertOnUpdate: true },
  )

  return (
    <section
      id="why"
      data-theme="light"
      aria-labelledby="why-heading"
      className="section-layer section-y bg-paper"
    >
      <div ref={root} className="container-x">
        <div className="max-w-3xl">
          <Eyebrow num="02">Why Netmax</Eyebrow>
          <SplitHeading
            id="why-heading"
            className="font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest-800"
          >
            Why choose Netmax for <UnderlineWord>industrial training</UnderlineWord>?
          </SplitHeading>
        </div>

        {isDesktop ? (
          <div className="mt-16 grid grid-cols-2 gap-16">
            <div className="relative">
              <div className="sticky top-28 h-[min(34rem,calc(100svh-9rem))] overflow-hidden rounded-3xl bg-forest-800">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={whySteps[active].image || '/placeholder.svg'}
                      alt={whySteps[active].alt}
                      fill
                      sizes="45vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute bottom-6 left-6 rounded-full bg-forest-900/85 px-4 py-2 font-display text-sm font-bold text-leaf-300 backdrop-blur">
                  {String(active + 1).padStart(2, '0')} / {String(whySteps.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <ol>
              {whySteps.map((s, i) => (
                <li key={s.title} data-step className="flex min-h-[70vh] flex-col justify-center">
                  <span
                    className={cn(
                      'font-display text-sm font-bold transition-colors duration-500',
                      active === i ? 'text-leaf-500' : 'text-forest-800/40',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3
                    className={cn(
                      'mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight transition-opacity duration-500 xl:text-5xl',
                      active === i ? 'text-forest-800 opacity-100' : 'text-forest-800 opacity-35',
                    )}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-5 max-w-md text-lg leading-relaxed text-ink/75 transition-opacity duration-500',
                      active === i ? 'opacity-100' : 'opacity-35',
                    )}
                  >
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <ol className="mt-12 flex flex-col gap-6">
            {whySteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="overflow-hidden rounded-3xl bg-white shadow-card">
                <div className="relative aspect-[16/10]">
                  <Image src={s.image || '/placeholder.svg'} alt={s.alt} fill sizes="(min-width: 768px) 90vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="font-display text-sm font-bold text-leaf-500">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-forest-800">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/75">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
