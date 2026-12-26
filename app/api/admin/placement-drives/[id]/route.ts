import { db } from '@/lib/server/db'
import { driveId, driveInput } from '@/lib/server/drives'
import { adminRoute, HttpError, json, readBody } from '@/lib/server/http'

type Ctx = { params: Promise<{ id: string }> }

async function existing({ params }: Ctx) {
  const id = driveId.parse((await params).id)
  if (!(await db().placementDrive.findUnique({ where: { id } })))
    throw new HttpError(404, 'Drive not found')
  return { id }
}

export const PATCH = (req: Request, ctx: Ctx) =>
  adminRoute(req, async () => {
    const where = await existing(ctx)
    return json(await db().placementDrive.update({ where, data: await readBody(req, driveInput) }))
  })

export const DELETE = (req: Request, ctx: Ctx) =>
  adminRoute(req, async () => {
    await db().placementDrive.delete({ where: await existing(ctx) })
    return json({ ok: true })
  })
