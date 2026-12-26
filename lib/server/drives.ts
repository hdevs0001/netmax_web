import 'server-only'
import { z } from 'zod'

const when = z.iso.datetime({ offset: true }).transform((v) => new Date(v))
export const driveInput = z
  .object({
    title: z.string().trim().min(1, 'Title is required').max(120),
    company: z.string().trim().min(1, 'Company is required').max(120),
    location: z.string().trim().max(160).default(''),
    notes: z.string().trim().max(2000).default(''),
    startAt: when,
    endAt: when,
    color: z.enum(['pink', 'yellow', 'olive', 'blue']),
    cancelled: z.boolean().default(false),
  })
  .refine((d) => d.endAt > d.startAt, { path: ['endAt'], message: 'End must be after start' })
export const driveId = z.string().regex(/^c[a-z0-9]{20,30}$/, 'Invalid drive id')
