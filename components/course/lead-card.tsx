'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { useCallback, useEffect, useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { RollingButton } from '@/components/ui/rolling-button'
import { useReducedMotion } from '@/hooks/use-media'
import { LEAD_EVENT } from '@/lib/course-events'
import { leadFields, normalisePhone, type LeadIntent } from '@/lib/lead'
import { cn } from '@/lib/utils'

export type LeadCardProps = {
  courseSlug: string
  downloads: { syllabusPdf?: string; interviewQuestionsPdf?: string; fallback?: { heading: string; description: string } }
  contact: { phone: string; callLabel: string }
  /** Which download is the primary button; set by openLead(intent). */
  initialIntent?: LeadIntent
  requestOnly?: boolean
  requestLabel?: string
  initialSelection?: string
}

const STORE = 'netmax-lead'
const SAVED = 'netmax:lead-saved'
const field =
  'peer w-full rounded-2xl border border-forest-800/15 bg-white px-4 pb-2 pt-5 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-transparent focus:border-leaf-500 focus:shadow-[0_0_0_4px_rgba(101,177,118,0.22)] aria-[invalid=true]:border-red-600'
const floating =
  'pointer-events-none absolute top-3.5 text-sm text-ink/65 transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs'

const names: Record<LeadIntent, string> = { syllabus: 'syllabus', 'interview-questions': 'interview questions' }

