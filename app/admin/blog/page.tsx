import type { Metadata } from 'next'
import { BlogTable } from '@/components/admin/blog/BlogTable'

export const metadata: Metadata = { title: 'Blog — Netmax Admin' }

export default function BlogPage() {
  return (
    <section aria-labelledby="page-heading" className="pt-2">
      <h1 id="page-heading" className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold text-[var(--admin-text)]">
        Blog
      </h1>
      <BlogTable />
    </section>
  )
}
