'use client'

import { useState } from 'react'
import { api } from '@/components/admin/blog/api'

export function LoginForm() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const field = 'mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5'
  return (
    <form className="w-full max-w-sm space-y-5" method="post"
      onSubmit={async (e) => {
        e.preventDefault()
        setBusy(true)
        setError('')
        try {
          const result = await api('/api/admin/login', 'POST', Object.fromEntries(new FormData(e.currentTarget))) as {
            requiresMfa: boolean; enrollmentRequired: boolean
          }
          if (result.requiresMfa) {
            window.location.assign(result.enrollmentRequired ? '/admin-mfa?setup=1' : '/admin-mfa')
            return
          }
          throw new Error('The server did not start MFA verification.')
        } catch (err) {
          setError((err as Error).message)
          setBusy(false)
        }
      }}>
      <h1 className="text-h3">Sign in to Netmax Admin</h1>
      <label className="block text-sm">Email<input name="email" type="email" required autoComplete="username" className={field} /></label>
      <label className="block text-sm">Password<input name="password" type="password" required autoComplete="current-password" maxLength={200} className={field} /></label>
      {error && <p role="alert" className="text-sm text-ember-400">{error}</p>}
      <button disabled={busy} className="w-full rounded-full bg-leaf-500 py-3 font-semibold text-forest-900 disabled:opacity-60">{busy ? 'Checking credentials…' : 'Continue securely'}</button>
    </form>
  )
}
