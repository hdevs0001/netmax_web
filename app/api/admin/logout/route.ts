import { destroySession } from '@/lib/server/auth'
import { adminRoute, json } from '@/lib/server/http'

export const POST = (req: Request) =>
  adminRoute(req, async () => {
    await destroySession()
    return json({ ok: true })
  })
