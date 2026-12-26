'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { EnquiryForm } from '@/components/sections/enquiry-form'
import { productsPage } from '@/data/products'

export function VideoPlayer({ videoId, playlist = false }: { videoId: string; playlist?: boolean }) {
  const [active,setActive] = useState(0)
  const [playing,setPlaying] = useState(false)
  return <div><div className="relative aspect-video overflow-hidden rounded-[2rem] border border-white/10 bg-forest-700">{playing ? <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`} title="Netmax demo video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <button type="button" onClick={()=>setPlaying(true)} aria-label="Play Netmax demo video" className="flex h-full w-full flex-col items-center justify-center gap-4 text-white focus-visible:outline-4 focus-visible:outline-leaf-500"><span className="flex size-20 items-center justify-center rounded-full bg-ember-500 text-forest-900 transition-transform hover:scale-105"><Play className="ml-1 size-7 fill-current" /></span><span className="font-semibold">Play demo video</span></button>}</div>{playlist && <div className="mt-4 grid gap-2 sm:grid-cols-3">{productsPage.insights.videos.map((video,i)=><button key={video} type="button" onClick={()=>{setActive(i);setPlaying(false)}} aria-pressed={active===i} className={`rounded-2xl border p-4 text-left text-sm transition-colors ${active===i?'border-leaf-500 bg-forest-700 text-white':'border-white/10 text-white/70 hover:border-white/40'}`}><span className="mb-3 flex size-9 items-center justify-center rounded-full bg-forest-900"><Play className="size-3 fill-current" /></span><span className="block font-semibold">{video}</span></button>)}</div>}</div>
}
export function ExpertModal({ variant = 'automation' }: { variant?: 'automation' | 'contact' }) {
  const [open,setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(()=>{const el=dialog.current;if (!el) return;if(open && !el.open) el.showModal();if(!open && el.open) el.close()},[open])
  const contact = variant === 'contact'
  return <><button type="button" onClick={()=>setOpen(true)} className="min-h-12 rounded-full bg-ember-500 px-7 py-4 font-semibold text-forest-900 transition-colors hover:bg-ember-400">{contact ? 'Book a free demo' : 'Contact an Automation Expert'}</button><dialog ref={dialog} onClose={()=>setOpen(false)} aria-labelledby="enquiry-modal-title" data-lenis-prevent className="m-auto max-h-[90dvh] w-[min(92vw,38rem)] overflow-y-auto rounded-3xl bg-paper p-6 text-ink shadow-card backdrop:bg-forest-900/80 md:p-10"><AnimatePresence>{open && <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}><div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-forest-700">{contact ? 'Book a free demo' : 'Talk to an expert'}</p><h2 id="enquiry-modal-title" className="mt-2 font-display text-3xl font-extrabold text-forest-800">{contact ? 'Let’s get started.' : 'Let’s talk automation.'}</h2></div><button onClick={()=>setOpen(false)} type="button" aria-label="Close enquiry" className="flex size-11 items-center justify-center rounded-full border border-forest-800/20"><X className="size-5" /></button></div><p className="mb-5 text-sm leading-relaxed text-ink/75">{contact ? 'Send us your details, or call us.' : productsPage.contact.note} <a className="font-semibold underline" href="tel:+918699644644">+91 8699 644 644</a></p><EnquiryForm variant={contact ? 'contact' : 'automation'} idPrefix="modal-" /></motion.div>}</AnimatePresence></dialog></>
}
