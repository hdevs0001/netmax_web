import 'server-only'
import { cache } from 'react'
import type { Prisma } from '@/lib/generated/prisma/client'
import { db } from '@/lib/server/db'

export const PAGE_SIZE = 9

/** Every public read goes through this filter, so drafts can never leak. */
const published = { status: 'PUBLISHED' } satisfies Prisma.PostWhereInput

const cardSelect = {
  slug: true, title: true, excerpt: true, coverUrl: true, coverAlt: true, category: true,
  tags: true, authorName: true, publishedAt: true, readingMinutes: true,
} satisfies Prisma.PostSelect
export type PostCard = Prisma.PostGetPayload<{ select: typeof cardSelect }>

const newest = [{ publishedAt: 'desc' }, { id: 'desc' }] satisfies Prisma.PostOrderByWithRelationInput[]

export async function listPublished({ q, category, tag, page }: { q: string; category: string; tag: string; page: number }) {
  const filtered = !!(q || category || tag)
  const featured = filtered
    ? null
    : await db().post.findFirst({ where: { ...published, featured: true }, orderBy: newest, select: { ...cardSelect, id: true } })
  const where: Prisma.PostWhereInput = {
    ...published,
    ...(featured && { id: { not: featured.id } }),
    ...(category && { category }),
    ...(tag && { tags: { has: tag.toLowerCase() } }),
    ...(q && {
      OR: [
        { title: { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } },
        { searchText: { contains: q, mode: 'insensitive' } },
        { tags: { has: q.toLowerCase() } },
      ],
    }),
  }
  const [posts, total] = await Promise.all([
    db().post.findMany({ where, orderBy: newest, select: cardSelect, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    db().post.count({ where }),
  ])
  let lead: PostCard | null = null
  if (featured && page === 1) {
    const { id: _id, ...card } = featured
    lead = card
  }
  return { featured: lead, posts, total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function getTaxonomy() {
  const [categories, rows] = await Promise.all([
    db().post.groupBy({ by: ['category'], where: published, _count: { _all: true }, orderBy: { category: 'asc' } }),
    db().post.findMany({ where: published, select: { tags: true }, orderBy: newest, take: 200 }),
  ])
  const counts = new Map<string, number>()
  rows.forEach((r) => r.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
  return {
    categories: categories.filter((c) => c.category).map((c) => ({ name: c.category, count: c._count._all })),
    tags: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 16).map(([name]) => name),
  }
}

export const getPublishedPost = cache((slug: string) =>
  db().post.findFirst({
    where: { ...published, slug },
    select: { ...cardSelect, id: true, content: true, authorRole: true, authorBio: true, updatedAt: true },
  }),
)

export const getRelatedPosts = (post: { id: string; category: string; tags: string[] }) =>
  db().post.findMany({
    where: { ...published, id: { not: post.id }, OR: [{ category: post.category }, { tags: { hasSome: post.tags } }] },
    orderBy: newest,
    select: cardSelect,
    take: 3,
  })
