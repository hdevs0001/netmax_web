import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { getCourseBySlug } from '@/data/courses'
import { leadSchema } from '@/lib/lead'
import { db } from '@/lib/server/db'

const WINDOW_MS = 10 * 60_000
const LIMIT = 10 // per IP per window; a campus network can share one IP

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status })

async function overLimit(req: Request) {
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

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  // Honeypot: tell bots it worked and drop the data.
  if (body?.company) return NextResponse.json({ ok: true })

  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) return fail('Please check your name and phone number.', 400)

  const { name, phone, courseSlug, intent, source } = parsed.data
  if (!getCourseBySlug(courseSlug)) return fail('Unknown course.', 400)

  try {
    if (await overLimit(req)) return fail('Too many requests. Please try again later.', 429)
    await db().lead.create({ data: { name, phone, courseSlug, intent, source } })
  } catch (error) {
    console.error('Lead not saved', error)
    return fail('We could not save your details. Please try again.', 500)
  }
  return NextResponse.json({ ok: true })
}
