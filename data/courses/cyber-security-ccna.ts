import { blankCourse } from '@/data/courses/_template'
import type { Course } from '@/types/course'

// DRAFT STUB: only what the homepage card already states.
// TODO meta (title, description), hero, facts, overview, whatYouLearn, includes, syllabus, tools
// TODO features, whyChoose, whoIsFor, outcomes, careerAssistance, certification, description, faqs
// TODO gallery, related, downloads
export const cyberSecurityCcna = {
  ...blankCourse,
  slug: 'cyber-security-training-course-in-chandigarh',
  status: 'draft',
  meta: { title: 'Cyber Security with CCNA | Netmax', description: 'From CCNA, Linux and Windows Server to ethical hacking.' },
  card: {
    category: 'Cloud & Security',
    title: 'Cyber Security with CCNA',
    durationLabel: '6 Months',
    modulesLabel: '25 Modules',
    modeLabel: 'Offline/Online',
    blurb: 'From CCNA, Linux and Windows Server to ethical hacking.',
    image: '/images/course-cloud.png',
    imagePosition: '20% 60%',
    rating: 4.8,
  },
  hero: { ...blankCourse.hero, eyebrow: 'Cloud & Security · Chandigarh', h1: 'Cyber Security with CCNA', intro: 'From CCNA, Linux and Windows Server to ethical hacking.' },
} satisfies Course
