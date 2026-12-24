import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE } from '@/lib/server/session-cookie'

/** Fast redirect only. Sessions are verified against the database in the layout, pages and APIs. */
export function proxy(request: NextRequest) {
  if (!request.cookies.has(SESSION_COOKIE)) return NextResponse.redirect(new URL('/admin-login', request.url))
  return NextResponse.next()
}

export const config = { matcher: ['/admin', '/admin/:path*'] }
