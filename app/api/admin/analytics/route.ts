import { z } from 'zod'
import { getRealtimeUsers, getReport } from '@/lib/server/analytics'
import { adminRoute, HttpError, json } from '@/lib/server/http'

const query = z.object({
  days: z.enum(['7', '28', '90']).default('7'),
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
  compare: z.enum(['0', '1']).default('1'),
  refresh: z.enum(['0', '1']).default('0'),
})
const DAY = 86_400_000
const shift = (date: string, days: number) => new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10)

export const GET = (req: Request) =>
  adminRoute(req, async () => {
    const q = query.parse(Object.fromEntries(new URL(req.url).searchParams))
    const n = Number(q.days)
    let range = { startDate: `${n}daysAgo`, endDate: 'yesterday' }
    let previous = { startDate: `${2 * n}daysAgo`, endDate: `${n + 1}daysAgo` }
    if (q.from && q.to) {
      const length = (Date.parse(q.to) - Date.parse(q.from)) / DAY + 1
      if (length < 1 || length > 366) throw new HttpError(400, 'Choose a range of 1 to 366 days')
      range = { startDate: q.from, endDate: q.to }
      previous = { startDate: shift(q.from, -length), endDate: shift(q.from, -1) }
    }
    const [report, realtime] = await Promise.all([
      getReport(range, q.compare === '1' ? previous : null, q.refresh === '1'),
      getRealtimeUsers(),
    ])
    return json({ ...report, realtime, property: process.env.GA4_PROPERTY_ID })
  })
