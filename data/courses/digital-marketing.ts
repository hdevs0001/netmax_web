import { blankCourse } from '@/data/courses/_template'
import type { Course } from '@/types/course'

// DRAFT STUB: only what the homepage card already states.
// TODO meta (title, description), hero, facts, overview, whatYouLearn, includes, syllabus, tools
// TODO features, whyChoose, whoIsFor, outcomes, careerAssistance, certification, description, faqs
// TODO gallery, related, downloads
export const digitalMarketing = {
  ...blankCourse,
  slug: 'digital-marketing-course-chandigarh',
  status: 'draft',
  meta: { title: 'Digital Marketing | Netmax', description: 'The most practical digital marketing training in Chandigarh.' },
  card: {
    category: 'Marketing',
    title: 'Digital Marketing',
    durationLabel: '3 Months',
    modulesLabel: '21 Modules',
    modeLabel: 'High demand',
    blurb: 'The most practical digital marketing training in Chandigarh.',
    image: '/images/course-marketing.png',
    rating: 4.8,
  },
  hero: { ...blankCourse.hero, eyebrow: 'Marketing · Chandigarh', h1: 'Digital Marketing', intro: 'The most practical digital marketing training in Chandigarh.' },
} satisfies Course
