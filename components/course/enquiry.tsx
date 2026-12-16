'use client'

import { Heading, Section } from '@/components/course/shared'
import { EnquiryForm } from '@/components/sections/enquiry-form'

export function CourseEnquiry({ courseSlug, courseTitle, phone }: { courseSlug: string; courseTitle: string; phone: string }) {
  return (
    <Section id="enquiry" theme="light">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading id="enquiry" eyebrow="Want to know more?" title="Request a free demo." accent="free demo" />
          <p className="max-w-md text-lg leading-relaxed text-ink/75">
            Netmax Technologies has been providing IT training since 2001. Contact our team to learn more about this course, curriculum details, available batches, learning formats and admissions. Or call{' '}
            <a href={`tel:${phone}`} className="font-bold text-forest-800 underline underline-offset-4">{phone.replace('+91', '+91 ')}</a>.
          </p>
        </div>
        <EnquiryForm courseSlug={courseSlug} defaultCourse={courseTitle} idPrefix="page-" submitLabel="Submit Enquiry" />
      </div>
    </Section>
  )
}
