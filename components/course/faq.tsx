'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Heading, Section } from '@/components/course/shared'
import { useReducedMotion } from '@/hooks/use-media'
import { ScrollTrigger } from '@/lib/gsap'
import { scheduleRefresh } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

export function Faq({ faqs, intro, heading = 'Questions, answered' }: { faqs: Course['faqs']; intro?: Course['faqIntro']; heading?: string }) {
  const reduced = useReducedMotion()
  const categories = [...new Set(faqs.map((f) => f.category))]
  const [category, setCategory] = useState(categories[0])
  const [open, setOpen] = useState<string | null>(null)

  if (!faqs.length) return null

  const settle = () => scheduleRefresh(() => ScrollTrigger.refresh())
  const duration = reduced ? 0 : 0.3

  return (
    <Section id="faqs" theme="dark">
      <Heading id="faqs" dark eyebrow="FAQs" title={heading} accent="answered" />
      {intro?.length ? (
        <div className="-mt-4 mb-10 flex max-w-3xl flex-col gap-4 leading-relaxed text-white/75">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
      <div role="tablist" aria-label="FAQ categories" className="mb-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white/15 bg-forest-800 p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c, i) => (
          <button
            key={c}
            type="button"
            role="tab"
            id={`faq-tab-${i}`}
            aria-selected={category === c}
            aria-controls="faq-panel"
            tabIndex={category === c ? 0 : -1}
            onClick={() => {
              setCategory(c)
              setOpen(null)
            }}
            onKeyDown={(e) => {
              const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
              if (!step) return
              e.preventDefault()
              const next = (i + step + categories.length) % categories.length
              setCategory(categories[next])
              setOpen(null)
              document.getElementById(`faq-tab-${next}`)?.focus()
            }}
            className={cn('relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold focus-visible:outline-offset-[-2px]', category === c ? 'text-forest-900' : 'text-white/75')}
          >
            {category === c && <motion.span layoutId="faq-tab" className="absolute inset-0 rounded-full bg-leaf-300" transition={{ duration }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${categories.indexOf(category)}`} className="min-h-72 max-w-3xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={category}
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -12 }}
            transition={{ duration }}
            onAnimationComplete={settle}
            className="border-t border-white/15"
          >
            {faqs
              .filter((f) => f.category === category)
              .map((f, i) => {
                const isOpen = open === f.question
                return (
                  <div key={f.question} className="border-b border-white/15">
                    <h3>
                      <button
                        type="button"
                        id={`faq-q-${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-a-${i}`}
                        onClick={() => setOpen(isOpen ? null : f.question)}
                        className="flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left font-display text-lg font-bold"
                      >
                        {f.question}
                        <Plus aria-hidden="true" className={cn('size-6 shrink-0 text-leaf-500 transition-transform duration-300', isOpen && 'rotate-45')} />
                      </button>
                    </h3>
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      inert={!isOpen}
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration }}
                      onAnimationComplete={settle}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 leading-relaxed text-white/75">{f.answer}</p>
                    </motion.div>
                  </div>
                )
              })}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
