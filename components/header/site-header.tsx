'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { MegaMenu } from '@/components/header/mega-menu'
import { MobileMenu } from '@/components/header/mobile-menu'
import { RollingButton } from '@/components/ui/rolling-button'
import { navLinks, site } from '@/data/site'
import { gsap } from '@/lib/gsap'
import { lockScroll, unlockScroll } from '@/lib/scroll'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaTop, setMegaTop] = useState(80)
  const header = useRef<HTMLElement>(null)
  const lastY = useRef(0)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 80)
      const goingDown = y > lastY.current
      if (header.current && Math.abs(y - lastY.current) > 6) {
        gsap.to(header.current, {
          yPercent: goingDown && y > 400 && !megaOpen ? -130 : 0,
          duration: 0.4,
          ease: 'power3.out',
          overwrite: true,
        })
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [megaOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (mobileOpen) lockScroll()
    else unlockScroll()
    return () => unlockScroll()
  }, [mobileOpen])

  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    const bar = header.current?.firstElementChild as HTMLElement | null
    if (bar) setMegaTop(Math.round(bar.getBoundingClientRect().bottom))
    setMegaOpen(true)
  }
  const closeMega = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140)
  }

  const pill = scrolled && !mobileOpen

  return (
    <>
      <header ref={header} className="fixed inset-x-0 top-0 z-[60]">
        <div
          className={cn(
            'mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            pill
              ? 'mt-3 max-w-[1100px] rounded-full border border-white/10 bg-forest-900/75 px-5 backdrop-blur-xl md:px-6'
              : 'mt-0 max-w-[1320px] border border-transparent px-5 md:px-8 lg:px-12',
          )}
        >
          <nav aria-label="Primary" className="flex h-16 items-center justify-between md:h-20">
            <a
              href="/#home"
              className="flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-500"
              aria-label="Netmax Technologies home"
            >
              <span className="relative size-10 overflow-hidden rounded-xl bg-white p-1">
                <Image
                  src={site.logo || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                Netmax
              </span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li
                  key={link.label}
                  onMouseEnter={'mega' in link ? openMega : undefined}
                  onMouseLeave={'mega' in link ? closeMega : undefined}
                >
                  {'mega' in link ? (
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="mega-menu"
                      onClick={() => setMegaOpen((v) => !v)}
                      onFocus={openMega}
                      className="nav-link inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-sm font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-leaf-500"
                    >
                      {link.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn('size-4 transition-transform duration-300', megaOpen && 'rotate-180')}
                      />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      aria-current={(link.href === '/products' || link.href === '/contact-us') && pathname === link.href ? 'page' : undefined}
                      className={cn('nav-link inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-leaf-500', (link.href === '/products' || link.href === '/contact-us') && pathname === link.href && 'underline decoration-leaf-500 decoration-2 underline-offset-8')}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <RollingButton href={site.phoneHref} icon="phone" magnetic className="min-h-11 px-5 py-2.5">
                  Call Now
                </RollingButton>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-leaf-500 focus-visible:outline-2 focus-visible:outline-leaf-500 lg:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? 'x' : 'm'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>

      </header>

      <AnimatePresence>
        {megaOpen && (
          <MegaMenu
            top={megaTop}
            onEnter={openMega}
            onLeave={closeMega}
            onNavigate={() => setMegaOpen(false)}
          />
        )}
      </AnimatePresence>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
