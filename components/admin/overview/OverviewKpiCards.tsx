'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { BlogVisits } from './BlogVisits';
import type { SearchFilterKey } from '@/data/admin-placeholder';
import { CrossDecor, HeartDecor, StarburstDecor, TriangleDecor } from './CardDecorShapes';

interface Summary {
  courses: { total: number; published: number; draft: number; categories: Record<string, number> };
  drives: { upcoming: number; ongoing: number; completed: number };
  leads: { total: number; week: number };
}

function Card({ title, color, dimmed, decor, href, action, children }: {
  title: string; color: string; dimmed: boolean; decor: ReactNode;
  href?: string; action?: string; children: ReactNode;
}) {
  return (
    <article
      style={{ backgroundColor: color }}
      className={`relative overflow-hidden rounded-[18px] p-5 text-[#111111] transition-opacity ${dimmed ? 'opacity-45' : ''}`}
    >
      {decor}
      <div className="relative z-10 flex h-full flex-col justify-between gap-4">
        <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
        {children}
        {href && <Link href={href} className="text-xs font-semibold underline underline-offset-4">{action}</Link>}
      </div>
    </article>
  );
}

function Figures({ items }: { items: Array<[string, number | undefined]> }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map(([label, value]) => (
        <div key={label}>
          <p className="font-display text-[1.75rem] font-bold leading-none tabular-nums">{value ?? '–'}</p>
          <p className="mt-1.5 text-xs font-medium text-[#111111]/70">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function OverviewKpiCards({ activeFilters }: { activeFilters: SearchFilterKey[] }) {
  const [data, setData] = useState<Summary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch('/api/admin/overview')
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setData(await res.json());
      })
      .catch(() => setFailed(true));
  }, []);

  const dim = (key: SearchFilterKey) => activeFilters.length > 0 && !activeFilters.includes(key);

  return (
    <div className="flex flex-col gap-2">
      {failed && <p role="alert" className="text-xs text-red-500">Could not load the summary. Refresh to try again.</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card title="Courses" color="#F6D869" dimmed={dim('Courses')} decor={<CrossDecor />} href="/admin/courses" action="View all courses">
          <Figures items={[['Total', data?.courses.total], ['Published', data?.courses.published], ['Draft', data?.courses.draft]]} />
          <p className="text-xs text-[#111111]/70">
            {data && Object.entries(data.courses.categories).map(([k, v]) => `${k}: ${v}`).join(' · ')}
          </p>
        </Card>
        <Card title="Blog visits" color="#F5B9DB" dimmed={dim('Blog')} decor={<HeartDecor />} href="/admin/analytics" action="View full analytics">
          <BlogVisits />
        </Card>
        <Card title="Placement drives" color="#9CAD6B" dimmed={dim('Drives')} decor={<TriangleDecor />} href="/admin/placement-drives" action="Manage drives">
          <Figures items={[['Upcoming', data?.drives.upcoming], ['Ongoing', data?.drives.ongoing], ['Completed', data?.drives.completed]]} />
        </Card>
        <Card title="Leads" color="#B6CCEB" dimmed={false} decor={<StarburstDecor />} href="/admin/leads" action="View leads">
          <Figures items={[['Total', data?.leads.total], ['Last 7 days', data?.leads.week]]} />
        </Card>
      </div>
    </div>
  );
}
