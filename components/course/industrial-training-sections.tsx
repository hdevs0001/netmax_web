'use client'

import { Batch, Heading, lightCard, Section } from '@/components/course/shared'
import { Audience } from '@/components/course/audience'
import { CourseCard } from '@/components/sections/course-card'
import { openLead } from '@/lib/course-events'
import type { Course, CourseSummary } from '@/types/course'

type Data = NonNullable<Course['industrialTraining']>

export function IndustrialTrainingSections({
  data,
  who,
  phone,
  catalog,
}: {
  data: Data
  who: Course['whoIsFor']
  phone: string
  catalog: CourseSummary[]
}) {
  return (
    <>
      {!!data.learningOptions?.length && (
        <Section id="flexible" theme="mist">
          <Heading id="flexible" eyebrow="Choose how you learn" title="Flexible Learning Options: 6 Weeks & 6 Months Industrial Training" accent="Flexible Learning Options" />
          <p className="-mt-5 mb-10 max-w-3xl text-lg leading-relaxed text-ink/70">Understanding the diverse needs of students, we offer flexible learning options designed to accommodate different learning styles and schedules.</p>
          <Batch>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {data.learningOptions.map((option) => (
                <li key={option.title} data-batch="" className={lightCard + ' p-6'}>
                  <h3 className="font-display text-xl font-bold text-forest-800">{option.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{option.description}</p>
                </li>
              ))}
            </ul>
          </Batch>
        </Section>
      )}

      <Audience who={who} phone={phone} />

      {!!data.benefits?.length && (
        <Section id="benefits" theme="mist">
          <Heading id="benefits" eyebrow="Practical value" title="What Are the Benefits of Industrial Training in Chandigarh?" accent="Benefits" />
          <p className="-mt-5 mb-10 max-w-3xl text-lg leading-relaxed text-ink/70">Our 6-week and 6-month training programmes provide a platform to bridge the gap between academic learning and professional skills. Training introduces learners to practical work and industry-oriented environments alongside their academic curriculum.</p>
          <Batch>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.benefits.map((item) => (
                <li key={item.title} data-batch="" className={lightCard + ' p-6'}>
                  <h3 className="font-display text-lg font-bold text-forest-800">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.description}</p>
                </li>
              ))}
            </ul>
          </Batch>
        </Section>
      )}

      {!!data.programOptions?.length && (
        <Section id="program-options" theme="dark">
          <Heading id="program-options" dark eyebrow="Select your duration" title="Choose Your Industrial Training Duration" accent="Industrial Training" />
          <div className="grid gap-5 lg:grid-cols-2">
            {data.programOptions.map((option) => (
              <article key={option.id} className="flex h-full flex-col rounded-3xl border border-white/10 bg-forest-700/60 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf-300">{option.durationLabel}</p>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-white md:text-3xl">{option.title}</h3>
                {option.tagline && <p className="mt-2 font-semibold text-leaf-300">{option.tagline}</p>}
                <p className="mt-4 leading-relaxed text-white/75">{option.description}</p>
                {!!option.highlights?.length && (
                  <ul className="mt-6 grid gap-2 text-sm text-white/75">
                    {option.highlights.map((highlight) => <li key={highlight} className="flex gap-2"><span aria-hidden="true" className="text-leaf-300">✓</span><span>{highlight}</span></li>)}
                  </ul>
                )}
                <button type="button" onClick={() => openLead('syllabus', option.title)} className="mt-8 inline-flex min-h-12 w-fit items-center justify-center rounded-full bg-ember-500 px-6 font-bold text-forest-900 transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-300">
                  Enquire Now
                </button>
              </article>
            ))}
          </div>
        </Section>
      )}

      {!!catalog.length && (
        <Section id="course-catalog" theme="mist">
          <Heading id="course-catalog" eyebrow="Choose a technology path" title="Our Popular 6 Weeks and 6 Months Industrial Training Courses" accent="Industrial Training Courses" />
          <p className="-mt-5 mb-10 max-w-3xl text-lg leading-relaxed text-ink/70">Choose a relevant course or technology path. Course descriptions and destinations below come from the published course records.</p>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {catalog.map((course) => <CourseCard key={course.slug} course={course} />)}
          </div>
        </Section>
      )}

      {!!data.trainingDomains?.length && (
        <Section id="training-domains" theme="dark">
          <Heading id="training-domains" dark eyebrow="Explore the options" title="Netmax 6 Months & 6 Weeks Industrial Training Programmes" accent="Industrial Training" />
          <p className="-mt-5 mb-10 max-w-3xl leading-relaxed text-white/70">Our course content is described as covering trends and technologies across a range of disciplines. Learners select a relevant programme; the domains below are not one combined syllabus.</p>
          <Batch>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {data.trainingDomains.map((domain) => (
                <li key={domain.id} data-batch="" className="rounded-3xl border border-white/10 bg-forest-700/60 p-6">
                  <h3 className="font-display text-lg font-bold text-white">{domain.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{domain.description}</p>
                  {!!domain.topics?.length && <ul className="mt-4 flex flex-wrap gap-2">{domain.topics.map((topic) => <li key={topic} className="rounded-full border border-white/10 px-3 py-1 text-xs text-leaf-300">{topic}</li>)}</ul>}
                  {domain.courseSlug && <a href={`/courses/${domain.courseSlug}`} className="mt-5 inline-flex min-h-11 items-center font-semibold text-leaf-300 underline underline-offset-4">Explore course</a>}
                  <button type="button" onClick={() => openLead('syllabus', domain.title)} className="mt-3 inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:border-leaf-300">Enquire about this domain</button>
                </li>
              ))}
            </ul>
          </Batch>
        </Section>
      )}

      {data.futureScope && (
        <Section id="future-scope" theme="light">
          <Heading id="future-scope" eyebrow="Looking ahead" title="What Is the Future Scope of Industrial Training?" accent="Future Scope" />
          <p className="max-w-3xl text-lg leading-relaxed text-ink/75">{data.futureScope}</p>
        </Section>
      )}


    </>
  )
}


export function IndustrialTrainingEnrollment({ steps }: { steps: NonNullable<Course['industrialTraining']>['enrollmentSteps'] }) {
  if (!steps?.length) return null
  return (
    <Section id="enrollment" theme="dark">
      <Heading id="enrollment" dark eyebrow="Getting started" title="How to Enrol in 6 Weeks / 6 Months Industrial Programmes" accent="How to Enrol" />
      <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-3xl border border-white/10 bg-forest-700/60 p-6">
            <span className="flex size-11 items-center justify-center rounded-full bg-leaf-500 font-display text-lg font-extrabold text-forest-900">{index + 1}</span>
            <h3 className="mt-5 font-display text-lg font-bold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
