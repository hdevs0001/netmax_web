'use client'

import { ArrowUp } from 'lucide-react'
import { useRef } from 'react'
import { RollingButton } from '@/components/ui/rolling-button'
import { SocialLinks } from '@/components/ui/social-icons'
import { footerColumns, site } from '@/data/site'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { scrollToTop } from '@/lib/scroll'

export function SiteFooter({ showCta = true }: { showCta?: boolean }) {
  const root = useRef<HTMLElement>(null)
  const wordmark = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = wordmark.current
      if (!el) return
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1, yPercent: 0 })
        return
      }
      gsap.fromTo(
        el,
        { autoAlpha: 0, yPercent: 35 },
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            toggleActions: 'play reverse play reverse',
          },
        },
      )
    },
    { scope: root },
  )

  return (
    <footer
      ref={root}
      data-theme="dark"
      className={`grain relative overflow-hidden bg-forest-900 pb-10 text-white ${showCta ? 'section-layer pt-24 md:pt-32' : ''}`}
    >
      <div className="container-x">
        {showCta && <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
          <p className="max-w-3xl font-display text-[length:var(--text-h2)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance">
            Ready to start your career in tech?
          </p>
          <RollingButton href="/#contact" magnetic className="px-8 py-5">
            Book a Free Demo Class
          </RollingButton>
        </div>}

        <div className={`grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] ${showCta ? 'pt-16' : ''}`}>
          <div>
            <p className="font-display text-2xl font-extrabold">{site.name}</p>
            <address className="mt-4 text-sm not-italic leading-relaxed text-white/75">
              {site.address}
              <br />
              <a href={site.phoneHref} className="underline-offset-4 hover:underline">{site.phone}</a>
              <br />
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">{site.email}</a>
            </address>
            <SocialLinks className="mt-6" />
          </div>
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500">{col.title}</p>
              <ul className="mt-5 flex flex-col gap-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="inline-flex min-h-9 items-center text-sm text-white/75 transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div
        ref={wordmark}
        data-wordmark
        aria-hidden="true"
        className="invisible select-none whitespace-nowrap text-center font-display text-[17.5vw] font-extrabold uppercase leading-[0.85] tracking-[-0.04em] text-leaf-500 will-change-transform"
      >
        Netmax
      </div>

      <div className="container-x mt-10 flex flex-col items-center justify-between gap-4 text-sm text-white/65 md:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 font-semibold text-white transition-colors hover:border-leaf-500 hover:text-leaf-500"
        >
          Back to top
          <ArrowUp aria-hidden="true" className="size-4" />
        </button>
      </div>
    </footer>
  )
}
