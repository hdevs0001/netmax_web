import 'server-only'
import type { Prisma } from '@/lib/generated/prisma/client'
import { db } from '@/lib/server/db'
import { HttpError } from '@/lib/server/http'
import { readingMinutes, slugify, textOf, type Node } from './content'
import type { PostInput } from './schema'

const ADMIN_PAGE_SIZE = 10

function assertPublishable(input: PostInput) {
  const missing: string[] = []
  if (!input.excerpt) missing.push('an excerpt')
  if (!input.category) missing.push('a category')
  if (!textOf(input.content).trim()) missing.push('article text')
  if (input.coverUrl && !input.coverAlt) missing.push('cover alt text')
  const images = (n: Node): boolean =>
    (n.type === 'image' && !String(n.attrs?.alt ?? '').trim()) || (n.content?.some(images) ?? false)
  if (images(input.content)) missing.push('alt text on every image')
  if (missing.length) throw new HttpError(422, `Before publishing, add ${missing.join(', ')}.`)
}

async function uniqueSlug(title: string, id?: string) {
  const base = slugify(title) || 'article'
  for (let n = 1; n <= 50; n++) {
    const slug = n === 1 ? base : `${base}-${n}`
    const taken = await db().post.findFirst({ where: { slug, ...(id && { id: { not: id } }) }, select: { id: true } })
    if (!taken) return slug
  }
  return `${base}-${Date.now().toString(36)}`
}

function toData(input: PostInput) {
  const body = textOf(input.content).replace(/\s+/g, ' ').trim()
  return {
    ...input,
    content: input.content as unknown as Prisma.InputJsonValue,
    searchText: body,
    readingMinutes: readingMinutes(body),
  }
}

export async function createPost(input: PostInput) {
  return db().post.create({ data: { ...toData(input), slug: input.slug || (await uniqueSlug(input.title)) } })
}

export async function getPost(id: string) {
  const post = await db().post.findUnique({ where: { id } })
  if (!post) throw new HttpError(404, 'Article not found')
  return post
}

/** Optimistic locking: a stale tab gets a 409 instead of silently overwriting newer work. */
async function writeVersion(id: string, version: number, data: Prisma.PostUpdateManyMutationInput) {
  const { count } = await db().post.updateMany({ where: { id, version }, data: { ...data, version: { increment: 1 } } })
  if (!count) throw new HttpError(409, 'This article changed in another tab. Reload to get the latest version.')
  return getPost(id)
}

export async function updatePost(id: string, { version, ...input }: PostInput & { version: number }) {
  const current = await getPost(id)
  if (current.status === 'PUBLISHED') assertPublishable(input)
  // A URL that has ever been public only changes when the editor sets it explicitly.
  const slug = input.slug || (current.publishedAt ? current.slug : await uniqueSlug(input.title, id))
  return writeVersion(id, version, { ...toData(input), slug })
}

export async function setStatus(id: string, action: 'publish' | 'unpublish', version: number) {
  const post = await getPost(id)
  if (action === 'publish') {
    assertPublishable({ ...post, content: post.content as unknown as PostInput['content'] })
    return writeVersion(id, version, { status: 'PUBLISHED', publishedAt: post.publishedAt ?? new Date() })
  }
  return writeVersion(id, version, { status: 'DRAFT' })
}

export async function deletePost(id: string) {
  const { count } = await db().post.deleteMany({ where: { id } })
  if (!count) throw new HttpError(404, 'Article not found')
}

export async function listPosts({ q, status, category, page }: { q: string; status: '' | 'DRAFT' | 'PUBLISHED'; category: string; page: number }) {
  const where: Prisma.PostWhereInput = {
    ...(status && { status }),
    ...(category && { category }),
    ...(q && {
      OR: [
        { title: { contains: q, mode: 'insensitive' } },
        { authorName: { contains: q, mode: 'insensitive' } },
        { category: { contains: q, mode: 'insensitive' } },
        { tags: { has: q.toLowerCase() } },
      ],
    }),
  }
  const [posts, total, categories] = await Promise.all([
    db().post.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      skip: (page - 1) * ADMIN_PAGE_SIZE,
      take: ADMIN_PAGE_SIZE,
      select: {
        id: true, slug: true, title: true, excerpt: true, category: true, tags: true, authorName: true,
        status: true, version: true, updatedAt: true,
      },
    }),
    db().post.count({ where }),
    db().post.findMany({ distinct: ['category'], select: { category: true }, orderBy: { category: 'asc' } }),
  ])
  return {
    posts,
    total,
    pages: Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE)),
    categories: categories.map((c) => c.category).filter(Boolean),
  }
}
