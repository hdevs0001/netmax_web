import { Mail, MapPin, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/sections/enquiry-form'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Reveal } from '@/components/ui/reveal'
import { SplitHeading } from '@/components/ui/split-heading'
import { UnderlineWord } from '@/components/ui/underline-word'
import { site } from '@/data/site'

const details = [
  { icon: Phone, label: 'Call us', value: site.phone, href: site.phoneHref },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: 'Visit', value: site.address, href: site.directions },
] as const

export function Contact() {
  return (
    <section
      id="contact"
      data-theme="light"
      aria-labelledby="contact-heading"
      className="section-layer section-y bg-mist-100"
    >
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow num="07">Contact</Eyebrow>
          <SplitHeading
            id="contact-heading"
            className="font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest-800"
          >
            Book your free <UnderlineWord>demo class</UnderlineWord>
          </SplitHeading>
          <Reveal as="ul" className="mt-10 flex flex-col gap-5">
            {details.map((d) => (
              <li key={d.label}>
                <a href={d.href} className="group flex items-start gap-4 text-forest-800" {...(d.label === 'Visit' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-leaf-500/20 transition-colors group-hover:bg-leaf-500">
                    <d.icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink/65">{d.label}</span>
                    <span className="block text-lg font-semibold">{d.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
          <Reveal className="mt-10 overflow-hidden rounded-3xl border border-forest-800/10">
            <iframe
              title="Netmax Technologies on Google Maps"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full grayscale-[40%]"
            />
          </Reveal>
        </div>
        <Reveal>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  )
}
