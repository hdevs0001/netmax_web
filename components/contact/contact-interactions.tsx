'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, MapPin, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { RollingButton } from '@/components/ui/rolling-button'
import { SplitHeading } from '@/components/ui/split-heading'
import { contactPage } from '@/data/contact'
import { site } from '@/data/site'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { scheduleRefresh } from '@/lib/scroll'

const heading = 'font-display text-[length:var(--text-h2)] font-bold leading-[1.02] tracking-[-0.03em] text-balance'
const eyebrow = 'mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-300'

export function CopyContact({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)
  async function copy() { try { await navigator.clipboard.writeText(value); setCopied(true); setFailed(false); window.setTimeout(() => setCopied(false), 2000) } catch { setFailed(true) } }
  return <div className="flex items-center gap-2"><span role="status" className="text-sm font-medium text-forest-700">{copied ? 'Copied ✓' : failed ? 'Copy unavailable' : ''}</span><button type="button" onClick={copy} aria-label={`Copy ${label}`} className="flex size-11 items-center justify-center rounded-full border border-forest-800/15 text-forest-800 hover:bg-mist-100">{copied ? <Check className="size-4"/> : <Copy className="size-4"/>}</button></div>
}

export function ContactMap() {
  const [loaded, setLoaded] = useState(false)
  return <div><div className="relative flex h-72 items-center justify-center overflow-hidden rounded-[2rem] border border-forest-800/10 bg-forest-700">{loaded ? <iframe title="Netmax Technologies on Google Maps" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full"/> : <div className="contact-map-grid flex h-full w-full flex-col items-center justify-center gap-4 text-center text-white"><MapPin className="size-10 text-leaf-300"/><p className="font-display text-xl font-bold">Find us in Sector 34A</p><button type="button" onClick={() => setLoaded(true)} className="min-h-11 rounded-full bg-paper px-6 font-semibold text-forest-900">Load map</button></div>}</div><a className="mt-4 inline-flex min-h-11 items-center font-semibold text-forest-800 underline underline-offset-4" href={contactPage.directions} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></div>
}

export function ContactDepartments() {
  const [active, setActive] = useState<'training' | 'products'>('training')
  const reduced = useReducedMotion()
  const list = active === 'training' ? contactPage.training : contactPage.products
  return <section data-theme="dark" className="bg-forest-900 py-24 text-white md:py-32 lg:py-40"><div className="container-x"><p className={eyebrow}>02 · Departments</p><SplitHeading className={`${heading} max-w-3xl`}>Pick the right team, <span className="text-leaf-500">faster answers.</span></SplitHeading><div role="tablist" aria-label="Contact departments" className="mt-12 inline-flex max-w-full flex-wrap gap-1 rounded-3xl border border-white/15 bg-forest-800 p-1.5 sm:rounded-full">{(['training', 'products'] as const).map(tab => <button key={tab} type="button" role="tab" aria-selected={active === tab} aria-controls="department-panel" onClick={() => setActive(tab)} className={`relative min-h-12 rounded-full px-5 text-sm font-semibold ${active === tab ? 'text-forest-900' : 'text-white/75'}`}>{active === tab && <motion.span layoutId="contact-tab" className="absolute inset-0 rounded-full bg-leaf-300" transition={{ duration: reduced ? 0 : .3 }}/>}<span className="relative">{tab === 'training' ? 'Training & admissions' : 'Automation & products (R&D)'}</span></button>)}</div><div id="department-panel" role="tabpanel" className="mt-8 min-h-80 rounded-3xl border border-white/10 bg-forest-700/60 p-7 md:p-10"><AnimatePresence mode="wait" onExitComplete={() => scheduleRefresh(() => ScrollTrigger.refresh())}><motion.div key={active} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -12 }} transition={{ duration: reduced ? 0 : .35 }} onAnimationComplete={() => scheduleRefresh(() => ScrollTrigger.refresh())}><h3 className="font-display text-2xl font-bold">{active === 'training' ? 'Training & admissions' : 'Automation & products (R&D)'}</h3><p className="mt-2 text-white/70">{active === 'training' ? 'Courses, schedules, enrolment, demo classes and career opportunities' : 'Industrial IoT, automation and R&D projects'}</p><ul className="mt-8 flex flex-wrap gap-2">{list.map(item => <li key={item} className="rounded-full border border-white/15 bg-forest-900/40 px-4 py-2 text-sm text-white/85">{item}</li>)}</ul><div className="mt-9 flex flex-wrap gap-3">{active === 'training' ? <RollingButton href={site.phoneHref} icon="phone">Call admissions</RollingButton> : <><RollingButton href="tel:9872938883" icon="phone">Talk to our automation experts</RollingButton><RollingButton href="/products" variant="secondary-dark">View products</RollingButton><RollingButton href="https://senworx.com/" external variant="secondary-dark">Visit Senworx</RollingButton></>}</div></motion.div></AnimatePresence></div></div></section>
}

export function ContactAboutText() {
  const ref = useRef<HTMLParagraphElement>(null)
  useGSAP(() => { const mm = gsap.matchMedia(); mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => { const words = ref.current?.querySelectorAll('[data-word]'); if (words?.length) gsap.fromTo(words, { opacity: .15 }, { opacity: 1, stagger: .04, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true, invalidateOnRefresh: true } }) }); return () => mm.revert() }, { scope: ref })
  return <p ref={ref} className="mt-7 text-lg leading-relaxed text-ink/75"><span className="sr-only">{contactPage.about}</span><span aria-hidden="true">{contactPage.about.split(' ').map((word, i) => <span key={i} data-word>{word} </span>)}</span></p>
}

export function ContactFaq() {
  const [open, setOpen] = useState<number | null>(null)
  const reduced = useReducedMotion()
  useGSAP(() => { scheduleRefresh(() => ScrollTrigger.refresh()) }, [])
  return <section data-theme="dark" className="bg-forest-900 py-24 text-white md:py-32"><div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20"><div><p className={eyebrow}>04 · FAQ</p><SplitHeading className={heading}>Quick answers before you <span className="text-leaf-500">call.</span></SplitHeading></div><div className="border-t border-white/20">{contactPage.faq.map((item, i) => <div key={item.question} className="border-b border-white/20"><h3><button type="button" aria-expanded={open === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left font-display text-lg font-bold"><span>{item.question}</span><Plus className={`size-6 shrink-0 transition-transform ${open === i ? 'rotate-45' : ''}`}/></button></h3><AnimatePresence initial={false} onExitComplete={() => scheduleRefresh(() => ScrollTrigger.refresh())}>{open === i && <motion.div id={`faq-answer-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .35 }} onAnimationComplete={() => scheduleRefresh(() => ScrollTrigger.refresh())} className="overflow-hidden"><p className="pb-6 leading-relaxed text-white/75">{item.answer}</p></motion.div>}</AnimatePresence></div>)}<p className="mt-6 text-sm leading-relaxed text-white/70 md:text-base">Still have a question? Call us on <a href={site.phoneHref} className="text-leaf-300 underline underline-offset-4">{site.phone}</a> or write to <a href={`mailto:${site.email}`} className="text-leaf-300 underline underline-offset-4">{site.email}</a>. We&apos;re happy to help.</p></div></div></section>
}

export function ContactProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => { if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; gsap.fromTo(ref.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } }) }, { scope: ref })
  return <div ref={ref} aria-hidden="true" className="fixed inset-x-0 top-0 z-[100] h-0.5 origin-left scale-x-0 bg-leaf-500" />
}
