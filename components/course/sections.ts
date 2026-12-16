import type { Course } from '@/types/course'

/** The section-nav items, limited to the sections this course actually has data for. */
export function getSections(c: Course) {
  const all: [string, string, unknown][] = [
    ['overview', 'Overview', c.overview.paragraphs.length],
    ['flexible', 'Learning options', c.industrialTraining?.learningOptions?.length],
    ['audience', 'Who should join', c.industrialTraining ? c.whoIsFor.items.length : 0],
    ['benefits', 'Benefits', c.industrialTraining?.benefits?.length],
    ['program-options', 'Duration options', c.industrialTraining?.programOptions?.length],
    ['course-catalog', 'Popular courses', c.industrialTraining?.courseCatalog?.length],
    ['training-domains', 'Training domains', c.industrialTraining?.trainingDomains?.length],
    ['future-scope', 'Future scope', c.industrialTraining?.futureScope],
    ['learn', "What you'll learn", c.whatYouLearn.length || c.includes?.length],
    ['stacks', 'Stacks', c.stackBreakdown?.stacks.length],
    ['syllabus', 'Syllabus', c.syllabus.groups.length],
    ['tools', 'Tools', c.tools?.groups.length],
    ['lab', 'Lab', c.lab],
    ['domain-context', 'Data science approach', c.dataScienceDetails?.domainSteps.length],
    ['learn-categories', 'Learning outcomes', c.dataScienceDetails?.learningGroups.length],
    ['tracks', 'Training tracks', c.dataScienceDetails?.tracks.length],
    ['skills', 'Skills', c.dataScienceDetails?.skillGroups.length],
    ['applications', 'Applications', c.dataScienceDetails?.applications.length],
    ['enrollment', 'Enrollment', c.industrialTraining ? 0 : c.dataScienceDetails?.enrollmentSteps.length],
    ['features', 'Features', c.features.length],
    ['why', 'Why Netmax', c.whyChoose.items.length],
    ['audience', "Who it's for", c.industrialTraining ? 0 : c.whoIsFor.items.length],
    ['career', 'Career', c.outcomes?.abilities?.length || c.outcomes?.roles.length || c.careerAssistance?.items.length || c.careerAssistance?.text],
    ['projects', 'Projects', c.projects?.length],
    ['mentors', 'Mentors', c.mentors?.length],
    ['fees', 'Fees', c.fees?.length],
    ['certification', 'Certification', c.certification?.benefits.length],
    ['enrollment', 'How to enrol', c.industrialTraining?.enrollmentSteps?.length],
    ['reviews', 'Reviews', c.showReviews !== false],
    ['interview', 'Interview Qs', c.interviewQuestions?.length],
    ['faqs', 'FAQs', c.faqs.length],
  ]
  return all.filter(([, , has]) => has).map(([id, label]) => ({ id, label }))
}
