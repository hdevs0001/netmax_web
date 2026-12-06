'use client'

import { BadgeCheck, Building2, Layers, Lightbulb, Rocket, UserCheck, type LucideIcon } from 'lucide-react'
import Image from 'next/image'
import type { MouseEvent } from 'react'
import { Eyebrow } from '@/components/ui/eyebrow'
import { RevealGroup } from '@/components/ui/reveal'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { bentoTiles } from '@/data/content'
import { cn } from '@/lib/utils'

const icons: Record<string, LucideIcon> = { Layers, UserCheck, Lightbulb, BadgeCheck, Rocket, Building2 }

function track(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Bento() {
  return (
    <section
      id="learning"
      data-theme="light"
      aria-labelledby="bento-heading"
      className="section-layer section-y bg-mist-100"
    >
      <div className="container-x">
        <Eyebrow num="03">Learning experience</Eyebrow>
        <SplitHeading
          id="bento-heading"
          className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest-800"
        >
          Everything you need to <UnderlineWord>grow</UnderlineWord>, in one place
        </SplitHeading>

        <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {bentoTiles.map((t, i) => {
            const Icon = icons[t.icon]
            const big = 'image' in t
            const isLive = i === 4
            return (
              <div
                key={t.title}
                data-reveal
                onMouseMove={track}
                className={cn(
                  'spotlight group overflow-hidden rounded-3xl border border-forest-800/10 bg-white p-7 transition-colors duration-500 hover:border-leaf-500',
                  big && 'flex min-h-80 flex-col justify-between bg-forest-800 text-white md:col-span-2',
                  isLive ? 'lg:col-start-3 lg:row-span-2 lg:row-start-1' : big && 'lg:col-span-4',
                )}
              >
                {big && (
                  <Image
                    src={t.image || '/placeholder.svg'}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover opacity-45 transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                {big && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/40 to-transparent" />}
                <span
                  className={cn(
                    'relative flex size-12 items-center justify-center rounded-2xl',
                    big ? 'bg-leaf-500 text-forest-900' : 'bg-leaf-500/15 text-forest-700',
                  )}
                >
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div className={cn('relative', !big && 'mt-16')}>
                  <h3 className={cn('font-display font-extrabold leading-tight', big ? 'text-3xl text-white' : 'text-xl text-forest-800')}>
                    {t.title}
                  </h3>
                  <p className={cn('mt-2 max-w-sm text-sm leading-relaxed', big ? 'text-white/80' : 'text-ink/70')}>{t.text}</p>
                </div>
              </div>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
