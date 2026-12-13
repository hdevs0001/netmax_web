import { NextResponse } from 'next/server'
import { z } from 'zod'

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
  const parsed = schema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Please check the form fields.' }, { status: 400 })
  }
  // Hook up email/CRM delivery here; for now the validated enquiry is accepted.
  return NextResponse.json({ ok: true })
}
