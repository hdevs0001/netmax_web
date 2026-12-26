import { randomUUID } from 'node:crypto'
import { describeError, diagnoseGoogle } from '@/lib/server/analytics'
import { db } from '@/lib/server/db'
import { adminRoute, json } from '@/lib/server/http'

export const GET = (req: Request) =>
  adminRoute(req, async () => {
    let cache: unknown = 'ok'
    const cacheKey = `diagnostic:${randomUUID()}`
    try {
      const now = new Date()
      await db().analyticsCache.create({ data: { cacheKey, payload: { ok: true }, fetchedAt: now, expiresAt: now } })
      if (!(await db().analyticsCache.findUnique({ where: { cacheKey } }))) throw new Error('Cache row not found after write')
      await db().analyticsCache.delete({ where: { cacheKey } })
    } catch (error) {
      console.error('Analytics cache diagnostic failed', error)
      cache = { hint: 'Run pnpm db:migrate and check DATABASE_URL.', code: describeError(error).code }
    }
    return json({ cache, ...(await diagnoseGoogle()) })
  })
