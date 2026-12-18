/** Course registry. Add a course: create data/courses/<name>.ts and list it here. */
import { cyberSecurity } from '@/data/courses/cyber-security'
import { ccna } from '@/data/courses/ccna'
import { cloudComputing } from '@/data/courses/cloud-computing'
import { dataAnalytics } from '@/data/courses/data-analytics'
import { businessAnalytics } from '@/data/courses/business-analytics'
import { dataStructure } from '@/data/courses/data-structure'
import { mysql } from '@/data/courses/mysql'
import { cCpp } from '@/data/courses/c-cpp'
import { dataScienceMl } from '@/data/courses/data-science-ml'
import { devops } from '@/data/courses/devops'
import { digitalMarketing } from '@/data/courses/digital-marketing'
import { fullStack } from '@/data/courses/full-stack'
import { industrialTraining } from '@/data/courses/industrial-training'
import { generativeAI } from '@/data/courses/generative-ai'
import { promptEngineering } from '@/data/courses/prompt-engineering'
import { agenticAI } from '@/data/courses/agentic-ai'
import { java } from '@/data/courses/java'
import { mernMean } from '@/data/courses/mern-mean'
import { python } from '@/data/courses/python'
import { linux } from '@/data/courses/linux'
import { machineLearningAI } from '@/data/courses/machine-learning-ai'
import { webDesigning } from '@/data/courses/web-designing'
import { php } from '@/data/courses/php'
import { awsCloud6Weeks } from '@/data/courses/aws-cloud-6-weeks'
import type { Course, CourseSummary } from '@/types/course'

/** Order here is the order of the homepage cards. */
export const courses: Course[] = [digitalMarketing, dataScienceMl, dataAnalytics, businessAnalytics, dataStructure, mysql, cCpp, devops, ccna, cloudComputing, awsCloud6Weeks, fullStack, mernMean, python, php, java, webDesigning, cyberSecurity, linux, machineLearningAI, industrialTraining, generativeAI, promptEngineering, agenticAI]

export const getCourseBySlug = (slug: string) => courses.find((c) => c.slug === slug)

export const getPublishedCourses = () => courses.filter((c) => c.status === 'published')

/** Published courses only, in the order the course lists them. */
export const getRelated = (slug: string) =>
  (getCourseBySlug(slug)?.related ?? [])
    .map(getCourseBySlug)
    .filter((c): c is Course => !!c && c.status === 'published' && c.slug !== slug)

/** Drafts have no page here yet, so their cards keep pointing at the live legacy URL. */
export const toSummary = (c: Course): CourseSummary => ({
  ...c.card,
  slug: c.slug,
  href: c.status === 'published' ? `/courses/${c.slug}` : `https://netmaxtech.com/${c.slug}/`,
})
