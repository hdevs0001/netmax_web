/**
 * Blank course. Copy this file to data/courses/<name>.ts, rename the export, fill it in,
 * then register it in data/courses.ts. See docs/ADD_A_COURSE.md.
 *
 * A section whose data is empty or missing is not rendered and drops out of the section nav.
 */
import type { Course } from '@/types/course'

export const blankCourse = {
  slug: '', // the ORIGINAL netmaxtech.com slug, no slashes
  status: 'draft', // 'published' once the content is confirmed
  meta: {
    title: '', // <title>
    description: '', // meta description
    // ogImage: '/courses/<slug>/og.png',
    // timeRequired: 'P6M', // ISO 8601 duration
  },
  card: {
    category: 'Development', // 'AI & Data' | 'Development' | 'Cloud & Security' | 'Marketing'
    title: '',
    durationLabel: '',
    modulesLabel: '',
    modeLabel: '',
    blurb: '',
    image: '/placeholder.svg',
    rating: 4.8,
  },
  hero: {
    eyebrow: '',
    h1: '',
    accent: '', // words inside h1 to colour
    intro: '',
    rating: { score: 4.8, count: 0 }, // count 0 hides the count
    rotatingRoles: [],
    floatingChips: [], // max 6 are shown
  },
  facts: [], // { icon: 'clock', value: '6 months', label: '1.5 hours/day class' }
  overview: { heading: '', paragraphs: [] }, // optional: demand: { heading, paragraphs }
  whatYouLearn: [],
  includes: [],
  syllabus: { groups: [] }, // { title, modules: [{ title, topics: [] }] }
  tools: { groups: [] }, // { label, items: [{ name, icon }] }; icon keys: components/course/icon-map.ts
  features: [],
  whyChoose: { heading: '', items: [] }, // { icon, title, text }
  whoIsFor: { heading: '', items: [], trial: { heading: '', text: '' } }, // items: { icon, label, text }
  // outcomes: { heading: '', abilities: [{ title: '', text: '' }], roles: [], rolesNote: '' },
  // careerAssistance: { heading: '', items: [] },
  // certification: { heading: '', benefits: [{ title: '', text: '' }], image: '/courses/<slug>/certificate.png' },
  // description: { heading: '', paragraphs: [] },
  faqs: [], // { category, question, answer }
  // gallery: [{ src: '/courses/<slug>/photo-1.jpg', alt: '' }],
  // projects: [{ title: '', text: '', stack: [] }],
  // fees: [{ label: '', price: '', note: '' }],
  // mentors: [{ name: '', role: '', bio: '', photo: '' }],
  related: [], // slugs; only published ones are shown
  downloads: {}, // { syllabusPdf: '/downloads/x.pdf', interviewQuestionsPdf: '/downloads/y.pdf' }
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
