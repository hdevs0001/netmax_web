'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'
import { lockScroll, markIntroDone, unlockScroll } from '@/lib/scroll'

const STORAGE_KEY = 'netmax_intro_seen'
const WIPE_START = 1900
const INTRO_DONE = 2350
const REMOVE_AT = 2800
const ease = [0.76, 0, 0.24, 1] as const

type Phase = 'playing' | 'exit' | 'done'

export function IntroLoader() {
  const [phase, setPhase] = useState<Phase>('playing')
  const timers = useRef<number[]>([])

  const clear = () => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }

  const finish = useCallback(() => {
    unlockScroll()
    markIntroDone()
  }, [])

  const run = useCallback(
    (wipeAt: number, doneAt: number, removeAt: number) => {
      clear()
      timers.current.push(
        window.setTimeout(() => setPhase('exit'), wipeAt),
        window.setTimeout(finish, doneAt),
        window.setTimeout(() => setPhase('done'), removeAt),
      )
    },
    [finish],
  )

  useEffect(() => {
    const root = document.documentElement
    let seen = root.dataset.intro === 'seen'
    try {
      seen = seen || localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      /* storage unavailable: play the intro */
    }
    if (seen) {
      setPhase('done')
      finish()
      return
    }
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
    lockScroll()
    run(WIPE_START, INTRO_DONE, REMOVE_AT)
    return () => {
      clear()
      unlockScroll()
    }
  }, [finish, run])

  const skip = () => {
    if (phase !== 'playing') return
    run(0, 450, 900)
  }

  const exiting = phase === 'exit'

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro"
          className="intro-overlay fixed inset-0 z-[100]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.01 }}
          role="status"
          aria-label="Loading Netmax Technologies"
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-forest-900"
            animate={{ y: exiting ? '-101%' : 0 }}
            transition={{ duration: 0.75, ease }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-forest-900"
            animate={{ y: exiting ? '101%' : 0 }}
            transition={{ duration: 0.75, ease }}
          />

          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            animate={{ opacity: exiting ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-4 md:gap-6">
              <motion.div
                initial={{ scale: 0.6, opacity: 0, filter: 'blur(12px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-white p-1.5 md:size-24"
              >
                <Image
                  src={site.logo || '/placeholder.svg'}
                  alt="Netmax Technologies logo"
                  fill
                  sizes="96px"
                  priority
                  className="object-contain p-1"
                />
              </motion.div>

              <div>
                <div className="flex font-display text-4xl font-extrabold leading-none tracking-tight text-white md:text-7xl" aria-label="NETMAX">
                  {'NETMAX'.split('').map((letter, i) => (
                    <span key={i} aria-hidden="true" className="block overflow-hidden pb-1">
                      <motion.span
                        className="block"
                        initial={{ y: '110%' }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.55 + i * 0.05 }}
                      >
                        {letter}
                      </motion.span>
                    </span>
                  ))}
                </div>
                <motion.p
                  className="mt-1 text-[0.7rem] font-semibold uppercase text-leaf-500 md:text-sm"
                  initial={{ opacity: 0, letterSpacing: '0.6em' }}
                  animate={{ opacity: 1, letterSpacing: '0.28em' }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.95 }}
                >
                  Technologies
                </motion.p>
              </div>
            </div>

            <div className="mt-10 h-px w-[min(70vw,360px)] overflow-hidden bg-white/10">
              <motion.div
                className="h-full origin-left bg-leaf-500"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            </div>

            <motion.p
              className="mt-6 text-xs uppercase tracking-[0.2em] text-white/70"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              Since 2001 · Chandigarh
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={skip}
            className="absolute bottom-6 right-6 min-h-11 rounded-full px-4 text-sm font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-leaf-500"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
