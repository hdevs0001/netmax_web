import { loginInput } from '@/lib/blog/schema'
import { createSession } from '@/lib/server/auth'
import { db } from '@/lib/server/db'
import { assertSameOrigin, handle, HttpError, json, readBody } from '@/lib/server/http'
import { hashPassword, verifyPassword } from '@/lib/server/password'
import { allowLogin, clearLogin } from '@/lib/server/rate-limit'

let decoy: Promise<string> | undefined

export const POST = (req: Request) =>
  handle(async () => {
    assertSameOrigin(req)
    const { email, password } = await readBody(req, loginInput)
    // x-real-ip is set by Vercel; behind another proxy, make sure it overwrites this header.
    const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
    if (!(await allowLogin(email, ip))) throw new HttpError(429, 'Too many attempts. Try again in 15 minutes.')
    const user = await db().adminUser.findUnique({ where: { email } })
    // Hash even for unknown emails so response time does not reveal which accounts exist.
    const ok = await verifyPassword(password, user?.passwordHash ?? (await (decoy ??= hashPassword('decoy'))))
    if (!user || !ok) throw new HttpError(401, 'Email or password is incorrect')
    await clearLogin(email, ip)
    await createSession(user.id)
    return json({ ok: true })
  })
