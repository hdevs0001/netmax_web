import 'server-only'
import { createHash } from 'node:crypto'
import { db } from './db'

const WINDOW_MS = 10 * 60_000
const LIMIT = 10 // per IP per window; a campus network can share one IP


export async function overLimit(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const key = `lead:${createHash('sha256').update(ip).digest('hex')}`
  const now = new Date()
  await db().loginAttempt.deleteMany({
    where: { key, windowStart: { lt: new Date(now.getTime() - WINDOW_MS) } },
  })
  const { count } = await db().loginAttempt.upsert({
    where: { key },
    create: { key, count: 1, windowStart: now },
    update: { count: { increment: 1 } },
  })
  return count > LIMIT
}
