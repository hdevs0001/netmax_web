import type { Metadata } from 'next'
import { PostEditor } from '@/components/admin/blog/PostEditor'
import { courseOptions } from '@/lib/blog/course-options'
import { requireAdminPage } from '@/lib/server/auth'

export const metadata: Metadata = { title: 'New article — Netmax Admin' }

export default async function NewArticlePage() {
  const admin = await requireAdminPage()
  return <PostEditor courses={courseOptions()} defaultAuthor={admin.name} />
}
