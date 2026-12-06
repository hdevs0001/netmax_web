import { cn } from '@/lib/utils'

type EyebrowProps = {
  /** Section number such as "01". Falls back to a sparkle mark. */
  num?: string
  children: React.ReactNode
  className?: string
}

export function Eyebrow({ num, children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-500 md:text-[0.8125rem]',
        className,
      )}
    >
      <span aria-hidden="true">{num ? `${num} ·` : '✦'}</span>
      <span>{children}</span>
    </p>
  )
}
