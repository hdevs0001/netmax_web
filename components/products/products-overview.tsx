'use client'

import { ArrowUpRight, Check, CircleGauge, ClipboardCheck, PackageCheck, Radio, ScanLine, Workflow } from 'lucide-react'
import { useRef, useState } from 'react'
import { SplitHeading } from '@/components/ui/split-heading'
import { productsPage } from '@/data/products'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'

const icons = [PackageCheck, ClipboardCheck, ScanLine, Workflow, Radio, CircleGauge]
function Visual({ index }: { index: number }) {
  const item = productsPage.offerings.items[index]
  const Icon = icons[index]
  return <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-[2rem] bg-forest-800 p-8 text-white lg:min-h-[32rem]">
    <div aria-hidden="true" className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,var(--color-leaf-500)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-leaf-500)_1px,transparent_1px)] [background-size:48px_48px]" />
    <p className="relative text-xs font-semibold uppercase tracking-[.18em] text-leaf-300">Netmax · Connected systems</p>
    <div className="relative flex flex-1 items-center justify-center py-12"><div className="flex size-40 items-center justify-center rounded-[2rem] border border-leaf-500/40 bg-forest-700 text-leaf-300 shadow-[0_0_80px_-25px_var(--color-leaf-500)] motion-safe:animate-pulse"><Icon strokeWidth={1.2} className="size-20" /></div></div>
    <div className="relative flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-forest-900 px-4 py-3 text-sm"><Check className="size-4 text-leaf-300" />{item.status}</div>
  </div>
}
export function ProductsOverview() {
  const section = useRef<HTMLElement>(null)
  const [active,setActive] = useState(0)
  useGSAP(() => {
    if (prefersReducedMotion() || !window.matchMedia('(min-width: 1024px)').matches) return
    const blocks = gsap.utils.toArray<HTMLElement>('[data-product-block]', section.current)
    blocks.forEach((block,index) => ScrollTrigger.create({trigger:block,start:'top center',end:'bottom center',onEnter:()=>setActive(index),onEnterBack:()=>setActive(index)}))
  }, {scope:section})
  const {offerings} = productsPage
  return <section id="products" ref={section} data-theme="light" className="section-layer bg-paper py-24 md:py-32 lg:py-40"><div className="container-x"><p className="mb-5 text-xs font-semibold uppercase tracking-[.18em] text-forest-700">03 · Key offerings</p><SplitHeading className="max-w-4xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-.03em] text-forest-800">{offerings.title}</SplitHeading><p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{offerings.intro}</p><div className="mt-16 grid gap-10 lg:grid-cols-[.9fr_1fr] lg:gap-20"><div className="hidden self-start lg:sticky lg:top-28 lg:block"><Visual index={active} /></div><div>{offerings.items.map((item,index)=><article key={item.title} data-product-block className={`border-b border-forest-800/15 py-10 transition-opacity duration-500 first:pt-0 lg:min-h-[30rem] lg:border-l-2 lg:border-b-0 lg:py-12 lg:pl-10 lg:first:pt-12 ${active === index ? 'lg:border-leaf-500 lg:opacity-100' : 'lg:border-transparent lg:opacity-40 motion-reduce:lg:opacity-100'}`}><div className="mb-8 lg:hidden"><Visual index={index} /></div><p className="text-sm font-semibold tracking-widest text-forest-700">{String(index+1).padStart(2,'0')} / 06</p><h3 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-[-.03em] text-forest-800">{item.title}</h3><p className="mt-5 max-w-xl leading-relaxed text-ink/75">{item.description}</p><div className="mt-6 flex flex-wrap gap-2">{item.chips.map(chip=><span key={chip} className="rounded-full border border-forest-800/15 px-3 py-1.5 text-sm text-forest-800">{chip}</span>)}</div><a href="#contact" className="group mt-8 inline-flex items-center gap-2 font-semibold text-forest-800">Explore more <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a></article>)}</div></div></div></section>
}
