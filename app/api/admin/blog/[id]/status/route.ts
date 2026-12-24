import { revalidatePath } from 'next/cache'
import { setStatus } from '@/lib/blog/admin'
import { idParam, statusInput } from '@/lib/blog/schema'
import { adminRoute, json, readBody } from '@/lib/server/http'

export const POST = (req: Request, { params }: { params: Promise<{ id: string }> }) =>
  adminRoute(req, async () => {
    const id = idParam.parse((await params).id)
    const { action, version } = await readBody(req, statusInput)
    const post = await setStatus(id, action, version)
    revalidatePath('/blog', 'layout')
    return json(post)
  })
