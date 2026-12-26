'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  ListFilter,
  Plus,
  X,
} from 'lucide-react';
import type { PastelKey } from '@/data/admin-placeholder';
import { ADMIN_MOTION } from '@/lib/admin-nav';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;
const TIMELINE_START = 8;
const TIMELINE_END = 20;
const HOUR_HEIGHT = 60;

const PASTEL_EVENT_BG: Record<PastelKey, string> = {
  yellow: '#F6D869',
  pink: '#F5B9DB',
  olive: '#9CAD6B',
  blue: '#B6CCEB',
};

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatHour(hour: number): string {
  const whole = Math.floor(hour);
  const mins = Math.round((hour - whole) * 60);
  return `${String(whole).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export interface Drive {
  id: string; title: string; company: string; location: string; notes: string;
  startAt: string; endAt: string; color: PastelKey; cancelled: boolean;
}

// All dates and times are shown and entered in India time.
export const ist = (d: Date | string) => {
  const t = new Date(new Date(d).getTime() + 19_800_000).toISOString();
  return { date: t.slice(0, 10), time: t.slice(11, 16) };
};
const hourOf = (time: string) => Number(time.slice(0, 2)) + Number(time.slice(3)) / 60;
const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const statusOf = (d: Drive) =>
  d.cancelled ? 'Cancelled'
    : Date.now() < Date.parse(d.startAt) ? 'Upcoming'
    : Date.now() <= Date.parse(d.endAt) ? 'Ongoing' : 'Completed';

interface OverviewRightRailProps {
  onViewAllDetails?: () => void;
  /** A new object opens the form: with a drive to edit it, or null to add one. */
  editRequest?: { drive: Drive | null };
  onChanged?: () => void;
}

export function OverviewRightRail({ onViewAllDetails, editRequest, onChanged }: OverviewRightRailProps) {
  const [today, setToday] = useState<Date>(() => new Date(2026, 11, 22));
  const [nowHours, setNowHours] = useState<number>(11.75);
  const [viewMonth, setViewMonth] = useState<Date>(() => new Date(2026, 11, 1));
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 11, 22));
  const [events, setEvents] = useState<Drive[]>([]);
  const [hideCompleted, setHideCompleted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [editing, setEditing] = useState<Drive | null>(null);
  const [error, setError] = useState('');
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0);
  const [endInput, setEndInput] = useState('14:00');
  const [notesInput, setNotesInput] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [cancelledInput, setCancelledInput] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [startInput, setStartInput] = useState('13:00');
  const [colorInput, setColorInput] = useState<PastelKey>('pink');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const s = new Date(`${ist(now).date}T00:00:00`);
      setToday(s);
      const decimal = hourOf(ist(now).time);
      setNowHours(decimal);
      return s;
    };
    const initialToday = updateClock();
    setSelectedDate(initialToday);
    setViewMonth(new Date(initialToday.getFullYear(), initialToday.getMonth(), 1));
    const id = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(new Date(year, month, d));
    }
    return cells;
  }, [viewMonth]);

  useEffect(() => {
    const month = dateKey(viewMonth).slice(0, 7);
    const last = dateKey(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0));
    const selected = dateKey(selectedDate);
    const from = [`${month}-01`, selected].sort()[0];
    const to = [last, selected].sort()[1];
    const abort = new AbortController();
    fetch(`/api/admin/placement-drives?from=${from}&to=${to}`, { signal: abort.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setEvents(await res.json());
        setLoadError('');
      })
      .catch(() => !abort.signal.aborted && setLoadError('Could not load drives.'));
    return () => abort.abort();
  }, [viewMonth, selectedDate, version]);

  const onDay = (d: Drive, key: string) => ist(d.startAt).date <= key && key <= ist(d.endAt).date;
  const dayEvents = events.filter(
    (d) => onDay(d, dateKey(selectedDate)) && !(hideCompleted && statusOf(d) === 'Completed'),
  );
  const hasEventsOnDate = (date: Date) => events.some((d) => onDay(d, dateKey(date)));

  // Keep the dashed current-time indicator visible within the schedule window.
  const lineHour =
    nowHours >= TIMELINE_START && nowHours <= TIMELINE_END ? nowHours : 11.75;
  const lineTop = (lineHour - TIMELINE_START) * HOUR_HEIGHT;

  const hours = Array.from(
    { length: TIMELINE_END - TIMELINE_START + 1 },
    (_, i) => TIMELINE_START + i
  );

  const openForm = (d: Drive | null) => {
    setEditing(d);
    setError('');
    setTitleInput(d?.title ?? '');
    setCompanyInput(d?.company ?? '');
    setLocationInput(d?.location ?? '');
    setNotesInput(d?.notes ?? '');
    setDateInput(d ? ist(d.startAt).date : dateKey(selectedDate));
    setStartInput(d ? ist(d.startAt).time : '13:00');
    setEndInput(d ? ist(d.endAt).time : '14:00');
    setColorInput(d?.color ?? 'pink');
    setCancelledInput(d?.cancelled ?? false);
    setModalOpen(true);
  };

  useEffect(() => {
    if (editRequest) openForm(editRequest.drive);
    // Only a new request should reopen the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editRequest]);

  const send = async (method: 'POST' | 'PATCH' | 'DELETE') => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch(`/api/admin/placement-drives${editing ? `/${editing.id}` : ''}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'DELETE' ? undefined : JSON.stringify({
          title: titleInput, company: companyInput, location: locationInput, notes: notesInput,
          startAt: `${dateInput}T${startInput}:00+05:30`,
          endAt: `${dateInput}T${endInput}:00+05:30`,
          color: colorInput, cancelled: cancelledInput,
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      if (method !== 'DELETE') setSelectedDate(new Date(`${dateInput}T00:00:00`));
      if (method !== 'DELETE') setViewMonth(new Date(`${dateInput.slice(0, 7)}-01T00:00:00`));
      setVersion((v) => v + 1);
      onChanged?.();
      setModalOpen(false);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : 'Request failed');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(editing ? 'PATCH' : 'POST');
  };

  const monthHeading = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(viewMonth);

  return (
    <aside aria-label="Calendar and placement schedule" className="flex flex-col gap-4">
      {/* Month calendar card */}
      <section className="rounded-[18px] bg-[var(--admin-surface)] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold tracking-tight text-[var(--admin-text)]">
            {monthHeading}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
              }
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--admin-muted)] transition-colors hover:bg-[var(--admin-surface-alt)] hover:text-[var(--admin-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() =>
                setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
              }
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--admin-muted)] transition-colors hover:bg-[var(--admin-surface-alt)] hover:text-[var(--admin-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="pb-1.5 text-[11px] font-medium text-[var(--admin-muted)]"
            >
              {day}
            </div>
          ))}

          {calendarDays.map((date, idx) => {
            if (!date) {
              return <div key={`empty-${idx}`} className="h-9" />;
            }

            const isToday = isSameDay(date, today);
            const isSelected = isSameDay(date, selectedDate);
            const hasEvent = hasEventsOnDate(date);

            return (
              <div key={date.toISOString()} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setSelectedDate(date)}
                  aria-current={isToday ? 'date' : undefined}
                  aria-pressed={isSelected}
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium tabular-nums transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB] ${
                    isToday
                      ? 'bg-[#F5B9DB] font-semibold text-[#111111]'
                      : isSelected
                        ? 'bg-[var(--admin-primary-bg)] text-[var(--admin-primary-fg)]'
                        : 'text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)]'
                  }`}
                >
                  {date.getDate()}
                </button>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 h-1 w-1 rounded-full ${
                    hasEvent ? 'bg-[var(--admin-muted)]' : 'bg-transparent'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Add event pill button + two round icon buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => openForm(null)}
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--admin-primary-bg)] px-5 text-sm font-medium text-[var(--admin-primary-fg)] transition-opacity duration-150 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span className="whitespace-nowrap">Add event</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSelectedDate(today);
            setViewMonth(new Date(today.getFullYear(), today.getMonth(), 1));
          }}
          title="Jump to today"
          aria-label="Jump to today"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--admin-surface)] text-[var(--admin-text)] transition-colors hover:bg-[var(--admin-surface-alt)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
        >
          <CalendarCheck className="h-[18px] w-[18px]" strokeWidth={1.7} />
        </button>

        <button
          type="button"
          onClick={() => setHideCompleted((prev) => !prev)}
          aria-pressed={hideCompleted}
          title={hideCompleted ? 'Show completed drives' : 'Hide completed drives'}
          aria-label={hideCompleted ? 'Show completed drives' : 'Hide completed drives'}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB] ${
            hideCompleted
              ? 'bg-[#F5B9DB] text-[#111111]'
              : 'bg-[var(--admin-surface)] text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)]'
          }`}
        >
          <ListFilter className="h-[18px] w-[18px]" strokeWidth={1.7} />
        </button>
      </div>

      {/* Placement drive timeline card */}
      <section className="flex flex-col gap-4 rounded-[18px] bg-[var(--admin-surface)] p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-base font-semibold tracking-tight text-[var(--admin-text)]">
            Drive schedule
          </h2>
          <span className="text-xs font-medium text-[var(--admin-muted)] tabular-nums">
            {isSameDay(selectedDate, today)
              ? 'Today'
              : new Intl.DateTimeFormat('en-US', {
                  month: 'short',
                  day: 'numeric',
                }).format(selectedDate)}
          </span>
        </div>

        <div
          className="relative"
          style={{ height: (TIMELINE_END - TIMELINE_START) * HOUR_HEIGHT + 24 }}
        >
          {/* Hour grid lines & time labels */}
          {hours.map((hour) => (
            <div
              key={hour}
              style={{ top: (hour - TIMELINE_START) * HOUR_HEIGHT }}
              className="absolute inset-x-0 flex items-center gap-3"
            >
              <span className="w-11 shrink-0 text-[11px] font-medium text-[var(--admin-muted)] tabular-nums">
                {formatHour(hour)}
              </span>
              <div className="h-px flex-1 bg-[var(--admin-border)]" />
            </div>
          ))}

          {/* Dashed current-time line */}
          {isSameDay(selectedDate, today) && (
            <div
              style={{ top: lineTop + 8 }}
              aria-hidden="true"
              className="pointer-events-none absolute right-0 left-12 z-20 flex items-center"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#F5B9DB] ring-2 ring-[#111111] dark:ring-white" />
              <div className="h-0 flex-1 border-t border-dashed border-[#111111]/60 dark:border-white/55" />
            </div>
          )}

          {/* Event cards positioned along the timeline */}
          <div className="absolute top-2 right-0 bottom-2 left-14">
            {dayEvents.length === 0 ? (
              <div className="flex h-full items-center justify-center rounded-[14px] border border-dashed border-[var(--admin-border)] px-4 text-center text-xs text-[var(--admin-muted)]">
                No placement drives scheduled for this day.
              </div>
            ) : (
              dayEvents.map((ev) => {
                const startHour = Math.min(TIMELINE_END - 1, Math.max(TIMELINE_START, hourOf(ist(ev.startAt).time)));
                const endHour = Math.min(TIMELINE_END, hourOf(ist(ev.endAt).time));
                const top = (startHour - TIMELINE_START) * HOUR_HEIGHT;
                const height = Math.max(
                  58,
                  (endHour - startHour) * HOUR_HEIGHT - 4
                );

                return (
                  <article
                    key={ev.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => openForm(ev)}
                    onKeyDown={(e) => e.key === 'Enter' && openForm(ev)}
                    style={{
                      top,
                      height,
                      backgroundColor: PASTEL_EVENT_BG[ev.color],
                    }}
                    className="absolute inset-x-0 z-10 flex flex-col justify-center overflow-hidden rounded-[14px] px-3.5 py-2 text-[#111111]"
                  >
                    <p className="truncate text-xs font-semibold leading-tight">
                      {ev.title}
                    </p>
                    <p className="mt-1 truncate text-[11px] font-medium text-[#111111]/75 tabular-nums">
                      {ev.company} · {ist(ev.startAt).time}–{ist(ev.endAt).time}
                    </p>
                    <p className="truncate text-[11px] text-[#111111]/65">
                      {statusOf(ev)}{ev.location && ` · ${ev.location}`}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        </div>

        {loadError && <p role="alert" className="text-xs text-red-500">{loadError}</p>}

        {onViewAllDetails && (
        <button
          type="button"
          onClick={onViewAllDetails}
          className="flex h-10 w-full items-center justify-center rounded-full bg-[var(--admin-primary-bg)] text-xs font-medium text-[var(--admin-primary-fg)] transition-opacity duration-150 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
        >
          View all details
        </button>
        )}
      </section>

      {/* Flat inline Add Event modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.button
              type="button"
              aria-label="Close modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-black/50"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-event-title"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: ADMIN_MOTION.easeOut }}
              className="relative z-10 w-full max-h-full max-w-md overflow-y-auto rounded-[18px] bg-[var(--admin-bg)] p-6 text-[var(--admin-text)] border border-[var(--admin-border)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3
                  id="add-event-title"
                  className="font-display text-lg font-semibold"
                >
                  {editing ? 'Edit placement drive' : 'Add placement drive'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close dialog"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--admin-surface)] text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">
                  Drive title
                  <input
                    required
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="e.g. Backend Technical Round"
                    className="h-10 rounded-full bg-[var(--admin-surface)] px-4 text-sm text-[var(--admin-text)] placeholder:text-[var(--admin-muted)] focus:outline-none focus:ring-2 focus:ring-[#F5B9DB]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">
                  Company
                  <input
                    required
                    type="text"
                    value={companyInput}
                    onChange={(e) => setCompanyInput(e.target.value)}
                    placeholder="e.g. Razorpay Campus"
                    className="h-10 rounded-full bg-[var(--admin-surface)] px-4 text-sm text-[var(--admin-text)] placeholder:text-[var(--admin-muted)] focus:outline-none focus:ring-2 focus:ring-[#F5B9DB]"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">
                    Location
                    <input
                      type="text"
                      value={locationInput}
                      onChange={(e) => setLocationInput(e.target.value)}
                      placeholder="Seminar Hall A"
                      className="h-10 rounded-full bg-[var(--admin-surface)] px-4 text-sm text-[var(--admin-text)] placeholder:text-[var(--admin-muted)] focus:outline-none focus:ring-2 focus:ring-[#F5B9DB]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">
                    Start time
                    <input
                      type="time"
                      value={startInput}
                      onChange={(e) => setStartInput(e.target.value)}
                      className="h-10 rounded-full bg-[var(--admin-surface)] px-4 text-sm text-[var(--admin-text)] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F5B9DB]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">Date<input required type="date" value={dateInput} onChange={(e) => setDateInput(e.target.value)} className="min-h-10 rounded-2xl bg-[var(--admin-surface)] px-4 py-2 text-sm text-[var(--admin-text)]" /></label>
                  <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">End time<input required type="time" value={endInput} onChange={(e) => setEndInput(e.target.value)} className="min-h-10 rounded-2xl bg-[var(--admin-surface)] px-4 py-2 text-sm text-[var(--admin-text)]" /></label>
                </div>
                <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--admin-muted)]">Notes<textarea rows={2} value={notesInput} onChange={(e) => setNotesInput(e.target.value)} className="min-h-10 rounded-2xl bg-[var(--admin-surface)] px-4 py-2 text-sm text-[var(--admin-text)]" /></label>
                {editing && (
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2"><input type="checkbox" checked={cancelledInput} onChange={(e) => setCancelledInput(e.target.checked)} />Cancelled</label>
                    <button type="button" disabled={saving} onClick={() => window.confirm('Delete this drive?') && void send('DELETE')} className="font-medium text-red-500">Delete drive</button>
                  </div>
                )}
                {error && <p role="alert" className="text-xs text-red-500">{error}</p>}

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-medium text-[var(--admin-muted)]">
                    Card colour
                  </span>
                  <div className="flex items-center gap-2">
                    {(['pink', 'yellow', 'olive', 'blue'] as PastelKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setColorInput(key)}
                        aria-label={`${key} card colour`}
                        aria-pressed={colorInput === key}
                        style={{ backgroundColor: PASTEL_EVENT_BG[key] }}
                        className={`h-7 w-7 rounded-full transition-transform ${
                          colorInput === key
                            ? 'scale-110 ring-2 ring-[var(--admin-text)] ring-offset-2 ring-offset-[var(--admin-bg)]'
                            : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="h-10 rounded-full bg-[var(--admin-surface)] px-5 text-sm font-medium text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="h-10 rounded-full bg-[var(--admin-primary-bg)] px-5 text-sm font-medium text-[var(--admin-primary-fg)] hover:opacity-90"
                  >
                    {saving ? 'Saving…' : 'Save drive'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </aside>
  );
}
