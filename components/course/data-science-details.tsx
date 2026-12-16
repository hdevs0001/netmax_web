'use client'

import { ArrowRight, BarChart3, BrainCircuit, BriefcaseBusiness, Database, ShieldCheck } from 'lucide-react'
import { Batch, Heading, lightCard, Section } from '@/components/course/shared'
import type { DataScienceDetails } from '@/types/course'

const domainIcons = [BriefcaseBusiness, Database, BrainCircuit, ShieldCheck]

export function DataScienceDetailsSections({ data }: { data: DataScienceDetails }) {
  return (
    <>
      <Section id="domain-context" theme="mist">
        <Heading id="domain-context" eyebrow="How data scientists work" title="Combine Domain Knowledge with AI Skills" accent="Domain Knowledge" />
        <p className="-mt-5 mb-10 max-w-3xl leading-relaxed text-ink/75">Effective data science starts with understanding the question and the context behind the data. Learners explore how to define a problem, prepare imperfect datasets, evaluate models and consider where AI-assisted workflows may help.</p>
        <Batch className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.domainSteps.map((item, index) => {
            const Icon = domainIcons[index] ?? BarChart3
            return <article key={item.title} data-batch="" className={lightCard + ' p-6'}>
              <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-mist-100 text-forest-800"><Icon aria-hidden="true" className="size-6" /></span>
              <h3 className="font-display text-xl font-bold text-forest-800">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.text}</p>
            </article>
          })}
        </Batch>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/65">Examples of domain context include finance, healthcare, logistics and manufacturing. LLM-powered pipelines and advanced AI integrations are exploratory topics; production deployment is not promised.</p>
      </Section>

      <Section id="learn-categories" theme="mist">
        <Heading id="learn-categories" eyebrow="Learning outcomes" title="What Will You Learn in Our Data Science Course?" accent="Data Science" />
        <Batch className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.learningGroups.map((group) => <article key={group.title} data-batch="" className={lightCard + ' p-6'}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl font-bold text-forest-800">{group.title}</h3>
              <span className="shrink-0 rounded-full bg-mist-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-forest-700">{group.level}</span>
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-ink/75">{group.items.map((item) => <li key={item}>• {item}</li>)}</ul>
          </article>)}
        </Batch>
      </Section>

      <Section id="tracks" theme="light">
        <Heading id="tracks" eyebrow="Industrial training options" title="Choose Your Data Science Training Track" accent="Training Track" />
        <p className="-mt-5 mb-10 max-w-3xl leading-relaxed text-ink/75">The source page describes two separate industrial-training formats. Current availability, eligibility, curriculum depth and their relationship to the main course duration must be confirmed with admissions before enrolment.</p>
        <Batch className="grid gap-5 lg:grid-cols-2">
          {data.tracks.map((track, index) => <article key={track.title} data-batch="" className={lightCard + ' overflow-hidden'}>
            <div className={index === 0 ? 'bg-forest-800 p-7 text-white' : 'bg-forest-900 p-7 text-white'}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf-300">Source-described option · availability to confirm</p>
              <p className="mt-3 font-display text-3xl font-extrabold">{track.duration}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{track.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{track.description}</p>
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-700">Intended audience</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{track.audience}</p>
              <ol className="mt-6 space-y-4">
                {track.schedule.map((step) => <li key={step.period} className="border-l-2 border-leaf-500 pl-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-forest-700">{step.period}</p>
                  <h4 className="mt-1 font-semibold text-forest-800">{step.title}</h4>
                  <ul className="mt-2 flex flex-wrap gap-2">{step.topics.map((topic) => <li key={topic} className="rounded-full bg-mist-100 px-3 py-1 text-xs text-forest-800">{topic}</li>)}</ul>
                </li>)}
              </ol>
              <p className="mt-6 rounded-2xl bg-mist-100 p-4 text-xs leading-relaxed text-ink/70">{track.availabilityNote}</p>
              <a href="#enquiry" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-ember-500 px-6 py-3 text-sm font-bold text-forest-900 transition-colors hover:bg-ember-400">Enquire about this track <ArrowRight aria-hidden="true" className="size-4" /></a>
              <p className="mt-2 text-xs text-ink/55">Mention “{track.duration}” in your enquiry so admissions can confirm the correct option.</p>
            </div>
          </article>)}
        </Batch>
      </Section>

      <Section id="skills" theme="dark">
        <Heading id="skills" eyebrow="Skills gained" dark title="Skills You Will Gain in the Data Science Programme" accent="Skills" />
        <Batch className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.skillGroups.map((group) => <article key={group.title} data-batch="" className="rounded-3xl border border-white/10 bg-forest-700/60 p-6">
            <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">{group.items.map((item) => <li key={item} className="rounded-full border border-leaf-500/20 bg-forest-800 px-3 py-2 text-xs text-white/80">{item}</li>)}</ul>
          </article>)}
        </Batch>
      </Section>

      <Section id="applications" theme="mist">
        <Heading id="applications" eyebrow="Where data science is used" title="Applications of Data Science" accent="Data Science" />
        <Batch className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.applications.map((item) => <article key={item.title} data-batch="" className={lightCard + ' p-6'}>
            <span className="mb-4 flex size-10 items-center justify-center rounded-xl bg-mist-100 text-forest-800"><BarChart3 aria-hidden="true" className="size-5" /></span>
            <h3 className="font-display text-lg font-bold text-forest-800">{item.title}</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/75">{item.items.map((point) => <li key={point}>• {point}</li>)}</ul>
          </article>)}
        </Batch>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ink/60">Healthcare examples describe research and analytical use cases only; they are not medical advice, diagnosis or clinically validated tools.</p>
      </Section>

      <Section id="enrollment" theme="light">
        <Heading id="enrollment" eyebrow="Getting started" title="Data Science Course Enrollment Steps" accent="Enrollment" />
        <Batch className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data.enrollmentSteps.map((step, index) => <article key={step.title} data-batch="" className={lightCard + ' p-6'}>
            <span className="flex size-11 items-center justify-center rounded-2xl bg-forest-800 font-display text-lg font-extrabold text-white">{index + 1}</span>
            <h3 className="mt-5 font-display text-lg font-bold text-forest-800">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{step.text}</p>
          </article>)}
        </Batch>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-ink/60">The source describes registration, fee payment and starting the course. Confirm the current admission and payment process with Netmax; this page does not collect payments.</p>
      </Section>
    </>
  )
}
