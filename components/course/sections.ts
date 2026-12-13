import type { Course } from '@/types/course'

/** The section-nav items, limited to the sections this course actually has data for. */
export function getSections(c: Course) {
  const all: [string, string, unknown][] = [
    ['overview', 'Overview', c.overview.paragraphs.length],
    ['learn', "What you'll learn", c.whatYouLearn.length || c.includes.length],
    ['syllabus', 'Syllabus', c.syllabus.groups.length],
    ['tools', 'Tools', c.tools.groups.length],
    ['features', 'Features', c.features.length],
    ['why', 'Why Netmax', c.whyChoose.items.length],
    ['audience', "Who it's for", c.whoIsFor.items.length],
    ['career', 'Career', c.outcomes?.abilities.length || c.careerAssistance?.items.length],
    ['projects', 'Projects', c.projects?.length],
    ['mentors', 'Mentors', c.mentors?.length],
    ['fees', 'Fees', c.fees?.length],
    ['certification', 'Certification', c.certification?.benefits.length],
    ['reviews', 'Reviews', true],
    ['faqs', 'FAQs', c.faqs.length],
  ]
  return all.filter(([, , has]) => has).map(([id, label]) => ({ id, label }))
}
