/** Lets any CTA on a course page open the lead card or the enquiry modal. */
export const LEAD_EVENT = 'netmax:lead'
export const ENROLL_EVENT = 'netmax:enroll'

export const openLead = () => window.dispatchEvent(new Event(LEAD_EVENT))
export const openEnroll = () => window.dispatchEvent(new Event(ENROLL_EVENT))
