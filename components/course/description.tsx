'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Heading, Section } from '@/components/course/shared'
import { useReducedMotion } from '@/hooks/use-media'
import { ScrollTrigger } from '@/lib/gsap'
import { scheduleRefresh } from '@/lib/scroll'
import type { Course } from '@/types/course'

export function Description({ description }: { description?: Course['description'] }) {
  const reduced = useReducedMotion()
  const body = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState(224)
  const long = (description?.paragraphs.length ?? 0) > 2

  // Collapsed height = the end of the second paragraph, whatever the screen width.
  useEffect(() => {
    const el = body.current
    if (!el || !long) return
    const measure = () => {
      const second = el.children[1] as HTMLElement | undefined
      if (second) setPreview(second.offsetTop + second.offsetHeight + 40)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [long])

  if (!description?.paragraphs.length) return null

  return (
    <Section id="description" theme="light">
      <div className="max-w-3xl">
        <Heading id="description" eyebrow="In detail" title={description.heading} accent="description" />
        <motion.div
          id="description-body"
          initial={false}
          animate={{ height: !long || open ? 'auto' : preview }}
          transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => scheduleRefresh(() => ScrollTrigger.refresh())}
          className="relative overflow-hidden"
        >
          <div ref={body} className="relative flex flex-col gap-5">
            {description.paragraphs.map((p) => (
              <p key={p} className="leading-relaxed text-ink/75 md:text-lg">{p}</p>
            ))}
          </div>
          {long && !open && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-paper to-transparent" />}
        </motion.div>
        {long && (
          <button type="button" aria-expanded={open} aria-controls="description-body" onClick={() => setOpen((v) => !v)} className="mt-4 min-h-11 font-semibold text-forest-800 underline underline-offset-4">
            {open ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>
    </Section>
  )
}
