import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getAdmin } from '@/lib/server/auth'
import { LoginForm } from './LoginForm'

export const metadata: Metadata = { title: 'Sign in — Netmax Admin', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AdminLoginPage() {
  if (await getAdmin()) redirect('/admin')
  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-forest-900 px-5 text-white">
      <LoginForm />
    </main>
  )
}
