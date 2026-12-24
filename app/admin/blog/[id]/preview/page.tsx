import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleView } from '@/components/blog/ArticleView'
import type { Node } from '@/lib/blog/content'
import { requireAdminPage } from '@/lib/server/auth'
import { db } from '@/lib/server/db'

export const metadata: Metadata = { title: 'Preview — Netmax Admin' }

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage()
  const post = await db().post.findUnique({ where: { id: (await params).id } })
  if (!post) notFound()
  return (
    <div className="space-y-4 pt-3">
      <Link href={`/admin/blog/${post.id}/edit`} className="text-sm font-semibold underline">Back to editing</Link>
      <div className="rounded-2xl bg-forest-900 px-5 py-10 text-white">
        <ArticleView post={{ ...post, content: post.content as unknown as Node }} />
      </div>
    </div>
  )
}
