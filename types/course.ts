import type { CourseIcon, ToolIcon } from '@/components/course/icon-map'

export type CourseCategory = 'AI & Data' | 'Development' | 'Cloud & Security' | 'Marketing'

export interface Course {
  /** Equals the ORIGINAL netmaxtech.com slug. */
  slug: string
  /** draft => notFound() in production + noindex. */
  status: 'published' | 'draft'
  meta: {
    title: string
    description: string
    ogImage?: string
    /** ISO 8601 duration for JSON-LD, e.g. "P6M". */
    timeRequired?: string
  }
  card: {
    category: CourseCategory
    title: string
    durationLabel: string
    modulesLabel: string
    modeLabel: string
    blurb: string
    image: string
    imagePosition?: string
    rating: number
  }
  hero: {
    eyebrow: string
    h1: string
    accent?: string
    intro: string
    rating: { score: number; count: number }
    rotatingRoles?: string[]
    floatingChips?: string[]
  }
  facts: { icon: CourseIcon; value: string; label: string }[]
  overview: { heading: string; paragraphs: string[]; demand?: { heading: string; paragraphs: string[] } }
  whatYouLearn: string[]
  includes: string[]
  syllabus: { groups: { title: string; modules: { title: string; topics: string[]; reviewNote?: string }[] }[] }
  tools: {
    intro?: string
    groups: { label: string; items: { name: string; icon: ToolIcon }[] }[]
    highlights?: { title: string; text: string }[]
  }
  features: string[]
  whyChoose: { heading: string; items: { icon: CourseIcon; title: string; text: string }[] }
  whoIsFor: {
    heading: string
    items: { icon: CourseIcon; label: string; text: string }[]
    trial: { heading: string; text: string }
  }
  outcomes?: { heading: string; abilities: { title: string; text: string }[]; roles: string[]; rolesNote?: string }
  careerAssistance?: { heading: string; items: string[] }
  certification?: { heading: string; benefits: { title: string; text: string }[]; image?: string }
  description?: { heading: string; paragraphs: string[] }
  faqs: { category: string; question: string; answer: string }[]
  gallery?: { src: string; alt: string }[]
  projects?: { title: string; text: string; stack: string[] }[]
  fees?: { label: string; price: string; note?: string }[]
  mentors?: { name: string; role: string; bio: string; photo: string }[]
  related: string[]
  downloads: { syllabusPdf?: string; interviewQuestionsPdf?: string }
  contact: { phone: string; callLabel: string }
}

/** What a course card needs. Small enough to send to client components. */
export type CourseSummary = Course['card'] & { slug: string; href: string }
