import { blankCourse } from '@/data/courses/_template'
import type { Course } from '@/types/course'

// DRAFT STUB: only what the homepage card already states.
// TODO meta (title, description), hero, facts, overview, whatYouLearn, includes, syllabus, tools
// TODO features, whyChoose, whoIsFor, outcomes, careerAssistance, certification, description, faqs
// TODO gallery, related, downloads
export const devops = {
  ...blankCourse,
  slug: 'devops-certification-training-course-in-chandigarh',
  status: 'draft',
  meta: { title: 'DevOps | Netmax', description: 'AWS, CI/CD, Docker and Kubernetes, with certification prep.' },
  card: {
    category: 'Cloud & Security',
    title: 'DevOps',
    durationLabel: '6 Months',
    modulesLabel: '25 Modules',
    modeLabel: 'High demand',
    blurb: 'AWS, CI/CD, Docker and Kubernetes, with certification prep.',
    image: '/images/course-cloud.png',
    rating: 4.8,
  },
  hero: { ...blankCourse.hero, eyebrow: 'Cloud & Security · Chandigarh', h1: 'DevOps', intro: 'AWS, CI/CD, Docker and Kubernetes, with certification prep.' },
} satisfies Course
