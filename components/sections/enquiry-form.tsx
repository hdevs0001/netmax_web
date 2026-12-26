'use client'

import { trackEvent } from '@/lib/analytics/track-event'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { enquiryCourses } from '@/data/content'
import { contactPage } from '@/data/contact'
import { cn } from '@/lib/utils'
import { getLenis } from '@/lib/scroll'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().trim().regex(/^[0-9+\-\s]{10,15}$/, 'Enter a valid phone number'),
  email: z.string().trim().email('Enter a valid email').or(z.literal('')),
  course: z.string().min(1, 'Choose a course'),
  message: z.string().max(1000).optional(),
})
type Values = z.infer<typeof schema>

const field =
  'field-glow peer w-full rounded-2xl border border-forest-800/15 bg-white px-4 pb-2.5 pt-6 text-base text-ink outline-none transition-colors placeholder-transparent focus:border-leaf-500 aria-[invalid=true]:border-red-600'
const label =
  'pointer-events-none absolute left-4 top-4 origin-left text-sm text-ink/65 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-forest-700 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs'

type EnquiryFormProps = {
  variant?: 'course' | 'automation' | 'contact'
  /** Sent with the enquiry on course pages. */
  courseSlug?: string
  defaultCourse?: string
  /** Keeps field ids unique when the form is on a page twice. */
  idPrefix?: string
  submitLabel?: string
}

export function EnquiryForm({ variant = 'course', courseSlug, defaultCourse = '', idPrefix = '', submitLabel }: EnquiryFormProps) {
  const fieldId = (name: string) => `${idPrefix}${name}`
  const options: readonly string[] = variant === 'contact' ? contactPage.interests : enquiryCourses
  const [done, setDone] = useState(false)
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { course: variant === 'automation' ? 'Industrial automation' : defaultCourse } })

  const onSubmit = async (values: Values) => {
    setServerError('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseSlug ? { ...values, courseSlug } : values),
      })
      if (!res.ok) throw new Error()
      trackEvent('course_enquiry', { form_name: variant, ...(courseSlug && { course_slug: courseSlug }) })
      setDone(true)
    } catch {
      setServerError('Something went wrong. Please call us instead.')
    }
  }

  if (done) {
    return (
      <div role="status" className="flex min-h-96 flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-card">
        <CheckCircle2 aria-hidden="true" className="size-14 text-leaf-500" />
        <h3 className="mt-5 font-display text-3xl font-extrabold text-forest-800">Thank you!</h3>
        <p className="mt-2 max-w-sm text-ink/75">We have your enquiry and will call you shortly to book your free demo class.</p>
      </div>
    )
  }

  const Err = ({ id, msg }: { id: string; msg?: string }) =>
    msg ? (
      <p id={id} role="alert" className="mt-1.5 text-sm text-red-700">
        {msg}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit(onSubmit)} onFocus={(event) => { if (variant !== 'contact' || window.innerWidth >= 1024) return; const target = event.target as HTMLElement; window.setTimeout(() => { const lenis = getLenis(); if (lenis && !lenis.isStopped) lenis.scrollTo(target, { offset: -120 }); else target.scrollIntoView({ block: 'center', behavior: 'smooth' }) }, 250) }} noValidate className="grid gap-4 rounded-3xl bg-white p-6 shadow-card md:p-8">
      <div className="relative">
        <input id={fieldId('name')} placeholder="Name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={fieldId('name-err')} className={field} {...register('name')} />
        <label htmlFor={fieldId('name')} className={label}>Full name</label>
        <Err id={fieldId('name-err')} msg={errors.name?.message} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <input id={fieldId('phone')} type="tel" placeholder="Phone" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={fieldId('phone-err')} className={field} {...register('phone')} />
          <label htmlFor={fieldId('phone')} className={label}>Phone</label>
          <Err id={fieldId('phone-err')} msg={errors.phone?.message} />
        </div>
        <div className="relative">
          <input id={fieldId('email')} type="email" placeholder="Email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={fieldId('email-err')} className={field} {...register('email')} />
          <label htmlFor={fieldId('email')} className={label}>Email (optional)</label>
          <Err id={fieldId('email-err')} msg={errors.email?.message} />
        </div>
      </div>
      {variant !== 'automation' && <div className="relative">
        <select
          id={fieldId('course')}
          aria-invalid={!!errors.course}
          aria-describedby={fieldId('course-err')}
          className={cn(field, 'appearance-none')}
          {...register('course')}
        >
          <option value="" disabled>
            Select a course
          </option>
          {(defaultCourse && !options.includes(defaultCourse) ? [defaultCourse, ...options] : options).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <label htmlFor={fieldId('course')} className="pointer-events-none absolute left-4 top-2 text-xs text-ink/65">{variant === 'contact' ? 'I’m interested in' : 'Course interested in'}</label>
        <Err id={fieldId('course-err')} msg={errors.course?.message} />
      </div>}
      <div className="relative">
        <textarea id={fieldId('message')} rows={3} placeholder="Message" className={cn(field, 'resize-none')} {...register('message')} />
        <label htmlFor={fieldId('message')} className={label}>Message (optional)</label>
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-red-700">
          {serverError}
        </p>
      )}

      {variant === 'contact' && <p className="text-sm leading-relaxed text-ink/75">Online enquiries are temporarily unavailable. Please call <a href="tel:+918699644644" className="font-semibold underline">+91-8699-644-644</a> or <a href="mailto:mail@netmaxtech.com" className="font-semibold underline">email us</a>.</p>}
      <button
        type="submit"
        disabled={isSubmitting || variant === 'automation' || variant === 'contact'}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ember-500 px-8 py-4 font-bold text-forest-900 transition-colors hover:bg-ember-400 disabled:opacity-70"
      >
        {isSubmitting && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
        {variant === 'automation' || variant === 'contact' ? 'Online enquiries unavailable' : isSubmitting ? 'Sending…' : submitLabel ?? 'Book my free demo class'}
      </button>
    </form>
  )
}
