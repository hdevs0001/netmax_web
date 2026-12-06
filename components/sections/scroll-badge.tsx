import { ArrowDown } from 'lucide-react'

export function ScrollBadge() {
  return (
    <a
      href="#placements"
      aria-label="Scroll down"
      className="absolute bottom-8 left-1/2 hidden size-24 -translate-x-1/2 items-center justify-center rounded-full md:flex"
    >
      <svg viewBox="0 0 100 100" aria-hidden="true" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id="scroll-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-leaf-300 text-[10.5px] font-semibold uppercase tracking-[0.2em]">
          <textPath href="#scroll-circle">Scroll · Scroll · Scroll · Scroll ·</textPath>
        </text>
      </svg>
      <ArrowDown aria-hidden="true" className="size-5 text-white" />
    </a>
  )
}
