import { socials } from '@/data/site'
import { cn } from '@/lib/utils'

const glyphs: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />,
  LinkedIn: (
    <path d="M4 9h4v11H4zM6 3.5A2.25 2.25 0 1 1 6 8a2.25 2.25 0 0 1 0-4.5zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.4 0 4.4 2.200 4.400 5.300V20h-4v-5.200c0-1.300-.2-2.600-1.800-2.600S14 13.500 14 15v5h-4z" />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.500" y="3.500" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.200" cy="6.800" r="0.800" fill="currentColor" />
    </g>
  ),
  YouTube: (
    <path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800C22 15.200 22 12 22 12s0-3.200-.4-4.800zM10 15V9l5.200 3z" />
  ),
  Pinterest: (
    <path d="M12 2a10 10 0 0 0-3.600 19.300c-.1-.8-.2-2 0-2.900l1.200-5s-.3-.6-.3-1.500c0-1.400.8-2.500 1.800-2.500.9 0 1.300.7 1.300 1.400 0 .9-.5 2.100-.8 3.300-.2 1 .5 1.800 1.500 1.800 1.800 0 3.200-1.900 3.200-4.700 0-2.400-1.800-4.200-4.300-4.200a4.500 4.500 0 0 0-4.700 4.500c0 .9.300 1.800.8 2.300.1.100.1.200.1.300l-.3 1.200c0 .2-.2.300-.4.200-1.300-.6-2.100-2.500-2.100-4 0-3.300 2.400-6.300 6.900-6.300 3.600 0 6.400 2.600 6.400 6 0 3.600-2.300 6.500-5.400 6.500-1.100 0-2.100-.5-2.400-1.200l-.7 2.500c-.2.900-.9 2.100-1.300 2.800A10 10 0 1 0 12 2z" />
  ),
}

export function SocialLinks({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Netmax on ${s.name}`}
            className={cn(
              'flex size-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-leaf-500 hover:text-leaf-500 focus-visible:outline-2 focus-visible:outline-leaf-500',
              itemClassName,
            )}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
              {glyphs[s.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
