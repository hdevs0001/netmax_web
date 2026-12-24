import 'server-only'
import { createHash } from 'node:crypto'
import { db } from './db'

const WINDOW_MS = 15 * 60_000
const keyFor = (value: string) => createHash('sha256').update(value).digest('hex')

/** Atomic counter stored in Postgres, so limits survive restarts and serverless instances. */
async function hit(scope: string, limit: number) {
  const now = new Date()
  const cutoff = new Date(now.getTime() - WINDOW_MS)
  const rows = await db().$queryRaw<{ count: number }[]>`
    INSERT INTO "LoginAttempt" ("key", "count", "windowStart") VALUES (${keyFor(scope)}, 1, ${now})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "LoginAttempt"."windowStart" < ${cutoff} THEN 1 ELSE "LoginAttempt"."count" + 1 END,
      "windowStart" = CASE WHEN "LoginAttempt"."windowStart" < ${cutoff} THEN ${now} ELSE "LoginAttempt"."windowStart" END
    RETURNING "count"`
  return rows[0].count <= limit
}

export async function allowLogin(email: string, ip: string) {
  if (!(await hit(`ip:${ip}`, 20))) return false
  return (await hit(`pair:${email}:${ip}`, 5)) && (await hit(`email:${email}`, 50))
}

export async function clearLogin(email: string, ip: string) {
  await db().loginAttempt.deleteMany({ where: { key: keyFor(`pair:${email}:${ip}`) } })
}
