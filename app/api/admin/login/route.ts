import { createHash, randomBytes } from 'node:crypto'
import { cookies } from 'next/headers'
import { loginInput } from '@/lib/blog/schema'
import { db } from '@/lib/server/db'
import { assertSameOrigin, handle, HttpError, json, readBody } from '@/lib/server/http'
import { hashPassword, verifyPassword } from '@/lib/server/password'
import { allowLogin, clearLogin } from '@/lib/server/rate-limit'

let decoy: Promise<string> | undefined
const challengeCookie = 'netmax_admin_mfa_challenge'
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
}

export const POST = (req: Request) =>
  handle(async () => {
    assertSameOrigin(req)
    const { email, password } = await readBody(req, loginInput)
    const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
    if (!(await allowLogin(email, ip))) throw new HttpError(429, 'Too many attempts. Try again in 15 minutes.')
    const user = await db().adminUser.findUnique({ where: { email } })
    const ok = await verifyPassword(password, user?.passwordHash ?? (await (decoy ??= hashPassword('decoy'))))
    if (!user || !ok) throw new HttpError(401, 'Email or password is incorrect')
    await clearLogin(email, ip)

    // Password success creates only a five-minute, single-purpose MFA challenge—not a session.
    const token = randomBytes(32).toString('base64url')
    const expiresAt = new Date(Date.now() + 5 * 60_000)
    await db().mfaChallenge.deleteMany({ where: { OR: [{ expiresAt: { lt: new Date() } }, { userId: user.id }] } })
    const challenge = await db().mfaChallenge.create({
      data: { userId: user.id, tokenHash: createHash('sha256').update(token).digest('hex'),
        purpose: user.mfaEnabled ? 'LOGIN' : 'ENROLL', expiresAt },
    })
    ;(await cookies()).set(challengeCookie, token, { ...cookieOptions, expires: challenge.expiresAt })
    return json({ requiresMfa: true, enrollmentRequired: challenge.purpose === 'ENROLL' })
  })
