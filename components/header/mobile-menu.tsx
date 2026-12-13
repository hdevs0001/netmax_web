'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, ChevronDown, Cog, GraduationCap, Home, Mail, Phone, Boxes } from 'lucide-react'
import { useState } from 'react'
import { SocialLinks } from '@/components/ui/social-icons'
import { megaColumns } from '@/data/mega-menu'
import { navLinks, site } from '@/data/site'
import { cn } from '@/lib/utils'

const icons = {
  Home: { Icon: Home, tone: 'bg-leaf-500 text-forest-900' },
  Courses: { Icon: GraduationCap, tone: 'bg-ember-500 text-forest-900' },
  Automation: { Icon: Cog, tone: 'bg-white text-forest-900' },
  Products: { Icon: Boxes, tone: 'bg-leaf-500 text-forest-900' },
  Blogs: { Icon: BookOpen, tone: 'bg-ember-500 text-forest-900' },
  Contact: { Icon: Phone, tone: 'bg-white text-forest-900' },
} as const

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [coursesOpen, setCoursesOpen] = useState(false)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ clipPath: 'circle(0% at calc(100% - 36px) 40px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 36px) 40px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 36px) 40px)' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[55] h-dvh overflow-hidden bg-forest-900 lg:hidden"
        >
          <div
            data-lenis-prevent
            className="h-full overflow-y-auto overscroll-contain px-5 pb-10 pt-24"
          >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => {
              const { Icon, tone } = icons[link.label]
              const isCourses = link.label === 'Courses'
              return (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isCourses ? (
                    <button
                      type="button"
                      aria-expanded={coursesOpen}
                      onClick={() => setCoursesOpen((v) => !v)}
                      className="flex min-h-14 w-full items-center gap-4 rounded-2xl py-2 text-left font-display text-3xl font-extrabold text-white focus-visible:outline-2 focus-visible:outline-leaf-500"
                    >
                      <span className={cn('flex size-10 items-center justify-center rounded-full', tone)}>
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      {link.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn('ml-auto size-6 transition-transform', coursesOpen && 'rotate-180')}
                      />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="flex min-h-14 items-center gap-4 rounded-2xl py-2 font-display text-3xl font-extrabold text-white focus-visible:outline-2 focus-visible:outline-leaf-500"
                    >
                      <span className={cn('flex size-10 items-center justify-center rounded-full', tone)}>
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      {link.label}
                    </a>
                  )}
                  {isCourses && (
                    <AnimatePresence initial={false}>
                      {coursesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-5 py-3 pl-14">
                            {megaColumns.map((col) => (
                              <div key={col.heading}>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500">
                                  {col.heading}
                                </p>
                                <ul>
                                  {col.items.map((item) => (
                                    <li key={item.title}>
                                      <a
                                        href={item.href ?? '/#courses'}
                                        onClick={onClose}
                                        className="flex min-h-11 items-center text-base text-white/80 focus-visible:outline-2 focus-visible:outline-leaf-500"
                                      >
                                        {item.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </motion.li>
              )
            })}
          </ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6"
          >
            <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 text-white">
              <Phone aria-hidden="true" className="size-5 text-leaf-500" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 text-white">
              <Mail aria-hidden="true" className="size-5 text-leaf-500" />
              {site.email}
            </a>
            <SocialLinks className="mt-2" />
          </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
