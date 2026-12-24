import { getPublishedPost } from '@/lib/blog/queries'
import { handle, HttpError, json } from '@/lib/server/http'

export const GET = (_req: Request, { params }: { params: Promise<{ slug: string }> }) =>
  handle(async () => {
    const post = await getPublishedPost((await params).slug.slice(0, 120))
    if (!post) throw new HttpError(404, 'Article not found')
    const { id: _id, ...data } = post
    return json(data)
  })
