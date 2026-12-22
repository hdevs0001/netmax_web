"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { megaColumns } from "@/data/mega-menu";
import { site } from "@/data/site";

type MegaMenuProps = {
  /** Distance from the viewport top to the bottom of the nav pill. */
  top: number;
  onEnter: () => void;
  onLeave: () => void;
  onNavigate: () => void;
};

/**
 * Rendered as a sibling of <header> (never inside it): the header is translated by GSAP,
 * and any transformed ancestor would turn this `fixed` panel into a header-relative one.
 */
export function MegaMenu({ top, onEnter, onLeave, onNavigate }: MegaMenuProps) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-[59] hidden justify-center px-6 lg:flex"
      style={{ top }}
    >
      <motion.div
        id="mega-menu"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto w-full max-w-[1100px] pt-3"
      >
        <div
          data-lenis-prevent
          className="max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-white/10 bg-forest-900 p-6 shadow-2xl"
        >
          <div className="grid gap-6 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,0.8fr)]">
            {megaColumns.map((col) => (
              <div key={col.heading} className="min-w-0">
                <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500">
                  {col.heading}
                </h3>
                <ul className="flex flex-col">
                  {col.items.map((item) => (
                    <li key={item.title}>
                      <a
                        href={item.href ?? "/#courses"}
                        onClick={onNavigate}
                        className="group block rounded-xl px-3 py-1.5 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-leaf-500"
                      >
                        <span className="block truncate text-sm font-semibold text-white">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs leading-snug text-white/65 [@media(max-height:820px)]:hidden">
                          {item.desc}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col justify-between self-start rounded-3xl bg-leaf-500 p-5 text-forest-900">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Free counselling
                </p>
                <p className="mt-3 font-display text-xl font-extrabold leading-tight">
                  Not sure which course fits you?
                </p>
                <p className="mt-2 text-sm leading-relaxed">
                  Talk to a career counsellor and get a roadmap built around
                  your goals.
                </p>
              </div>
              <a
                href={site.phoneHref}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-forest-900"
              >
                Call {site.phone}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
