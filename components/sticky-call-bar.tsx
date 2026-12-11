import { Phone } from 'lucide-react'
import { site } from '@/data/site'

export function StickyCallBar() {
  return (
    <div className="sticky-call-bar fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-white/10 bg-forest-900 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <a
        href={site.phoneHref}
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ember-500 font-semibold text-forest-900"
      >
        <Phone aria-hidden="true" className="size-4" />
        Call now
      </a>
      <a
        href="#contact"
        className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-white/25 font-semibold text-white"
      >
        Enquire
      </a>
    </div>
  )
}
