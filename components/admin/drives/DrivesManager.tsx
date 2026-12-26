'use client';

import { useCallback, useEffect, useState } from 'react';
import { OverviewRightRail, ist, statusOf, type Drive } from '@/components/admin/overview/OverviewRightRail';

const TABS = ['All', 'Upcoming', 'Ongoing', 'Completed', 'Cancelled'] as const;
const field = 'h-10 rounded-full bg-[var(--admin-surface)] px-4 text-sm text-[var(--admin-text)]';

export function DrivesManager() {
  const [drives, setDrives] = useState<Drive[] | null>(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<(typeof TABS)[number]>('All');
  const [search, setSearch] = useState('');
  const [date, setDate] = useState('');
  const [editRequest, setEditRequest] = useState<{ drive: Drive | null }>();

  const load = useCallback(() => {
    fetch('/api/admin/placement-drives')
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setDrives(await res.json());
        setError('');
      })
      .catch(() => setError('Could not load drives. Refresh to try again.'));
  }, []);
  useEffect(load, [load]);

  const query = search.trim().toLowerCase();
  const shown = (drives ?? []).filter(
    (d) =>
      (tab === 'All' || statusOf(d) === tab) &&
      (!date || (ist(d.startAt).date <= date && date <= ist(d.endAt).date)) &&
      `${d.title} ${d.company}`.toLowerCase().includes(query),
  );

  return (
    <div className="grid gap-4 pt-5 text-[var(--admin-text)] xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <input type="search" aria-label="Search by company or title" placeholder="Search company or title" value={search} onChange={(e) => setSearch(e.target.value)} className={field} />
          <input type="date" aria-label="Filter by date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          {date && <button type="button" onClick={() => setDate('')} className="text-xs underline">Clear date</button>}
          <button type="button" onClick={() => setEditRequest({ drive: null })} className="ml-auto h-10 rounded-full bg-[var(--admin-primary-bg)] px-5 text-sm font-medium text-[var(--admin-primary-fg)]">Add drive</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-xs font-medium ${tab === t ? 'bg-[#F5B9DB] text-[#111111]' : 'bg-[var(--admin-surface)]'}`}>{t}</button>
          ))}
        </div>
        {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
        <div className="overflow-x-auto rounded-[18px] bg-[var(--admin-surface)] p-4">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs text-[var(--admin-muted)]">
              <tr>{['Drive', 'Company', 'When (IST)', 'Status', ''].map((h) => <th key={h} className="p-2 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d.id} className="border-t border-[var(--admin-border)]">
                  <td className="p-2 font-medium">{d.title}</td>
                  <td className="p-2">{d.company}</td>
                  <td className="p-2 tabular-nums">{ist(d.startAt).date} · {ist(d.startAt).time}–{ist(d.endAt).time}</td>
                  <td className="p-2">{statusOf(d)}</td>
                  <td className="p-2 text-right"><button type="button" onClick={() => setEditRequest({ drive: d })} className="text-xs font-semibold underline">Edit / delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {!error && shown.length === 0 && <p className="p-4 text-center text-sm text-[var(--admin-muted)]">{drives ? 'No drives match.' : 'Loading…'}</p>}
        </div>
      </div>
      <OverviewRightRail editRequest={editRequest} onChanged={load} />
    </div>
  );
}
