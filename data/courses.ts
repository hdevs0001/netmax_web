export type CourseCategory = 'AI & Data' | 'Development' | 'Cloud & Security' | 'Marketing'

export const courseFilters = ['All', 'AI & Data', 'Development', 'Cloud & Security', 'Marketing'] as const
export type CourseFilter = (typeof courseFilters)[number]

export type Course = {
  slug: string
  title: string
  category: CourseCategory
  duration: string
  modules: string
  mode: string
  description: string
  image: string
  objectPosition?: string
}

export const courses: Course[] = [
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Marketing',
    duration: '3 Months',
    modules: '21 Modules',
    mode: 'High demand',
    description: 'The most practical digital marketing training in Chandigarh.',
    image: '/images/course-marketing.png',
  },
  {
    slug: 'data-science-ml',
    title: 'Data Science & ML',
    category: 'AI & Data',
    duration: '6 Months',
    modules: '25 Modules',
    mode: 'Offline/Online',
    description: 'Master ML & AI by building 20 projects in 120 days.',
    image: '/images/course-ai.png',
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics',
    category: 'AI & Data',
    duration: '6 Months',
    modules: '15 Modules',
    mode: 'High demand',
    description: 'Turn raw data into decisions with Python, SQL and BI tools.',
    image: '/images/course-ai.png',
    objectPosition: '80% 40%',
  },
  {
    slug: 'devops',
    title: 'DevOps',
    category: 'Cloud & Security',
    duration: '6 Months',
    modules: '25 Modules',
    mode: 'High demand',
    description: 'AWS, CI/CD, Docker and Kubernetes, with certification prep.',
    image: '/images/course-cloud.png',
  },
  {
    slug: 'full-stack',
    title: 'Full Stack Development',
    category: 'Development',
    duration: '6 Months',
    modules: '21 Modules',
    mode: 'High demand',
    description: 'A curriculum built to the latest industry standards.',
    image: '/images/course-dev.png',
  },
  {
    slug: 'cyber-security-ccna',
    title: 'Cyber Security with CCNA',
    category: 'Cloud & Security',
    duration: '6 Months',
    modules: '25 Modules',
    mode: 'Offline/Online',
    description: 'From CCNA, Linux and Windows Server to ethical hacking.',
    image: '/images/course-cloud.png',
    objectPosition: '20% 60%',
  },
]
