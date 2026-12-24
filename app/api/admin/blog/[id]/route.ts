import { revalidatePath } from 'next/cache'
import { deletePost, getPost, updatePost } from '@/lib/blog/admin'
import { idParam, updateInput } from '@/lib/blog/schema'
import { adminRoute, json, readBody } from '@/lib/server/http'

type Ctx = { params: Promise<{ id: string }> }
const idOf = async ({ params }: Ctx) => idParam.parse((await params).id)

export const GET = (req: Request, ctx: Ctx) => adminRoute(req, async () => json(await getPost(await idOf(ctx))))

export const PATCH = (req: Request, ctx: Ctx) =>
  adminRoute(req, async () => {
    const post = await updatePost(await idOf(ctx), await readBody(req, updateInput))
    revalidatePath('/blog', 'layout')
    return json(post)
  })

export const DELETE = (req: Request, ctx: Ctx) =>
  adminRoute(req, async () => {
    await deletePost(await idOf(ctx))
    revalidatePath('/blog', 'layout')
    return json({ ok: true })
  })
