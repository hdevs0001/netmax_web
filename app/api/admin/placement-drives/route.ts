import { z } from 'zod'
import { db } from '@/lib/server/db'
import { driveInput } from '@/lib/server/drives'
import { adminRoute, json, readBody } from '@/lib/server/http'

const day = z.iso.date().optional()

/** ?from=YYYY-MM-DD&to=YYYY-MM-DD (India time, inclusive) */
export const GET = (req: Request) =>
  adminRoute(req, async () => {
    const q = new URL(req.url).searchParams
    const from = day.parse(q.get('from') ?? undefined)
    const to = day.parse(q.get('to') ?? undefined)
    return json(
      await db().placementDrive.findMany({
        where: {
          endAt: from ? { gte: new Date(`${from}T00:00:00+05:30`) } : undefined,
          startAt: to ? { lte: new Date(`${to}T23:59:59.999+05:30`) } : undefined,
        },
        orderBy: { startAt: 'asc' },
        take: 500,
      }),
    )
  })

export const POST = (req: Request) =>
  adminRoute(req, async () =>
    json(await db().placementDrive.create({ data: await readBody(req, driveInput) }), 201),
  )
