'use client'

import { AnimatePresence, motion, useDragControls } from 'framer-motion'
import { Download, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { LeadCard, type LeadCardProps } from '@/components/course/lead-card'
import { useIsDesktop, useReducedMotion } from '@/hooks/use-media'
import { LEAD_EVENT } from '@/lib/course-events'
import type { LeadIntent } from '@/lib/lead'
import { getLenis, lockScroll, unlockScroll } from '@/lib/scroll'

const isField = (el: EventTarget | null) => el instanceof HTMLElement && el.matches('input, textarea, select')

/** Mobile/tablet bottom bar and sheet; on desktop it just brings the sidebar card into focus. */
export function LeadDock(props: LeadCardProps) {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [intent, setIntent] = useState<LeadIntent>('syllabus')
  const [selection, setSelection] = useState(props.initialSelection ?? '')
  const reduced = useReducedMotion()
  const desktop = useIsDesktop()
  const drag = useDragControls()
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onLead = (e: Event) => {
      const detail = (e as CustomEvent<{ intent?: LeadIntent; selection?: string }>).detail
      setIntent(detail?.intent ?? 'syllabus')
      setSelection(detail?.selection ?? '')
      if (!window.matchMedia('(min-width: 1024px)').matches) return setOpen(true)
      const card = document.querySelector<HTMLElement>('[data-lead-sidebar] > div')
      if (!card) return
      const focus = () => (card.querySelector<HTMLInputElement>('input') ?? card).focus({ preventScroll: true })
      const box = card.getBoundingClientRect()
      if (box.top >= 0 && box.bottom <= window.innerHeight) return focus()
      // The sticky card has been released further down the page: go back to it.
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(0, { onComplete: focus })
      else {
        window.scrollTo(0, 0)
        focus()
      }
    }
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true)
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false)
    window.addEventListener(LEAD_EVENT, onLead)
    document.addEventListener('focusin', onIn)
    document.addEventListener('focusout', onOut)
    return () => {
      window.removeEventListener(LEAD_EVENT, onLead)
      document.removeEventListener('focusin', onIn)
      document.removeEventListener('focusout', onOut)
    }
  }, [])

  useEffect(() => {
    if (desktop) setOpen(false)
  }, [desktop])

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    lockScroll()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setOpen(false)
      if (e.key !== 'Tab' || !sheet.current) return
      const items = Array.from(sheet.current.querySelectorAll<HTMLElement>('button, a[href], input:not([tabindex="-1"])'))
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    sheet.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      unlockScroll()
      setTyping(false)
      opener?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      {!open && !typing && (
        <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-white/10 bg-forest-900 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
          <button type="button" onClick={() => { setIntent('syllabus'); setOpen(true) }} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember-500 font-semibold text-forest-900">
            {!props.requestOnly && <Download aria-hidden="true" className="size-4" />}
            {props.requestOnly ? props.requestLabel ?? 'Request Programme Details' : props.downloads.fallback && !props.downloads.syllabusPdf ? 'Request Syllabus' : 'Download Syllabus'}
          </button>
          <a href={`tel:${props.contact.phone}`} aria-label={props.contact.callLabel} className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 text-white">
            <Phone aria-hidden="true" className="size-5" />
          </a>
        </nav>
      )}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[65] flex h-dvh items-end lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-forest-900/80" />
            <motion.div
              ref={sheet}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={props.requestOnly ? "Request programme details" : "Download course resources"}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              drag="y"
              dragControls={drag}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => (info.offset.y > 120 || info.velocity.y > 600) && setOpen(false)}
              className="relative mx-auto flex max-h-[min(92dvh,100%)] w-full max-w-lg flex-col rounded-t-[2rem] bg-white outline-none"
            >
              <div onPointerDown={(e) => drag.start(e)} className="flex h-14 shrink-0 touch-none items-center justify-center">
                <span aria-hidden="true" className="h-1.5 w-12 rounded-full bg-forest-800/20" />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-2 flex size-11 items-center justify-center rounded-full text-forest-800">
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
              <div
                data-lenis-prevent
                onFocus={(e) => {
                  const el = e.target as HTMLElement
                  if (isField(el)) window.setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 250)
                }}
                className="min-h-0 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]"
              >
                <LeadCard {...props} initialIntent={intent} initialSelection={selection} className="rounded-none border-0 pt-0 shadow-none" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
