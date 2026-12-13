import { Marquee } from '@/components/ui/marquee'
import { placementCompanies } from '@/data/site'

const rowA = placementCompanies.slice(0, 6)
const rowB = placementCompanies.slice(6)

function Row({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((name) => (
        <div
          key={name}
          className="flex h-16 items-center whitespace-nowrap rounded-full border border-white/10 px-8 font-display text-xl font-bold tracking-tight text-white/45 grayscale transition-colors duration-300 hover:border-leaf-500/60 hover:text-leaf-300 hover:grayscale-0 md:text-2xl"
        >
          {name}
        </div>
      ))}
    </>
  )
}

export function LogoStrip() {
  return (
    <section id="placements" data-theme="dark" aria-labelledby="placements-heading" className="bg-forest-900 pb-20 pt-8 md:pb-28">
      <div className="container-x">
        <h2 id="placements-heading" className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/65 md:text-[0.8125rem]">
          Our students work at
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        <Marquee duration={45} groupClassName="list-none">
          <Row items={rowA} />
        </Marquee>
        <Marquee duration={55} reverse groupClassName="list-none">
          <Row items={rowB} />
        </Marquee>
      </div>
    </section>
  )
}
