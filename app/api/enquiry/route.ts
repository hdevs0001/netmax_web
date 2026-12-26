import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getCourseBySlug } from '@/data/courses'
import { normalisePhone } from '@/lib/lead'
import { db } from '@/lib/server/db'
import { overLimit } from '@/lib/server/lead-limit'

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(/^[0-9+\-\s]{10,15}$/),
  email: z.string().trim().email().max(200).optional().or(z.literal('')),
  course: z.string().trim().min(1).max(100),
  message: z.string().trim().max(1000).optional(),
  courseSlug: z.string().trim().max(120).optional(),
})

export async function POST(req: Request) {
  const json = await req.json().catch(() => null)
  // Honeypot: tell bots it worked and drop the data.
  if (json?.company) return NextResponse.json({ ok: true })
  const parsed = schema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Please check the form fields.' }, { status: 400 })
  }
  const { name, phone, email = '', course, message = '', courseSlug = '' } = parsed.data
  try {
    if (await overLimit(req))
      return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 })
    await db().lead.create({
      data: {
        name,
        phone: normalisePhone(phone),
        email,
        message,
        courseName: course,
        courseSlug: getCourseBySlug(courseSlug) ? courseSlug : '',
        intent: 'enquiry',
        source: 'enquiry-form',
      },
    })
  } catch (error) {
    console.error('Enquiry not saved', error)
    return NextResponse.json({ ok: false, error: 'We could not save your enquiry.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
