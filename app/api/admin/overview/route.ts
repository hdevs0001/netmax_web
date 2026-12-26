import { courses, getPublishedCourses } from '@/data/courses'
import { db } from '@/lib/server/db'
import { adminRoute, json } from '@/lib/server/http'

export const GET = (req: Request) =>
  adminRoute(req, async () => {
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 86_400_000)
    const drives = db().placementDrive
    const [upcoming, ongoing, completed, total, week] = await Promise.all([
      drives.count({ where: { cancelled: false, startAt: { gt: now } } }),
      drives.count({ where: { cancelled: false, startAt: { lte: now }, endAt: { gte: now } } }),
      drives.count({ where: { cancelled: false, endAt: { lt: now } } }),
      db().lead.count(),
      db().lead.count({ where: { createdAt: { gte: weekAgo } } }),
    ])
    const categories: Record<string, number> = {}
    for (const c of courses) {
      const key = c.card.category
      categories[key] = (categories[key] ?? 0) + 1
    }
    const published = getPublishedCourses().length
    return json({
      courses: { total: courses.length, published, draft: courses.length - published, categories },
      drives: { upcoming, ongoing, completed },
      leads: { total, week },
    })
  })
