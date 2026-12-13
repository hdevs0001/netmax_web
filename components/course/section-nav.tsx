'use client'

import { LayoutGroup, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { getLenis } from '@/lib/scroll'
import { cn } from '@/lib/utils'

/**
 * A fixed bar rather than `position: sticky`, so it lasts the whole page without depending on
 * any ancestor. It follows the header: below it when the header shows, at the top when it hides.
 */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [visible, setVisible] = useState(false)
  const [headerShown, setHeaderShown] = useState(true)
  const [active, setActive] = useState(items[0]?.id)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const hero = document.getElementById('course-hero')
      setVisible(!!hero && hero.getBoundingClientRect().bottom < 140)
      if (Math.abs(y - lastY) > 6) setHeaderShown(!(y > lastY && y > 400))
      lastY = y
    }
    // Position only; the active section itself comes from the IntersectionObserver.
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [items])

  // Keep the active pill centred on narrow screens (scrolls the bar only, never the page).
  useEffect(() => {
    const box = scroller.current
    const button = box?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (!box || !button) return
    box.scrollTo({ left: button.offsetLeft - (box.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    // Scrolling down hides the header, so less room is needed above the target.
    const offset = el.getBoundingClientRect().top > 0 ? 72 : 150
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el, { offset: -offset })
    else window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset)
  }

  return (
    <motion.nav
      layoutRoot
      aria-label="Course sections"
      inert={!visible}
      className={cn(
        'fixed inset-x-0 top-3 z-[58] px-3 transition-[transform,translate,opacity] duration-300',
        headerShown && 'translate-y-[4.5rem] md:translate-y-[5.5rem]',
        !visible && 'pointer-events-none opacity-0',
      )}
    >
      <div className="mx-auto w-fit max-w-full rounded-full border border-white/10 bg-forest-900 p-1.5 shadow-card lg:max-w-[1100px]">
        <motion.div
          layoutScroll
          ref={scroller}
          className="relative flex gap-1 overflow-x-auto [scrollbar-width:none] max-lg:[mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)] [&::-webkit-scrollbar]:hidden"
        >
          <LayoutGroup id="section-nav">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                data-id={item.id}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={() => go(item.id)}
                className={cn(
                  'relative min-h-11 shrink-0 rounded-full px-3.5 text-[0.8125rem] font-semibold transition-colors focus-visible:outline-offset-[-2px]',
                  active === item.id ? 'text-forest-900' : 'text-white/75 hover:text-white',
                )}
              >
                {active === item.id && (
                  <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-leaf-500" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} />
                )}
                <span className="relative whitespace-nowrap">{item.label}</span>
              </button>
            ))}
          </LayoutGroup>
        </motion.div>
      </div>
    </motion.nav>
  )
}
