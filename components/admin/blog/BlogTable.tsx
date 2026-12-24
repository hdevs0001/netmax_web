'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { useAdminContext } from '@/components/admin/AdminShell'
import { formatDate } from '@/lib/blog/content'
import { api, buttonClass, fieldClass, primaryClass } from './api'
import { ConfirmDelete, StatusBadge, useToast } from './feedback'

interface Row {
  id: string
  title: string
  category: string
  authorName: string
  status: 'DRAFT' | 'PUBLISHED'
  version: number
  updatedAt: string
}
interface Result {
  posts: Row[]
  total: number
  pages: number
  categories: string[]
}

export function BlogTable() {
  const { searchQuery } = useAdminContext()
  const [local, setLocal] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<Result | null>(null)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)
  const [busy, setBusy] = useState<string | null>(null)
  const [doomed, setDoomed] = useState<Row | null>(null)
  const { notify, node } = useToast()
  const q = local.trim() || searchQuery.trim()

  useEffect(() => setPage(1), [q, status, category])

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams({ q, status, category, page: String(page) })
      api<Result>(`/api/admin/blog?${params}`, 'GET', undefined, controller.signal)
        .then((result) => {
          setData(result)
          setError('')
          if (page > result.pages) setPage(result.pages)
        })
        .catch((e) => !controller.signal.aborted && setError(e.message))
    }, 250)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [q, status, category, page, reload])

  const act = useCallback(
    async (id: string, run: () => Promise<unknown>, done: string) => {
      setBusy(id)
      try {
        await run()
        notify(done)
      } catch (e) {
        notify((e as Error).message, true)
      }
      setBusy(null)
      setReload((n) => n + 1)
    },
    [notify],
  )

  return (
    <div className="space-y-4 pt-5">
      <div className="flex flex-wrap items-center gap-2">
        <input type="search" value={local} onChange={(e) => setLocal(e.target.value)} placeholder="Search title, author, tag" aria-label="Search articles" maxLength={100} className={`${fieldClass} sm:!w-72`} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={`${fieldClass} !w-auto`}>
          <option value="">All statuses</option>
          <option value="DRAFT">Drafts</option>
          <option value="PUBLISHED">Published</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category" className={`${fieldClass} !w-auto`}>
          <option value="">All categories</option>
          {data?.categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <Link href="/admin/blog/new" className={`${primaryClass} ml-auto`}>Create article</Link>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-700 px-4 py-3 text-sm text-white">
          {error} <button type="button" className="underline" onClick={() => setReload((n) => n + 1)}>Try again</button>
        </p>
      )}

      <div className="overflow-x-auto rounded-2xl border border-[var(--admin-border)]">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[var(--admin-surface)] text-[var(--admin-muted)]">
            <tr>{['Title', 'Status', 'Category', 'Updated', 'Actions'].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {data?.posts.map((post) => (
              <tr key={post.id} className="border-t border-[var(--admin-border)] align-top">
                <td className="px-4 py-3">
                  <Link href={`/admin/blog/${post.id}/edit`} className="font-semibold hover:underline">{post.title}</Link>
                  <p className="text-xs text-[var(--admin-muted)]">{post.authorName}</p>
                </td>
                <td className="px-4 py-3"><StatusBadge status={post.status} /></td>
                <td className="px-4 py-3">{post.category || 'None'}</td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(post.updatedAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    <Link href={`/admin/blog/${post.id}/edit`} className="underline">Edit</Link>
                    <Link href={`/admin/blog/${post.id}/preview`} className="underline">Preview</Link>
                    <button type="button" disabled={busy === post.id} className="underline disabled:opacity-50"
                      onClick={() => {
                        const action = post.status === 'PUBLISHED' ? 'unpublish' : 'publish'
                        act(post.id, () => api(`/api/admin/blog/${post.id}/status`, 'POST', { action, version: post.version }), action === 'publish' ? 'Published' : 'Unpublished')
                      }}>
                      {post.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button type="button" disabled={busy === post.id} className="text-red-600 underline disabled:opacity-50" onClick={() => setDoomed(post)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {!data?.posts.length && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-[var(--admin-muted)]">
                {!data ? (error ? 'Articles could not be loaded.' : 'Loading articles…') : q || status || category ? 'No articles match these filters.' : 'No articles yet. Create your first article.'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {data && data.pages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <button type="button" className={buttonClass} disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {data.pages} ({data.total} articles)</span>
          <button type="button" className={buttonClass} disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}

      <ConfirmDelete title={doomed?.title ?? null} onCancel={() => setDoomed(null)}
        onConfirm={() => {
          const target = doomed!
          setDoomed(null)
          act(target.id, () => api(`/api/admin/blog/${target.id}`, 'DELETE'), 'Article deleted')
        }} />
      {node}
    </div>
  )
}
