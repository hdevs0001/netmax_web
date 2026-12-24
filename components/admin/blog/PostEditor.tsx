'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArticleView } from '@/components/blog/ArticleView'
import { EMPTY_DOC, cloudinaryUrl, readingMinutes, slugify, textOf, type Node } from '@/lib/blog/content'
import { api, buttonClass, fieldClass, primaryClass } from './api'
import { ConfirmDelete, StatusBadge, useToast } from './feedback'
import { RichEditor, type CourseOption } from './RichEditor'
import { uploadImage } from './upload'

export interface EditablePost {
  id: string
  version: number
  status: 'DRAFT' | 'PUBLISHED'
  publishedAt: string | null
  slug: string
  title: string
  excerpt: string
  content: Node
  coverUrl: string | null
  coverAlt: string
  category: string
  tags: string[]
  authorName: string
  authorRole: string
  authorBio: string
  featured: boolean
}

type SaveState = 'saved' | 'unsaved' | 'saving' | 'error' | 'new'
const LABELS: Record<SaveState, string> = { saved: 'All changes saved', unsaved: 'Unsaved changes', saving: 'Saving…', error: 'Not saved', new: 'Add a title to start saving' }

export function PostEditor({ post, courses, defaultAuthor }: { post?: EditablePost; courses: CourseOption[]; defaultAuthor: string }) {
  const router = useRouter()
  const [form, setForm] = useState(() => ({
    title: post?.title ?? '',
    // Blank means "follow the title" until the article has been published.
    slug: post && (post.publishedAt || !post.slug.startsWith(slugify(post.title) || 'article')) ? post.slug : '',
    excerpt: post?.excerpt ?? '',
    content: post?.content ?? EMPTY_DOC,
    coverUrl: post?.coverUrl ?? null,
    coverAlt: post?.coverAlt ?? '',
    category: post?.category ?? '',
    tags: post?.tags.join(', ') ?? '',
    authorName: post?.authorName ?? defaultAuthor,
    authorRole: post?.authorRole ?? '',
    authorBio: post?.authorBio ?? '',
    featured: post?.featured ?? false,
  }))
  const [meta, setMeta] = useState({ id: post?.id, status: post?.status ?? ('DRAFT' as const), publishedAt: post?.publishedAt ?? null, slug: post?.slug ?? '' })
  const [state, setState] = useState<SaveState>(post ? 'saved' : 'new')
  const [preview, setPreview] = useState(false)
  const [busy, setBusy] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [revision, setRevision] = useState(0)
  const { notify, node } = useToast()

  // Refs hold what queued saves need, so they never act on stale values.
  const latest = useRef(form)
  const ids = useRef({ id: post?.id, version: post?.version ?? 0 })
  const counter = useRef({ edited: 0, saved: 0 })
  const queue = useRef<Promise<unknown>>(Promise.resolve())

  const set = useCallback(<K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    latest.current = { ...latest.current, [key]: value }
    counter.current.edited++
    setForm(latest.current)
    setRevision(counter.current.edited)
    setState('unsaved')
  }, [])

  /** Saves and status changes run one at a time so versions never race. */
  const enqueue = <T,>(task: () => Promise<T>) => {
    const next = queue.current.then(task, task)
    queue.current = next.catch(() => {})
    return next
  }

  const apply = (saved: EditablePost) => {
    ids.current = { id: saved.id, version: saved.version }
    setMeta({ id: saved.id, status: saved.status, publishedAt: saved.publishedAt, slug: saved.slug })
  }

  const save = () =>
    enqueue(async () => {
      const revisionSent = counter.current.edited
      if (ids.current.id && revisionSent === counter.current.saved) return true
      const data = latest.current
      if (!data.title.trim() || !data.authorName.trim()) {
        setState(ids.current.id ? 'error' : 'new')
        return false
      }
      setState('saving')
      try {
        const body = { ...data, tags: data.tags.split(',').map((t) => t.trim()).filter(Boolean) }
        const { id, version } = ids.current
        const saved = id
          ? await api<EditablePost>(`/api/admin/blog/${id}`, 'PATCH', { ...body, version })
          : await api<EditablePost>('/api/admin/blog', 'POST', body)
        apply(saved)
        if (!id) window.history.replaceState(null, '', `/admin/blog/${saved.id}/edit`)
        counter.current.saved = revisionSent
        setState(counter.current.edited === revisionSent ? 'saved' : 'unsaved')
        return true
      } catch (e) {
        setState('error')
        notify((e as Error).message, true)
        return false
      }
    })

  // Autosave applies to drafts only: live articles change when the editor chooses "Update".
  useEffect(() => {
    if (!revision || meta.status !== 'DRAFT') return
    const timer = window.setTimeout(save, 1500)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revision, meta.status])

  useEffect(() => {
    if (state === 'saved' || state === 'new') return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [state])

  const changeStatus = async (action: 'publish' | 'unpublish') => {
    setBusy(true)
    if (action === 'unpublish' || (await save())) {
      try {
        const updated = await enqueue(() =>
          api<EditablePost>(`/api/admin/blog/${ids.current.id}/status`, 'POST', { action, version: ids.current.version }),
        )
        apply(updated)
        notify(action === 'publish' ? 'Published' : 'Unpublished')
      } catch (e) {
        notify((e as Error).message, true)
      }
    }
    setBusy(false)
  }

  const remove = async () => {
    setConfirm(false)
    try {
      await enqueue(() => api(`/api/admin/blog/${ids.current.id}`, 'DELETE'))
      counter.current.saved = counter.current.edited
      setState('saved')
      router.push('/admin/blog')
    } catch (e) {
      notify((e as Error).message, true)
    }
  }

  const cover = async (file: File) => {
    setBusy(true)
    try {
      set('coverUrl', (await uploadImage(file)).url)
    } catch (e) {
      notify((e as Error).message, true)
    }
    setBusy(false)
  }

  const field = (key: 'title' | 'slug' | 'category' | 'tags' | 'coverAlt' | 'authorName' | 'authorRole', label: string, max: number, hint?: string) => (
    <label className="block space-y-1 text-sm font-medium">
      <span>{label}</span>
      <input value={form[key]} maxLength={max} onChange={(e) => set(key, e.target.value)} className={fieldClass} />
      {hint && <span className="block text-xs font-normal text-[var(--admin-muted)]">{hint}</span>}
    </label>
  )
  const area = (key: 'excerpt' | 'authorBio', label: string, max: number) => (
    <label className="block space-y-1 text-sm font-medium">
      <span>{label}</span>
      <textarea value={form[key]} maxLength={max} rows={3} onChange={(e) => set(key, e.target.value)} className={fieldClass} />
    </label>
  )

  return (
    <div className="space-y-5 pt-2">
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--admin-border)] pb-4">
        <Link href="/admin/blog" className={buttonClass}>All articles</Link>
        <StatusBadge status={meta.status} />
        <span role="status" className={`text-sm ${state === 'error' ? 'text-red-600' : 'text-[var(--admin-muted)]'}`}>{LABELS[state]}</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" className={buttonClass} aria-pressed={preview} onClick={() => setPreview(!preview)}>{preview ? 'Back to editing' : 'Preview'}</button>
          {meta.status === 'PUBLISHED' ? (
            <>
              <a href={`/blog/${meta.slug}`} target="_blank" rel="noopener" className={buttonClass}>View live</a>
              <button type="button" className={buttonClass} disabled={busy} onClick={() => changeStatus('unpublish')}>Unpublish</button>
              <button type="button" className={primaryClass} disabled={busy || state === 'saved'} onClick={async () => (await save()) && notify('Updated')}>Update article</button>
            </>
          ) : (
            <>
              <button type="button" className={buttonClass} onClick={async () => (await save()) && notify('Draft saved')}>Save draft</button>
              <button type="button" className={primaryClass} disabled={busy} onClick={() => changeStatus('publish')}>Publish</button>
            </>
          )}
          {meta.id && <button type="button" className={`${buttonClass} !text-red-600`} onClick={() => setConfirm(true)}>Delete</button>}
        </div>
      </div>

      {preview && (
        <div className="rounded-2xl bg-forest-900 px-5 py-10 text-white">
          <ArticleView post={{ ...form, tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean), publishedAt: meta.publishedAt, readingMinutes: readingMinutes(textOf(form.content)) }} />
        </div>
      )}
      {/* Kept mounted while previewing so the editor keeps its undo history. */}
      <div hidden={preview} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          {field('title', 'Title', 160)}
          {area('excerpt', 'Excerpt', 320)}
          <RichEditor initial={form.content} courses={courses} onChange={(doc) => set('content', doc)} onError={(m) => notify(m, true)} />
        </div>
        <div className="space-y-4">
          <div className="space-y-2 text-sm font-medium">
            <span>Cover image</span>
            {form.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cloudinaryUrl(form.coverUrl, 600)} alt={form.coverAlt} className="aspect-video w-full rounded-xl object-cover" />
            )}
            <div className="flex gap-2">
              <label className={`${buttonClass} cursor-pointer`}>
                {form.coverUrl ? 'Replace image' : 'Upload image'}
                <input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" disabled={busy}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    if (file) cover(file)
                  }} />
              </label>
              {form.coverUrl && <button type="button" className={buttonClass} onClick={() => set('coverUrl', null)}>Remove</button>}
            </div>
          </div>
          {field('coverAlt', 'Cover alt text', 300)}
          {field('category', 'Category', 50)}
          {field('tags', 'Tags', 250, 'Separate with commas. Up to 8.')}
          {field('slug', 'URL slug', 90, meta.publishedAt ? 'Changing this breaks links that were already shared.' : `Leave blank to use the title. Current: ${meta.slug || 'not set'}`)}
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
            Feature on the blog home
          </label>
          {field('authorName', 'Author name', 80)}
          {field('authorRole', 'Author role', 100)}
          {area('authorBio', 'Author bio', 500)}
        </div>
      </div>
      <ConfirmDelete title={confirm ? form.title : null} onCancel={() => setConfirm(false)} onConfirm={remove} />
      {node}
    </div>
  )
}
