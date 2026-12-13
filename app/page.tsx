import { SiteHeader } from '@/components/header/site-header'
import { StickyCallBar } from '@/components/sticky-call-bar'
import { Automation } from '@/components/sections/automation'
import { Awards } from '@/components/sections/awards'
import { Bento } from '@/components/sections/bento'
import { Contact } from '@/components/sections/contact'
import { Courses } from '@/components/sections/courses'
import { Hero } from '@/components/sections/hero'
import { LogoStrip } from '@/components/sections/logo-strip'
import { Reviews } from '@/components/sections/reviews'
import { SiteFooter } from '@/components/sections/site-footer'
import { Statement } from '@/components/sections/statement'
import { Success } from '@/components/sections/success'
import { Why } from '@/components/sections/why'
import { courses, toSummary } from '@/data/courses'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <LogoStrip />
        <Courses courses={courses.map(toSummary)} />
        <Reviews />
        <Why />
        <Statement />
        <Bento />
        <Success />
        <Awards />
        <Automation />
        <Contact />
      </main>
      <SiteFooter />
      <StickyCallBar />
    </>
  )
}