export function LeadCard({ courseSlug, downloads, contact, initialIntent = 'syllabus', requestOnly = false, requestLabel = 'Request Programme Details', initialSelection = '', className }: LeadCardProps & { className?: string }) {
  const id = useId()
  const reduced = useReducedMotion()
  const [done, setDone] = useState<{ intent: LeadIntent; file: boolean } | null>(null)
  const [pending, setPending] = useState<LeadIntent | null>(null)
  const [error, setError] = useState('')
  const [preferred, setPreferred] = useState<LeadIntent>(initialIntent)
  const [selection, setSelection] = useState(initialSelection)
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof leadFields>, unknown, z.output<typeof leadFields>>({
    resolver: zodResolver(leadFields),
    defaultValues: { name: '', phone: '', company: '', ...(requestOnly ? { programmeSelection: initialSelection } : {}) },
  })

  // Prefill from an earlier submission in this tab, including one made by another copy of this card.
  const prefill = useCallback(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? 'null')
      if (saved) reset({ name: saved.name, phone: saved.phone, company: '', ...(requestOnly ? { programmeSelection: initialSelection } : {}) })
    } catch {}
  }, [reset, initialSelection])

  useEffect(() => {
    prefill()
    window.addEventListener(SAVED, prefill)
    return () => window.removeEventListener(SAVED, prefill)
  }, [prefill])

  // A CTA such as "Get all questions as a PDF" can ask for a specific download to be the primary one.
  useEffect(() => {
    const onLead = (e: Event) => {
      const detail = (e as CustomEvent<{ intent?: LeadIntent; selection?: string }>).detail
      setPreferred(detail?.intent ?? 'syllabus')
      if (requestOnly) { setDone(null); setError('') }
      if (requestOnly) {
        const selected = detail?.selection ?? ''
        setSelection(selected)
        setValue('programmeSelection', selected)
      }
    }
    window.addEventListener(LEAD_EVENT, onLead)
    return () => window.removeEventListener(LEAD_EVENT, onLead)
  }, [requestOnly, setValue])

  const send = async (values: z.output<typeof leadFields>, intent: LeadIntent) => {
    setPending(intent)
    setError('')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, courseSlug, intent, source: 'course-page' }),
      })
      if (!res.ok) throw new Error()
      const file = intent === 'syllabus' ? downloads.syllabusPdf : downloads.interviewQuestionsPdf
      if (file) {
        const link = document.createElement('a')
        link.href = file
        link.download = ''
        document.body.append(link)
        link.click()
        link.remove()
      }
      try {
        sessionStorage.setItem(STORE, JSON.stringify({ name: values.name, phone: values.phone }))
      } catch {}
      window.dispatchEvent(new Event(SAVED))
      setDone({ intent, file: !!file })
    } catch {
      setError(`Something went wrong. Please call ${contact.phone} instead.`)
    } finally {
      setPending(null)
    }
  }

  const submit = (intent: LeadIntent) => handleSubmit((values) => send(values, intent))
  const other: LeadIntent = done?.intent === 'syllabus' ? 'interview-questions' : 'syllabus'
  const otherFile = other === 'syllabus' ? downloads.syllabusPdf : downloads.interviewQuestionsPdf
  const call = (
    <p className="text-center text-sm text-ink/75">
      Prefer to talk?{' '}
      <a href={`tel:${contact.phone}`} className="font-bold text-forest-800 underline underline-offset-4">{contact.callLabel}</a>
      {!requestOnly && <span className="mt-1 block text-xs text-ink/65 lg:[@media(max-height:759px)]:hidden">2 days of free demo classes.</span>}
    </p>
  )

  if (downloads.fallback && !downloads.syllabusPdf && !downloads.interviewQuestionsPdf && !requestOnly) {
    return (
      <div className={cn('rounded-3xl border border-forest-800/10 bg-white p-6 text-ink shadow-card', className)}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-700">Course resource</p>
        <h2 className="mt-2 font-display text-xl font-extrabold leading-tight text-forest-800">{downloads.fallback.heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{downloads.fallback.description}</p>
        <div className="mt-5">{call}</div>
      </div>
    )
  }

  return (
    <div tabIndex={-1} className={cn('rounded-3xl border border-forest-800/10 bg-white p-6 text-ink shadow-card', className)}>
      {done ? (
        <div role="status" className="flex flex-col items-center gap-4 py-4 text-center">
          <svg viewBox="0 0 52 52" aria-hidden="true" className="size-16 text-leaf-500" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="26" cy="26" r="23" opacity="0.3" />
            <motion.path d="M15 27l8 8 15-17" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.1 }} />
          </svg>
          <p className="font-display text-xl font-bold text-forest-800">
            {requestOnly ? 'Thanks. Your programme enquiry was submitted.' : done.file ? "Your download has started. We'll also call you shortly." : "We'll send it on WhatsApp or call you shortly."}
          </p>
          {otherFile && <button
            type="button"
            disabled={!!pending}
            onClick={submit(other)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-forest-800/20 px-5 text-sm font-semibold text-forest-800 hover:border-forest-800 disabled:opacity-60"
          >
            {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
            Get the {names[other]} too →
          </button>}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {call}
        </div>
      ) : (
        <form noValidate onSubmit={submit(preferred)} className="flex flex-col gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-700">{requestOnly ? "Programme enquiry" : "✦ Free resources"}</p>
            <h2 className="mt-2 font-display text-xl font-extrabold leading-tight text-forest-800">{requestOnly ? 'Request programme details' : 'Get the syllabus & interview questions.'}</h2>
            <p className="mt-1.5 text-sm leading-snug text-ink/70 lg:[@media(max-height:759px)]:hidden">{requestOnly ? 'Share your name and phone number to ask about the duration and technology path you selected.' : 'Enter your details and your download starts instantly. No spam.'}</p>
          </div>
          <div>
            <div className="relative">
              <input id={`${id}name`} placeholder="Name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={`${id}name-err`} className={field} {...register('name')} />
              <label htmlFor={`${id}name`} className={cn(floating, 'left-4')}>Name</label>
            </div>
            {errors.name && <p id={`${id}name-err`} role="alert" className="mt-1 text-sm text-red-700">{errors.name.message}</p>}
          </div>
          <div>
            <div className="flex gap-2">
              <span className="flex items-center rounded-2xl bg-mist-100 px-3 text-sm font-semibold text-forest-800">+91</span>
              <div className="relative min-w-0 flex-1">
                <input
                  id={`${id}phone`}
                  type="tel"
                  inputMode="numeric"
                  placeholder="Phone"
                  autoComplete="tel-national"
                  aria-invalid={!!errors.phone}
                  aria-describedby={`${id}phone-err`}
                  className={field}
                  {...register('phone', { onBlur: () => { const v = getValues('phone'); if (v) reset({ ...getValues(), phone: normalisePhone(v) }, { keepErrors: true }) } })}
                />
                <label htmlFor={`${id}phone`} className={cn(floating, 'left-4')}>Phone</label>
              </div>
            </div>
            {errors.phone && <p id={`${id}phone-err`} role="alert" className="mt-1 text-sm text-red-700">{errors.phone.message}</p>}
          </div>
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" {...register('company')} />
          {requestOnly && <input type="hidden" value={selection} {...register('programmeSelection')} />}
          {/* The preferred download is the primary button and the one Enter submits. */}
          <RollingButton
            type={preferred === 'syllabus' ? 'submit' : 'button'}
            variant={preferred === 'syllabus' ? 'primary' : 'secondary-light'}
            icon={requestOnly ? undefined : 'download'}
            disabled={!!pending}
            onClick={preferred === 'syllabus' ? undefined : submit('syllabus')}
            wrapperClassName="w-full"
            className="w-full px-4 py-3"
          >
            {pending === 'syllabus' ? 'Sending…' : requestOnly ? requestLabel : 'Download Syllabus'}
          </RollingButton>
          {downloads.interviewQuestionsPdf && <RollingButton
            type={preferred === 'interview-questions' ? 'submit' : 'button'}
            variant={preferred === 'interview-questions' ? 'primary' : 'secondary-light'}
            icon="question"
            disabled={!!pending}
            onClick={preferred === 'interview-questions' ? undefined : submit('interview-questions')}
            wrapperClassName="w-full"
            className="w-full px-4 py-3"
          >
            {pending === 'interview-questions' ? 'Sending…' : 'Interview Questions'}
          </RollingButton>}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <p className="text-xs leading-snug text-ink/65">By continuing you agree to be contacted about this course.</p>
          {call}
        </form>
      )}
    </div>
  )
}
