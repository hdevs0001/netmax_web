import { blankCourse } from '@/data/courses/_template'
import type { Course } from '@/types/course'

// DRAFT STUB: only what the homepage card already states.
// TODO meta (title, description), hero, facts, overview, whatYouLearn, includes, syllabus, tools
// TODO features, whyChoose, whoIsFor, outcomes, careerAssistance, certification, description, faqs
// TODO gallery, related, downloads
export const dataAnalytics = {
  ...blankCourse,
  slug: 'data-analytics-course-in-chandigarh',
  status: 'draft',
  meta: { title: 'Data Analytics | Netmax', description: 'Turn raw data into decisions with Python, SQL and BI tools.' },
  card: {
    category: 'AI & Data',
    title: 'Data Analytics',
    durationLabel: '6 Months',
    modulesLabel: '15 Modules',
    modeLabel: 'High demand',
    blurb: 'Turn raw data into decisions with Python, SQL and BI tools.',
    image: '/images/course-ai.png',
    imagePosition: '80% 40%',
    rating: 4.8,
  },
  hero: { ...blankCourse.hero, eyebrow: 'AI & Data · Chandigarh', h1: 'Data Analytics', intro: 'Turn raw data into decisions with Python, SQL and BI tools.' },
} satisfies Course
