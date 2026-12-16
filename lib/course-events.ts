/** Lets any CTA on a course page open the lead card or the enquiry modal. */
export const LEAD_EVENT = 'netmax:lead'
export const ENROLL_EVENT = 'netmax:enroll'

/**
 * `onClick={openLead}` passes a click event as the first argument, so anything other than
 * 'interview-questions' means the default syllabus intent.
 */
export const openLead = (intent?: unknown, selection?: string) =>
  window.dispatchEvent(
    new CustomEvent(LEAD_EVENT, {
      detail: { intent: intent === 'interview-questions' ? 'interview-questions' : 'syllabus', ...(selection ? { selection } : {}) },
    }),
  )
export const openEnroll = () => window.dispatchEvent(new Event(ENROLL_EVENT))
