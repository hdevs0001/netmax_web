'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight, Download, FileQuestion, Phone } from 'lucide-react'
import type { MouseEventHandler, ReactNode, PointerEvent } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary-dark' | 'secondary-light'

type RollingButtonProps = {
  children: string
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  variant?: Variant
  magnetic?: boolean
  icon?: 'arrow' | 'phone' | 'download' | 'question' | 'none'
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  wrapperClassName?: string
  external?: boolean
  'aria-label'?: string
}

const variants: Record<Variant, string> = {
  primary: 'bg-ember-500 text-forest-900 hover:bg-ember-400',
  'secondary-dark': 'border border-white/25 text-white hover:border-leaf-500 hover:bg-white/5',
  'secondary-light':
    'border border-forest-800/20 text-forest-800 hover:border-forest-800 hover:bg-forest-800/5',
}

const ease = 'duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'

export function RollingButton({
  children,
  href,
  onClick,
  variant = 'primary',
  magnetic = false,
  icon = 'arrow',
  type = 'button',
  disabled,
  className,
  wrapperClassName,
  external,
  ...rest
}: RollingButtonProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (!magnetic || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 16)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 16)
  }
  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const classes = cn(
    'group relative inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-4 text-[0.95rem] font-semibold transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-500 disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    className,
  )

  const content = (
    <>
      <span className="relative block overflow-hidden leading-tight">
        <span
          className={cn(
            'block transition-transform group-hover:-translate-y-full group-focus-visible:-translate-y-full',
            ease,
          )}
        >
          {children}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'absolute left-0 top-full block transition-transform group-hover:-translate-y-full group-focus-visible:-translate-y-full',
            ease,
          )}
        >
          {children}
        </span>
      </span>
      {icon === 'arrow' && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
      {icon === 'phone' && <Phone aria-hidden="true" className="size-4" />}
      {icon === 'download' && <Download aria-hidden="true" className="size-4" />}
      {icon === 'question' && <FileQuestion aria-hidden="true" className="size-4" />}
    </>
  )

  const wrapperProps = {
    style: { x: sx, y: sy },
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    className: cn('inline-block', wrapperClassName),
  }

  return (
    <motion.span {...wrapperProps}>
      {href ? (
        <a
          href={href}
          onClick={onClick}
          className={classes}
          aria-label={rest['aria-label']}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={classes}
          aria-label={rest['aria-label']}
        >
          {content}
        </button>
      )}
    </motion.span>
  )
}

export type { ReactNode }
