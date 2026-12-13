import { NextResponse } from 'next/server'
import { leadSchema } from '@/lib/lead'

export async function POST(req: Request) {
  const json = await req.json().catch(() => null)
  // Honeypot: tell bots it worked and drop the data.
  if (json?.company) return NextResponse.json({ ok: true })

  const parsed = leadSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Please check your name and phone number.' }, { status: 400 })
  }

  // TODO: send to email/CRM/Google Sheet. Until this is wired up, leads are NOT stored anywhere.

  return NextResponse.json({ ok: true })
}
