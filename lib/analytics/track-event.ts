import { sendGAEvent } from '@next/third-parties/google'

type Params = Partial<Record<'course_slug' | 'form_name' | 'intent' | 'source' | 'button_location', string>>

/** Never pass names, phone numbers, emails or anything else a visitor typed. */
export function trackEvent(name: string, params: Params = {}) {
  if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) sendGAEvent('event', name, params)
}
