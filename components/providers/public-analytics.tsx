'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { GoogleAnalytics } from '@next/third-parties/google'
import { trackEvent } from '@/lib/analytics/track-event'

const ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export function PublicAnalytics() {
  const pathname = usePathname()
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/')
  // Set during render so it applies before GA sees the history change.
  if (ID && typeof window !== 'undefined') (window as unknown as Record<string, boolean>)[`ga-disable-${ID}`] = isAdmin

  useEffect(() => {
    if (isAdmin) return
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element).closest?.('a[href]')?.getAttribute('href')
      if (!href) return
      const slug = pathname.startsWith('/courses/') ? pathname.split('/')[2] : undefined
      const params = { button_location: pathname, ...(slug && { course_slug: slug }) }
      if (href.startsWith('tel:')) trackEvent('phone_click', params)
      else if (/wa\.me|whatsapp/i.test(href)) trackEvent('whatsapp_click', params)
      else if (slug && href.endsWith('#enquiry')) trackEvent('course_cta_click', params)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [pathname, isAdmin])

  return ID && !isAdmin ? <GoogleAnalytics gaId={ID} /> : null
}
