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
    // --- optional extensions: digital-marketing ---
    tagline?: string
    // --- end optional extensions: digital-marketing ---
    h1: string
    accent?: string
    intro: string | string[]
    rating: { score: number; count: number }
    rotatingRoles?: string[]
    floatingChips?: string[]
  }
  facts: { icon: CourseIcon; value: string; label: string }[]
  overview: {
    heading: string
    paragraphs: string[]
    demand?: {
      heading: string
      paragraphs: string[]
      // --- optional extensions: java ---
      sourceUrl?: string
      // --- end optional extensions: java ---
    }
  }
  whatYouLearn: string[]
  // --- optional extensions: aws-cloud-6-weeks ---
  includes?: string[]
  // --- end optional extensions: aws-cloud-6-weeks ---
  syllabus: { groups: { title: string; modules: { title: string; topics: string[]; reviewNote?: string }[] }[] }
  // --- optional extensions: aws-cloud-6-weeks ---
  tools?: {
    // --- optional extensions: devops ---
    heading?: string
    // --- end optional extensions: devops ---
    intro?: string
    groups: { label: string; items: { name: string; icon: ToolIcon }[] }[]
    highlights?: { title: string; text: string }[]
  }
  // --- end optional extensions: aws-cloud-6-weeks ---
  features: string[]
  whyChoose: { heading: string; subheading?: string; items: { icon: CourseIcon; title: string; text: string }[] }
  whoIsFor: {
    heading: string
    // --- optional extensions: digital-marketing ---
    subheading?: string
    // --- end optional extensions: digital-marketing ---
    items: { icon: CourseIcon; label: string; text: string }[]
    trial: { heading: string; text: string }
  }
  // --- optional extensions: digital-marketing ---
  outcomes?: { heading: string; abilities?: { title: string; text: string }[]; roles: (string | { title: string; salary?: string })[]; rolesNote?: string }
  // --- end optional extensions: digital-marketing ---
  careerAssistance?: { heading: string; items: string[]; text?: string }
  certification?: { heading: string; benefits: { title: string; text: string }[]; image?: string }
  description?: { heading: string; paragraphs: string[] }
  // --- optional extensions: mern-mean ---
  /** "The stack, piece by piece": a stack toggle whose cards share letters. Only differing cards swap. */
  stackBreakdown?: {
    heading: string
    intro: string
    stacks: {
      id: 'mern' | 'mean'
      label: string
      tagline?: string
      cards: { letter: string; name: string; icon: ToolIcon; points: string[] }[]
    }[]
  }
  // --- end optional extensions: mern-mean ---
  /** Lead paragraphs under the FAQ heading. */
  faqIntro?: string[]
  faqs: { category: string; question: string; answer: string }[]
  // --- optional extensions: devops ---
  galleryHeading?: string
  // --- end optional extensions: devops ---
  gallery?: { src: string; alt: string }[]
  // --- optional extensions: digital-marketing ---
  /** Hides the shared, site-wide reviews strip for courses whose source has no real reviews. */
  showReviews?: boolean
  // --- end optional extensions: digital-marketing ---
  projects?: { title: string; text?: string; stack?: string[] }[]
  /** Overrides the default Projects heading and eyebrow. */
  // --- optional extensions: digital-marketing ---
  projectsHeading?: { heading: string; label?: string; accent?: string; intro?: string; closing?: string }
  // --- end optional extensions: digital-marketing ---
  fees?: { label: string; price: string; note?: string }[]
  mentors?: { name: string; role: string; bio: string; photo: string }[]
  usedBy?: { heading: string; names: string[] }
  interviewQuestions?: { level: 'Basics' | 'Intermediate'; question: string; answer: string; code?: string }[]
  related: string[]
  downloads: { syllabusPdf?: string; interviewQuestionsPdf?: string }
  contact: { phone: string; callLabel: string }
}

/** What a course card needs. Small enough to send to client components. */
export type CourseSummary = Course['card'] & { slug: string; href: string }
