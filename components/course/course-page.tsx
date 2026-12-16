import { EnrollModal } from '@/components/course/enroll-modal'
import { DataScienceDetailsSections } from '@/components/course/data-science-details'
import { CourseHero } from '@/components/course/hero'
import { Lab } from '@/components/course/lab'
import * as Below from '@/components/course/lazy'
import { LeadCard } from '@/components/course/lead-card'
import { IndustrialTrainingEnrollment, IndustrialTrainingSections } from '@/components/course/industrial-training-sections'
import { LeadDock } from '@/components/course/lead-dock'
import { Learn } from '@/components/course/learn'
import { Overview } from '@/components/course/overview'
import { SectionNav } from '@/components/course/section-nav'
import { getSections } from '@/components/course/sections'
import { StackBreakdown } from '@/components/course/stack-breakdown'
import { Syllabus } from '@/components/course/syllabus'
import { Tools } from '@/components/course/tools'
import { ContactProgress } from '@/components/contact/contact-interactions'
import { SiteHeader } from '@/components/header/site-header'
import { LogoStrip } from '@/components/sections/logo-strip'
import { Reviews } from '@/components/sections/reviews'
import { SiteFooter } from '@/components/sections/site-footer'
import { getCourseBySlug, getRelated, toSummary } from '@/data/courses'
import type { Course } from '@/types/course'

export function CoursePage({ course }: { course: Course }) {
  const title = course.card.title
  const phone = course.contact.phone
  const lead = { courseSlug: course.slug, downloads: course.downloads, contact: course.contact, ...(course.industrialTraining ? { requestOnly: true, requestLabel: 'Request Programme Details' } : {}) }
  const industrialCatalog = course.industrialTraining?.courseCatalog?.map(getCourseBySlug).filter((item): item is Course => !!item && item.status === 'published').map(toSummary) ?? []
  // reviewNote is a developer note: strip it so it never reaches the browser.
  const groups = course.syllabus.groups.map((g) => ({
    title: g.title,
    modules: g.modules.map(({ title, topics }) => ({ title, topics })),
  }))

  return (
    <>
      <ContactProgress />
      <SiteHeader />
      <SectionNav items={getSections(course)} />
      <main id="main">
        <div className="relative lg:[&_[data-shell]]:pr-[440px]">
          <CourseHero title={title} hero={course.hero} facts={course.facts} />
          <Overview overview={course.overview} />
          {course.industrialTraining && <IndustrialTrainingSections data={course.industrialTraining} who={course.whoIsFor} phone={phone} catalog={industrialCatalog} />}
          <Learn items={course.whatYouLearn} includes={course.includes} heading={course.learnHeading} />
          <StackBreakdown data={course.stackBreakdown} />
          <Syllabus groups={groups} heading={course.syllabusHeading} />
          <Tools tools={course.tools} />
          <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
            <div className="container-x flex h-full justify-end pt-40">
              <aside data-lead-sidebar="" aria-label={course.industrialTraining ? "Programme details" : "Course downloads"} className="pointer-events-auto sticky top-40 mb-12 h-fit w-[360px] [@media(max-height:759px)]:top-24">
                <LeadCard {...lead} />
              </aside>
            </div>
          </div>
        </div>
        {course.dataScienceDetails && <DataScienceDetailsSections data={course.dataScienceDetails} />}
        <div data-theme="dark" className="bg-forest-800 px-5 py-16 md:px-8 lg:hidden">
          <LeadCard {...lead} className="mx-auto max-w-lg" />
        </div>
        <Lab lab={course.lab} />
        <Below.Features items={course.features} heading={course.featuresHeading} />
        <Below.Why why={course.whyChoose} />
        {!course.industrialTraining && <Below.Audience who={course.whoIsFor} phone={phone} />}
        <Below.Outcomes outcomes={course.outcomes} career={course.careerAssistance} />
        <Below.Projects projects={course.projects} heading={course.projectsHeading} />
        <Below.UsedBy usedBy={course.usedBy} />
        <Below.Mentors mentors={course.mentors} />
        <Below.Fees fees={course.fees} />
        <Below.Certification certification={course.certification} />
        {course.industrialTraining && <IndustrialTrainingEnrollment steps={course.industrialTraining.enrollmentSteps} />}
        {course.showReviews !== false && <Reviews />}
        {course.showPlacementLogos !== false && <LogoStrip />}
        <Below.Gallery gallery={course.gallery} heading={course.galleryHeading} />
        <Below.Description description={course.description} />
        <Below.Interview questions={course.interviewQuestions} />
        <Below.Faq faqs={course.faqs} intro={course.faqIntro} heading={course.faqHeading} />
        <Below.Related items={getRelated(course.slug).map(toSummary)} />
        <Below.CourseEnquiry courseSlug={course.slug} courseTitle={title} phone={phone} />
      </main>
      <SiteFooter showCta={false} />
      <div aria-hidden="true" className="h-[4.75rem] bg-forest-900 lg:hidden" />
      <LeadDock {...lead} />
      <EnrollModal courseSlug={course.slug} courseTitle={title} />
    </>
  )
}
