'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Plus } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { Heading, lightCard, Section } from '@/components/course/shared'
import { RollingButton } from '@/components/ui/rolling-button'
import { useReducedMotion } from '@/hooks/use-media'
import { openLead } from '@/lib/course-events'
import { ScrollTrigger } from '@/lib/gsap'
import { scheduleRefresh } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import type { Course } from '@/types/course'

type Question = NonNullable<Course['interviewQuestions']>[number]

const levels: Question['level'][] = ['Basics', 'Intermediate']

function CodeBlock({ code }: { code: string }) {
  const reduced = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      // Clipboard can be blocked (insecure context, permissions): fall back to a hidden textarea.
      const area = document.createElement('textarea')
      area.value = code
      area.setAttribute('readonly', '')
      area.className = 'fixed -left-[9999px]'
      document.body.append(area)
      area.select()
      try {
        document.execCommand('copy')
      } catch {}
      area.remove()
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative mt-4 overflow-hidden rounded-2xl bg-forest-900 text-white">
      <pre tabIndex={0} className="overflow-x-auto p-4 pr-24 font-mono text-sm leading-relaxed text-leaf-300 focus-visible:outline-offset-[-2px]">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute right-2 top-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-3.5 text-xs font-semibold text-white transition-colors hover:border-leaf-500 hover:bg-white/5"
      >
        <span aria-hidden="true" className="relative block size-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'check' : 'copy'}
              initial={{ opacity: 0, scale: reduced ? 1 : 0.5, rotate: reduced ? 0 : -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: reduced ? 1 : 0.5, rotate: reduced ? 0 : 30 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {copied ? <Check className="size-4 text-leaf-500" /> : <Copy className="size-4" />}
            </motion.span>
          </AnimatePresence>
        </span>
        {copied ? 'Copied' : 'Copy'}
        <span role="status" className="sr-only">{copied ? 'Code copied to clipboard' : ''}</span>
      </button>
    </div>
  )
}

export function Interview({ questions }: { questions?: Course['interviewQuestions'] }) {
  const reduced = useReducedMotion()
  const uid = useId()
  const available = levels.filter((l) => questions?.some((q) => q.level === l))
  const [level, setLevel] = useState<Question['level']>(available[0] ?? 'Basics')
  const [open, setOpen] = useState<string | null>(null)

  if (!questions?.length) return null

  const settle = () => scheduleRefresh(() => ScrollTrigger.refresh())
  const duration = reduced ? 0 : 0.3
  const choose = (next: Question['level']) => {
    setLevel(next)
    setOpen(null)
  }
  const list = questions.filter((q) => q.level === level)

  return (
    <Section id="interview" theme="light">
      <Heading id="interview" eyebrow="Interview prep" title="Python interview questions and answers" accent="interview questions" />

      {available.length > 1 && (
        <div role="tablist" aria-label="Question level" className="mb-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {available.map((l, i) => (
            <button
              key={l}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={level === l}
              aria-controls={`${uid}-panel`}
              tabIndex={level === l ? 0 : -1}
              onClick={() => choose(l)}
              onKeyDown={(e) => {
                const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
                if (!step) return
                e.preventDefault()
                const next = (i + step + available.length) % available.length
                choose(available[next])
                document.getElementById(`${uid}-tab-${next}`)?.focus()
              }}
              className={cn('relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-semibold focus-visible:outline-offset-[-2px]', level === l ? 'text-forest-900' : 'text-forest-800/75')}
            >
              {level === l && <motion.span layoutId="interview-tab" className="absolute inset-0 rounded-full bg-leaf-500" transition={{ duration }} />}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
      )}

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${Math.max(available.indexOf(level), 0)}`} className="min-h-72 max-w-3xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={level}
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -12 }}
            transition={{ duration }}
            onAnimationComplete={settle}
            className="flex flex-col gap-3"
          >
            {list.map((q, i) => {
              const id = `${uid}-${level}-${i}`
              const isOpen = open === id
              return (
                <div key={q.question} className={lightCard}>
                  <h3>
                    <button
                      type="button"
                      id={`${id}-q`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-a`}
                      onClick={() => setOpen(isOpen ? null : id)}
                      className="flex min-h-16 w-full items-center gap-4 rounded-3xl p-4 text-left md:px-6"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mist-100 font-display text-sm font-extrabold text-forest-800">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 font-display text-base font-bold leading-snug text-forest-800 md:text-lg">{q.question}</span>
                      <Plus aria-hidden="true" className={cn('size-6 shrink-0 text-forest-700 transition-transform duration-300', isOpen && 'rotate-45')} />
                    </button>
                  </h3>
                  <motion.div
                    id={`${id}-a`}
                    role="region"
                    aria-labelledby={`${id}-q`}
                    inert={!isOpen}
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration }}
                    onAnimationComplete={settle}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-6 md:px-6">
                      <p className="leading-relaxed text-ink/75 md:pl-[3.25rem]">{q.answer}</p>
                      {q.code && (
                        <div className="md:pl-[3.25rem]">
                          <CodeBlock code={q.code} />
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-10">
        <RollingButton variant="secondary-light" icon="question" onClick={() => openLead('interview-questions')}>
          Get all questions as a PDF
        </RollingButton>
      </div>
    </Section>
  )
}
