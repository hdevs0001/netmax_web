'use client'

import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { EnquiryForm } from '@/components/sections/enquiry-form'
import { ENROLL_EVENT } from '@/lib/course-events'
import { lockScroll, unlockScroll } from '@/lib/scroll'

export function EnrollModal({ courseSlug, courseTitle }: { courseSlug: string; courseTitle: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener(ENROLL_EVENT, show)
    return () => window.removeEventListener(ENROLL_EVENT, show)
  }, [])

  useEffect(() => {
    if (!open) return
    dialog.current?.showModal()
    lockScroll()
    return () => unlockScroll()
  }, [open])

  return (
    <dialog
      ref={dialog}
      onClose={() => setOpen(false)}
      aria-labelledby="enroll-title"
      data-lenis-prevent
      className="m-auto max-h-[92dvh] w-[min(94vw,38rem)] overflow-y-auto overscroll-contain rounded-3xl bg-paper p-4 text-ink backdrop:bg-forest-900/80 md:p-8"
    >
      {open && (
        <>
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-700">Enroll now</p>
              <h2 id="enroll-title" className="mt-2 font-display text-2xl font-extrabold text-forest-800 md:text-3xl">{courseTitle}</h2>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-forest-800/20">
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <EnquiryForm courseSlug={courseSlug} defaultCourse={courseTitle} idPrefix="modal-" />
        </>
      )}
    </dialog>
  )
}
