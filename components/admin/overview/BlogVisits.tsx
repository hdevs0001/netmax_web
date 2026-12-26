'use client';

import { useEffect, useState } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

interface Visits { views: number; previous: number; daily: Array<{ date: string; views: number }> }

export function BlogVisits() {
  const [data, setData] = useState<Visits | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch('/api/admin/analytics/blog')
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) throw new Error(body.error);
        setData(body);
      })
      .catch((e: Error) => setError(e.message));
  }, []);
  if (error) return <p className="text-sm">{error}</p>;
  if (!data) return <p className="text-sm">Loading…</p>;
  const change = data.previous ? ((data.views - data.previous) / data.previous) * 100 : null;
  return (
    <>
      <p className="text-sm">
        <strong className="font-display text-2xl tabular-nums">{data.views.toLocaleString('en-IN')}</strong> views, last 7 days
        <span className="block text-xs">Previous 7: {data.previous.toLocaleString('en-IN')}{change !== null && ` (${change >= 0 ? '+' : ''}${change.toFixed(1)}%)`}</span>
      </p>
      <div className="h-24">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.daily}>
            <XAxis dataKey="date" fontSize={10} />
            <Tooltip />
            <Line dataKey="views" stroke="#111111" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
