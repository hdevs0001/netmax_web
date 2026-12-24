import 'server-only'
import { getPublishedCourses } from '@/data/courses'

export const courseOptions = () =>
  getPublishedCourses()
    .map((c) => ({ slug: c.slug, title: c.card.title }))
    .sort((a, b) => a.title.localeCompare(b.title))
