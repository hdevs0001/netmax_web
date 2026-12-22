'use client';

import { useEffect, useState } from 'react';

interface ClockParts {
  dateLabel: string;
  timeLabel: string;
  iso: string;
}

function formatNow(date: Date): ClockParts {
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);

  const timeLabel = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);

  return {
    dateLabel,
    timeLabel,
    iso: date.toISOString(),
  };
}

/** Client-only live date and time display to avoid SSR hydration mismatch. */
export function LiveClock() {
  const [clock, setClock] = useState<ClockParts | null>(null);

  useEffect(() => {
    let timeoutId: number | undefined;

    const tick = () => {
      const now = new Date();
      setClock(formatNow(now));
      const delay = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();
      timeoutId = window.setTimeout(tick, Math.max(delay, 1000));
    };

    tick();
    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!clock) {
    return <div aria-hidden="true" className="hidden h-5 w-32 shrink-0 sm:block" />;
  }

  return (
    <time
      dateTime={clock.iso}
      className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-[var(--admin-muted)] tabular-nums whitespace-nowrap lg:flex"
    >
      <span>{clock.dateLabel}</span>
      <span aria-hidden="true">·</span>
      <span className="text-[var(--admin-text)]">{clock.timeLabel}</span>
    </time>
  );
}
