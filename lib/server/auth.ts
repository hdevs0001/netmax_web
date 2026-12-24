import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { db } from './db'
import { SESSION_COOKIE } from './session-cookie'

const SESSION_HOURS = 12
const sha256 = (value: string) => createHash('sha256').update(value).digest('hex')
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString('base64url')
  const expiresAt = new Date(Date.now() + SESSION_HOURS * 3600_000)
  await db().adminSession.deleteMany({ where: { expiresAt: { lt: new Date() } } })
  await db().adminSession.create({ data: { userId, expiresAt, tokenHash: sha256(token) } })
  ;(await cookies()).set(SESSION_COOKIE, token, { ...cookieOptions, expires: expiresAt })
}

export async function destroySession() {
  const jar = await cookies()
  const token = jar.get(SESSION_COOKIE)?.value
  if (token) await db().adminSession.deleteMany({ where: { tokenHash: sha256(token) } })
  jar.set(SESSION_COOKIE, '', { ...cookieOptions, maxAge: 0 })
}

export const getAdmin = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return null
  const session = await db().adminSession.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: { select: { id: true, email: true, name: true, mfaEnabled: true } } },
  })
  // A session created before MFA was introduced must never remain an authenticated admin session.
  return session && session.expiresAt > new Date() && session.user.mfaEnabled
    ? { id: session.user.id, email: session.user.email, name: session.user.name }
    : null
})

/** For server components. API routes use `adminRoute` instead. */
export async function requireAdminPage() {
  const admin = await getAdmin()
  if (!admin) redirect('/admin-login')
  return admin
}
