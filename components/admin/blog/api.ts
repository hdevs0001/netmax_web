export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

export async function api<T>(url: string, method = 'GET', body?: unknown, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method,
    signal,
    cache: 'no-store',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new ApiError(response.status, data.error ?? 'Request failed. Check your connection and try again.')
  return data as T
}

export const buttonClass =
  'rounded-full bg-[var(--admin-surface)] px-4 py-2 text-sm font-medium text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)] disabled:opacity-50'
export const primaryClass =
  'rounded-full bg-[var(--admin-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--admin-primary-fg)] disabled:opacity-50'
export const fieldClass =
  'w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3 py-2 text-sm text-[var(--admin-text)]'
