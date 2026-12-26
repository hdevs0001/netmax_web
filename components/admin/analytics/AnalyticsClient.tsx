'use client';

import { useCallback, useEffect, useState } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface Report {
  totals: Array<{ key: string; value: number; previous: number | null }>;
  trend: Array<{ date: string; users: number; sessions: number; views: number }>;
  tables: Array<{ title: string; columns: string[]; rows: string[][] }>;
  fetchedAt: string; stale: boolean; realtime: number | null; property: string;
}

const LABELS: Record<string, string> = {
  activeUsers: 'Active users', totalUsers: 'Total users', newUsers: 'New users', sessions: 'Sessions',
  screenPageViews: 'Page views', engagementRate: 'Engagement rate', averageSessionDuration: 'Avg. session',
  engagedSessions: 'Engaged sessions', eventCount: 'Events',
};
const format = (key: string, v: number) =>
  key === 'engagementRate' ? `${(v * 100).toFixed(1)}%`
    : key === 'averageSessionDuration' ? `${Math.floor(v / 60)}m ${Math.round(v % 60)}s`
    : v.toLocaleString('en-IN');
const box = 'rounded-[18px] bg-[var(--admin-surface)] p-4';

export function AnalyticsClient() {
  const [days, setDays] = useState('7');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [compare, setCompare] = useState(true);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (refresh: boolean, signal?: AbortSignal) => {
    if (days === 'custom' && !(from && to)) return;
    setLoading(true);
    setError('');
    const params = new URLSearchParams({
      compare: compare ? '1' : '0', refresh: refresh ? '1' : '0',
      ...(days === 'custom' ? { from, to } : { days }),
    });
    try {
      const res = await fetch(`/api/admin/analytics?${params}`, { signal });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      setReport(body);
    } catch (e) {
      if (signal?.aborted) return;
      setReport(null);
      setError(e instanceof Error ? e.message : 'Could not load analytics.');
    }
    setLoading(false);
  }, [days, from, to, compare]);

  useEffect(() => {
    const abort = new AbortController();
    void load(false, abort.signal);
    return () => abort.abort();
  }, [load]);

  return (
    <div className="flex flex-col gap-4 pt-5 text-[var(--admin-text)]">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <select aria-label="Date range" value={days} onChange={(e) => setDays(e.target.value)} className={box}>
          <option value="7">Last 7 days</option><option value="28">Last 28 days</option>
          <option value="90">Last 90 days</option><option value="custom">Custom</option>
        </select>
        {days === 'custom' && (
          <>
            <input type="date" aria-label="From" value={from} onChange={(e) => setFrom(e.target.value)} className={box} />
            <input type="date" aria-label="To" value={to} onChange={(e) => setTo(e.target.value)} className={box} />
          </>
        )}
        <label className="flex items-center gap-2"><input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />Compare with previous period</label>
        <button type="button" disabled={loading} onClick={() => void load(true)} className={box}>Refresh</button>
      </div>
      {error && <p role="alert" className={box}>{error}</p>}
      {loading && <p className={`${box} animate-pulse`}>Loading analytics…</p>}
      {!loading && report && (
        <>
          <p className="text-xs text-[var(--admin-muted)]">
            Property {report.property} · Updated {new Date(report.fetchedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
            {report.stale && ' · Showing saved data because Google Analytics is unavailable'}
          </p>
          <p className={box}>Realtime active users (last 30 minutes): <strong>{report.realtime ?? 'unavailable'}</strong></p>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            {report.totals.map(({ key, value, previous }) => (
              <div key={key} className={box}>
                <p className="text-xs text-[var(--admin-muted)]">{LABELS[key]}</p>
                <p className="font-display text-2xl font-bold tabular-nums">{format(key, value)}</p>
                <p className="text-xs text-[var(--admin-muted)]">{previous ? `${value >= previous ? '+' : ''}${(((value - previous) / previous) * 100).toFixed(1)}%` : '—'}</p>
              </div>
            ))}
          </div>
          <div className={`${box} h-72`}>
            {report.trend.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={report.trend}>
                  <XAxis dataKey="date" fontSize={11} /><YAxis fontSize={11} width={40} /><Tooltip />
                  <Line dataKey="users" name="Active users" stroke="#D9579F" dot={false} />
                  <Line dataKey="sessions" name="Sessions" stroke="#7E9445" dot={false} />
                  <Line dataKey="views" name="Page views" stroke="#5B86C4" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : <p className="text-sm">No traffic in this period.</p>}
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            {report.tables.map((t) => (
              <section key={t.title} className={`${box} min-w-0 overflow-x-auto`}>
                <h2 className="mb-2 font-display font-semibold">{t.title}</h2>
                {t.rows.length ? (
                  <table className="w-full text-left text-xs">
                    <thead className="text-[var(--admin-muted)]"><tr>{t.columns.map((c) => <th key={c} className="p-1.5 font-medium">{c}</th>)}</tr></thead>
                    <tbody>
                      {t.rows.map((row, i) => (
                        <tr key={i} className="border-t border-[var(--admin-border)]">{row.map((cell, j) => <td key={j} className="max-w-56 truncate p-1.5">{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                ) : <p className="text-xs text-[var(--admin-muted)]">No data for this period.</p>}
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
