import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostEditor, type EditablePost } from '@/components/admin/blog/PostEditor'
import { courseOptions } from '@/lib/blog/course-options'
import { requireAdminPage } from '@/lib/server/auth'
import { db } from '@/lib/server/db'

export const metadata: Metadata = { title: 'Edit article — Netmax Admin' }

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdminPage()
  const post = await db().post.findUnique({ where: { id: (await params).id } })
  if (!post) notFound()
  return (
    <PostEditor key={post.id} courses={courseOptions()} defaultAuthor={admin.name}
      post={{ ...post, content: post.content as unknown as EditablePost['content'], publishedAt: post.publishedAt?.toISOString() ?? null }} />
  )
}
