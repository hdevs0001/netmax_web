import { createPost, listPosts } from '@/lib/blog/admin'
import { adminQuery, createInput } from '@/lib/blog/schema'
import { adminRoute, json, readBody } from '@/lib/server/http'

export const GET = (req: Request) =>
  adminRoute(req, async () =>
    json(await listPosts(adminQuery.parse(Object.fromEntries(new URL(req.url).searchParams)))),
  )

export const POST = (req: Request) =>
  adminRoute(req, async () => json(await createPost(await readBody(req, createInput)), 201))
