
'use client'

import { useEffect, useState } from 'react'

type Enrollment = {
  qrDataUrl: string
  manualKey: string
  expiresAt: string
}

type Result = {
  recoveryCodes?: string[]
  enrollmentComplete?: boolean
}

export function MfaForm() {
  const [setup, setSetup] = useState(false)
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null)

  useEffect(() => {
    setSetup(new URLSearchParams(window.location.search).get('setup') === '1')
  }, [])

  useEffect(() => {
    if (!setup) return

    let cancelled = false

    fetch('/api/admin/mfa/enroll', { method: 'POST' })
      .then(async (r) => {
        const data = await r.json()
        if (!r.ok) throw new Error(data.error || 'Unable to start MFA setup')
        if (!cancelled) setEnrollment(data)
      })
      .catch((e) => {
        if (!cancelled) setError(e.message)
      })

    return () => {
      cancelled = true
    }
  }, [setup])

  async function verify(value: string) {
    setBusy(true)
    setError('')

    try {
      const response = await fetch('/api/admin/mfa/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ code: value }),
      })

      const data = await response.json() as Result & { error?: string }

      if (!response.ok) {
        throw new Error(data.error || 'Verification failed')
      }

      if (data.recoveryCodes) {
        setRecoveryCodes(data.recoveryCodes)
      } else {
        window.location.assign('/admin')
      }
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="w-full max-w-md space-y-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-2xl">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf-400">
          NETMAX ADMIN
        </p>

        <h1 className="mt-3 text-2xl font-semibold">
          {recoveryCodes
            ? 'Save your recovery codes'
            : setup
              ? 'Secure your admin account'
              : 'Two-Factor Authentication'}
        </h1>

        <p className="mt-2 text-sm leading-6 text-white/65">
          {recoveryCodes
            ? 'These codes are shown only once. Store them somewhere safe before continuing.'
            : setup
              ? 'Scan this QR code with Google Authenticator, Microsoft Authenticator, 1Password, Authy or another TOTP app, then enter the six-digit code.'
              : 'Open your authenticator application and enter the six-digit verification code. You can also enter a one-time recovery code.'}
        </p>
      </div>

      {recoveryCodes ? (
        <>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-black/25 p-4 font-mono text-sm">
            {recoveryCodes.map((item) => (
              <code key={item}>{item}</code>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              void navigator.clipboard.writeText(recoveryCodes.join('\n'))
            }}
            className="w-full rounded-full border border-white/20 py-3 text-sm"
          >
            Copy recovery codes
          </button>

          <button
            type="button"
            onClick={() => window.location.assign('/admin')}
            className="w-full rounded-full bg-leaf-500 py-3 font-semibold text-forest-900"
          >
            I have saved my codes — continue
          </button>
        </>
      ) : (
        <>
          {setup && enrollment && (
            <div className="space-y-3 rounded-2xl bg-white p-5 text-center text-black">
              <img
                src={enrollment.qrDataUrl}
                alt="Authenticator setup QR code"
                className="mx-auto h-60 w-60"
              />

              <p className="text-xs text-black/60">
                Can’t scan? Enter this setup key manually:
              </p>

              <code className="block break-all text-sm font-semibold">
                {enrollment.manualKey}
              </code>
            </div>
          )}

          {setup && !enrollment && !error && (
            <p className="text-sm text-white/60">
              Preparing secure enrollment…
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              void verify(code)
            }}
            className="space-y-4"
          >
            <label className="block text-sm">
              {setup ? 'Authenticator code' : '6-digit code or recovery code'}

              <input
                value={code}
                onChange={(e) =>
                  setCode(
                    e.target.value.replace(/[^0-9a-zA-Z-]/g, '').slice(0, 64)
                  )
                }
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
                maxLength={64}
                required
                className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-4 text-center font-mono text-xl tracking-[0.3em]"
                placeholder="000000"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm text-ember-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || (setup && !enrollment)}
              className="w-full rounded-full bg-leaf-500 py-3 font-semibold text-forest-900 disabled:opacity-60"
            >
              {busy
                ? 'Verifying…'
                : setup
                  ? 'Verify and enable MFA'
                  : 'Verify and sign in'}
            </button>
          </form>
        </>
      )}
    </section>
  )
}
