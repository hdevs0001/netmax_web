'use client'

import { Activity, Check, Gauge, Radio } from 'lucide-react'
import { useRef } from 'react'
import { RollingButton } from '@/components/ui/rolling-button'
import { SplitHeading } from '@/components/ui/split-heading'
import { productsPage } from '@/data/products'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

export function ProductsHero() {
  const section = useRef<HTMLElement>(null)
  const dashboard = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    if (prefersReducedMotion() || !section.current || !dashboard.current || !window.matchMedia('(min-width: 1024px)').matches) return
    const move = (e: MouseEvent) => {
      gsap.to(dashboard.current, { x: (e.clientX / window.innerWidth - .5) * 12, y: (e.clientY / window.innerHeight - .5) * 12, duration: 1, ease: 'power2.out' })
    }
    const el = section.current
    el.addEventListener('mousemove', move)
    return () => el.removeEventListener('mousemove', move)
  }, { scope: section })
  const { hero } = productsPage
  return <section ref={section} data-theme="dark" className="section-layer relative overflow-hidden bg-forest-900 pb-24 pt-36 text-white md:pb-32 md:pt-48">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,var(--color-leaf-500)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-leaf-500)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:linear-gradient(to_left,black,transparent_65%)]" />
    <div className="container-x relative"><div className="grid items-center gap-16 lg:grid-cols-[1fr_.85fr] lg:gap-20"><div><p className="mb-7 text-xs font-semibold uppercase tracking-[.18em] text-leaf-300">{hero.eyebrow}</p><SplitHeading as="h1" className="max-w-4xl font-display text-[clamp(2.75rem,6vw,6.5rem)] font-extrabold leading-[.98] tracking-[-.03em] text-white">{hero.title}</SplitHeading><p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/85">{hero.intro}</p><p className="mt-4 max-w-2xl leading-relaxed text-white/65">{hero.supporting}</p><div className="mt-9 flex flex-wrap items-center gap-4"><RollingButton href="tel:+918699644644" icon="phone" magnetic>Call an Expert</RollingButton><RollingButton href="https://goo.gl/maps/qYbCJLCtW9Kaizbp8" variant="secondary-dark">Get Directions</RollingButton></div></div>
    <div ref={dashboard} className="relative rounded-[2rem] border border-leaf-500/20 bg-forest-800 p-5 shadow-card md:p-8"><div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-leaf-300">Factory overview</p><p className="mt-2 font-display text-xl font-bold">Line 3 · Example</p></div><span className="flex items-center gap-2 text-sm text-leaf-300"><span className="size-2 rounded-full bg-leaf-500 motion-safe:animate-pulse" /> Connected</span></div><div className="flex flex-col items-center gap-7 py-9 sm:flex-row"><div className="flex size-40 shrink-0 items-center justify-center rounded-full border-[12px] border-leaf-500 text-center shadow-[0_0_45px_-15px_var(--color-leaf-500)]"><div><span className="font-display text-4xl font-extrabold">87%</span><span className="block text-xs uppercase tracking-widest text-leaf-300">OEE</span></div></div><div className="flex w-full flex-col gap-4"><p className="flex items-center gap-2 text-sm text-white/70"><Activity className="size-4 text-leaf-300" /> Production trend</p><div className="flex h-20 items-end gap-2" aria-hidden="true">{[35,55,44,72,61,84,70,92,78,100,86,96].map((height,i)=><span key={i} style={{height:`${height}%`}} className="flex-1 rounded-t bg-leaf-500/70 motion-safe:animate-pulse" />)}</div></div></div><div className="grid gap-2 sm:grid-cols-2"><span className="flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-3 text-sm"><Radio className="size-4 text-leaf-300" /> Pick-to-Light · Bin A12 <Check className="size-4 text-leaf-300" /></span><span className="flex items-center gap-2 rounded-xl bg-forest-900 px-4 py-3 text-sm"><Check className="size-4 text-leaf-300" /> Quality Gate · PASS</span><span className="hidden items-center gap-2 rounded-xl bg-forest-900 px-4 py-3 text-sm sm:flex"><Gauge className="size-4 text-leaf-300" /> Air leak test · 0.02 bar</span></div></div></div><div className="mt-16 flex flex-wrap gap-3">{hero.pills.map(pill=><span key={pill} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75">{pill}</span>)}</div></div>
  </section>
}
