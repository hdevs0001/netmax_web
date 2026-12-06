'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { megaColumns } from '@/data/mega-menu'
import { site } from '@/data/site'

type MegaMenuProps = {
  onEnter: () => void
  onLeave: () => void
  onNavigate: () => void
}

export function MegaMenu({ onEnter, onLeave, onNavigate }: MegaMenuProps) {
  return (
    <motion.div
      id="mega-menu"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full hidden px-5 pt-2 md:px-8 lg:block lg:px-12"
    >
      <div className="mx-auto max-w-[1320px] rounded-[2rem] border border-white/10 bg-forest-900/95 p-8 shadow-2xl backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[repeat(3,1fr)_minmax(0,0.9fr)]">
          {megaColumns.map((col, ci) => (
            <div key={col.heading}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-0.5">
                {col.items.map((item, i) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + ci * 0.04 + i * 0.02, duration: 0.3 }}
                  >
                    <a
                      href="#courses"
                      onClick={onNavigate}
                      className="group block rounded-xl px-3 py-2 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-leaf-500"
                    >
                      <span className="block text-sm font-semibold text-white">{item.title}</span>
                      <span className="block text-xs leading-snug text-white/65">{item.desc}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col justify-between rounded-3xl bg-leaf-500 p-6 text-forest-900">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em]">Free counselling</p>
              <p className="mt-3 font-display text-2xl font-extrabold leading-tight">
                Not sure which course fits you?
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                Talk to a career counsellor and get a roadmap built around your goals.
              </p>
            </div>
            <a
              href={site.phoneHref}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-forest-900"
            >
              Call {site.phone}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
