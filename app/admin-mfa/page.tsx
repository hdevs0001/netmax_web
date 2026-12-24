import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getAdmin } from '@/lib/server/auth'
import { MfaForm } from './MfaForm'

export const metadata: Metadata = { title: 'Two-Factor Authentication — Netmax Admin', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AdminMfaPage() {
  if (await getAdmin()) redirect('/admin')
  return (
    <main className="flex min-h-screen items-center justify-center bg-forest-900 px-5 py-10 text-white">
      <MfaForm />
    </main>
  )
}
