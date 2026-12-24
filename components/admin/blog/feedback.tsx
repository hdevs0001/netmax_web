'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { buttonClass } from './api'

export function useToast() {
  const [toast, setToast] = useState<{ message: string; error: boolean } | null>(null)
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), toast.error ? 7000 : 3000)
    return () => window.clearTimeout(timer)
  }, [toast])
  const notify = useCallback((message: string, error = false) => setToast({ message, error }), [])
  const node = (
    <div aria-live="polite" role="status" className="pointer-events-none fixed right-5 bottom-5 z-50 max-w-sm">
      {toast && (
        <p className={`rounded-2xl px-5 py-3 text-sm font-medium ${toast.error ? 'bg-red-700 text-white' : 'bg-[var(--admin-primary-bg)] text-[var(--admin-primary-fg)]'}`}>
          {toast.message}
        </p>
      )}
    </div>
  )
  return { notify, node }
}

export function ConfirmDelete({ title, onConfirm, onCancel }: { title: string | null; onConfirm: () => void; onCancel: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (title !== null) ref.current?.showModal()
    else ref.current?.close()
  }, [title])
  return (
    <dialog ref={ref} onCancel={onCancel} aria-labelledby="delete-title"
      className="m-auto w-[min(26rem,92vw)] rounded-2xl bg-[var(--admin-bg)] p-6 text-[var(--admin-text)] backdrop:bg-black/60">
      <h2 id="delete-title" className="font-display text-lg !font-semibold">Delete this article?</h2>
      <p className="mt-2 text-sm text-[var(--admin-muted)]">“{title}” will be permanently removed. This cannot be undone.</p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" className={buttonClass} onClick={onCancel} autoFocus>Cancel</button>
        <button type="button" className="rounded-full bg-red-700 px-5 py-2 text-sm font-semibold text-white" onClick={onConfirm}>Delete article</button>
      </div>
    </dialog>
  )
}

export function StatusBadge({ status }: { status: 'DRAFT' | 'PUBLISHED' }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold text-[#111] ${status === 'PUBLISHED' ? 'bg-[#9CAD6B]' : 'bg-[#F6D869]'}`}>
      {status === 'PUBLISHED' ? 'Published' : 'Draft'}
    </span>
  )
}
