'use client'

import { animate, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { reviews, type Review } from '@/data/reviews'

const tilt = [0, -4, 3.5, -2.5, 4]

function Stars() {
  return (
    <span role="img" className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} aria-hidden="true" className="size-4 fill-ember-500 text-ember-500" />
      ))}
    </span>
  )
}

function Card({ review, pos, onSwipe }: { review: Review; pos: number; onSwipe: (dir: 1 | -1) => void }) {
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-420, -160, 0, 160, 420], [0, 1, 1, 1, 0])
  const top = pos === 0

  const fly = (dir: 1 | -1) => {
    animate(x, dir * 600, { duration: 0.35, ease: 'easeIn' }).then(() => {
      onSwipe(dir)
      x.set(0)
    })
  }

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 500) fly(info.offset.x > 0 ? 1 : -1)
    else animate(x, 0, { type: 'spring', stiffness: 300, damping: 26 })
  }

  return (
    <motion.article
      data-cursor={top ? 'Drag' : undefined}
      aria-hidden={!top}
      drag={top ? 'x' : false}
      dragSnapToOrigin={false}
      dragElastic={0.7}
      onDragEnd={onDragEnd}
      style={{ x, opacity: top ? opacity : undefined, zIndex: 10 - pos, touchAction: 'pan-y' }}
      initial={false}
      animate={{
        rotate: tilt[pos] ?? 0,
        y: pos * 14,
        scale: 1 - pos * 0.04,
        opacity: pos > 3 ? 0 : 1,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      className="absolute inset-0 flex cursor-grab flex-col justify-between rounded-3xl border border-white/10 bg-forest-700 p-7 active:cursor-grabbing md:p-9"
    >
      <div>
        <Quote aria-hidden="true" className="size-12 fill-leaf-500 text-leaf-500" />
        <p className="mt-5 text-lg leading-relaxed text-white md:text-xl">{review.text}</p>
      </div>
      <div>
        <div className="flex items-center justify-between gap-3">
          <Stars />
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-forest-900">Google</span>
        </div>
        <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-5">
          <Image
            src={review.avatar || '/placeholder.svg'}
            alt={`Portrait of ${review.name}`}
            width={52}
            height={52}
            className="size-13 rounded-full object-cover"
          />
          <div>
            <p className="font-display text-lg font-bold text-white">{review.name}</p>
            <p className="text-sm text-white/70">
              {review.course} · <span className="text-leaf-300">{review.company}</span>
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export function ReviewDeck() {
  const [order, setOrder] = useState(() => reviews.map((_, i) => i))
  const n = reviews.length

  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const prev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])

  return (
    <div className="w-full">
      <div className="relative mx-auto h-[26rem] w-full max-w-xl md:h-[24rem]" aria-live="polite">
        {[...order].reverse().map((idx) => (
          <Card key={idx} review={reviews[idx]} pos={order.indexOf(idx)} onSwipe={next} />
        ))}
      </div>

      <div className="mx-auto mt-14 flex max-w-xl items-center justify-between">
        <p className="text-sm text-white/70">Drag the deck to read them all</p>
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-bold text-white tabular-nums">
            {String(order[0] + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-leaf-500 hover:text-leaf-500"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-leaf-500 hover:text-leaf-500"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
