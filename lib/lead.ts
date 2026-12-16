import { z } from 'zod'

/** Accepts "98765 43210", "+91 98765-43210" or "098765 43210" and keeps the 10 digits. */
export const normalisePhone = (value: string) => {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

export const leadFields = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  phone: z
    .string()
    .max(20)
    .transform(normalisePhone)
    .pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number')),
  company: z.string().max(200).optional(), // honeypot: people never see it
  programmeSelection: z.string().trim().max(120).optional(),
})

export const leadSchema = leadFields.extend({
  courseSlug: z.string().trim().min(1).max(120),
  intent: z.enum(['syllabus', 'interview-questions']),
  source: z.literal('course-page'),
})

export type LeadIntent = z.infer<typeof leadSchema>['intent']
