import { getBlogVisits } from '@/lib/server/analytics'
import { adminRoute, json } from '@/lib/server/http'

export const GET = (req: Request) => adminRoute(req, async () => json(await getBlogVisits()))
