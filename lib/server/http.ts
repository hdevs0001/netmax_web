import 'server-only'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getAdmin } from './auth'

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } })

/** Browsers always send Origin on POST/PATCH/DELETE; reject anything that is missing or foreign. */
export function assertSameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  let ok = false
  try {
    const url = new URL(origin ?? '')
    ok =
      url.host === req.headers.get('host') ||
      (!!process.env.SITE_URL && url.origin === new URL(process.env.SITE_URL).origin)
  } catch {}
  if (!ok) throw new HttpError(403, 'Request origin not allowed')
}

export async function readBody<T extends z.ZodType>(req: Request, schema: T): Promise<z.output<T>> {
  if (!req.headers.get('content-type')?.startsWith('application/json'))
    throw new HttpError(415, 'Send JSON')
  const text = await req.text()
  if (text.length > 600_000) throw new HttpError(413, 'Article is too large')
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    throw new HttpError(400, 'Invalid JSON')
  }
  return schema.parse(raw)
}

export async function handle(run: () => Promise<Response>) {
  try {
    return await run()
  } catch (error) {
    if (error instanceof HttpError) return json({ error: error.message }, error.status)
    if (error instanceof z.ZodError) {
      const issue = error.issues[0]
      return json({ error: `${issue.path.join('.') || 'Input'}: ${issue.message}` }, 400)
    }
    if ((error as { code?: string })?.code === 'P2002')
      return json({ error: 'That slug is already in use' }, 409)
    console.error(error)
    return json({ error: 'Something went wrong on the server' }, 500)
  }
}

/** Authentication for every admin endpoint, plus origin checks on writes. */
export const adminRoute = (req: Request, run: () => Promise<Response>) =>
  handle(async () => {
    if (!['GET', 'HEAD'].includes(req.method)) assertSameOrigin(req)
    if (!(await getAdmin())) throw new HttpError(401, 'Sign in again to continue')
    return run()
  })
