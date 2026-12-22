'use client';

import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BLOG_VISITS_SUMMARY,
  CAROUSEL_IMAGES_SUMMARY,
  COURSES_SUMMARY,
  PLACEMENT_DRIVES_SUMMARY,
  type SearchFilterKey,
} from '@/data/admin-placeholder';
import {
  CrossDecor,
  HeartDecor,
  StarburstDecor,
  TriangleDecor,
} from './CardDecorShapes';

interface OverviewKpiCardsProps {
  activeFilters: SearchFilterKey[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
  unit: string;
}

function FlatChartTooltip({ active, payload, label, unit }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value;
  return (
    <div className="rounded-full bg-[#111111] px-3 py-1 text-xs font-medium text-white tabular-nums">
      {label}: {val?.toLocaleString()} {unit}
    </div>
  );
}

export function OverviewKpiCards({ activeFilters }: OverviewKpiCardsProps) {
  const [chartsReady, setChartsReady] = useState(false);
  useEffect(() => { setChartsReady(true); }, []);
  const isDimmed = (key: SearchFilterKey) =>
    activeFilters.length > 0 && !activeFilters.includes(key);

  const todayPoint = BLOG_VISITS_SUMMARY.chart.find(
    (d) => d.day === BLOG_VISITS_SUMMARY.todayKey
  );

  return (
    <div className="flex flex-col gap-4">
      {/* Row 1: Yellow Courses card + wider Pink Blog visits card */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.42fr)]">
        {/* Yellow Courses Card */}
        <article
          className={`relative overflow-hidden rounded-[18px] bg-[#F6D869] p-5 text-[#111111] transition-opacity duration-200 ${
            isDimmed('Courses') ? 'opacity-45' : 'opacity-100'
          }`}
        >
          <CrossDecor />

          <div className="relative z-10 flex h-full flex-col justify-between gap-4">
            <h2 className="font-display text-lg font-semibold tracking-tight text-[#111111]">
              Courses
            </h2>

            <div className="grid grid-cols-3 gap-2">
              {COURSES_SUMMARY.figures.map((fig) => (
                <div key={fig.label}>
                  <p className="font-display text-2xl font-bold leading-none text-[#111111] tabular-nums">
                    {fig.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#111111]/70">
                    {fig.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="h-[108px] w-full">
              {chartsReady && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={COURSES_SUMMARY.chart}
                  margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
                >
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#111111', fontSize: 11, opacity: 0.65 }}
                  />
                  <YAxis hide domain={[0, 34]} />
                  <Tooltip
                    cursor={{ fill: 'rgba(17,17,17,0.06)', radius: 6 }}
                    content={<FlatChartTooltip unit="courses" />}
                  />
                  <Bar
                    dataKey="count"
                    fill="#111111"
                    barSize={8}
                    radius={[99, 99, 99, 99]}
                  />
                </BarChart>
              </ResponsiveContainer>
              )}
            </div>
          </div>
        </article>

        {/* Wider Pink Blog visits Card */}
        <article
          className={`relative overflow-hidden rounded-[18px] bg-[#F5B9DB] p-5 text-[#111111] transition-opacity duration-200 ${
            isDimmed('Blog') ? 'opacity-45' : 'opacity-100'
          }`}
        >
          <HeartDecor />

          <div className="relative z-10 flex h-full flex-col justify-between gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-lg font-semibold tracking-tight text-[#111111]">
                Blog visits
              </h2>
              <span className="text-xs font-medium text-[#111111]/65">
                Last 7 days
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="font-display text-2xl font-bold leading-none text-[#111111] tabular-nums">
                  {BLOG_VISITS_SUMMARY.average}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#111111]/70">
                  Average
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold leading-none text-[#111111] tabular-nums">
                  {BLOG_VISITS_SUMMARY.minimum}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#111111]/70">
                  Minimum
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold leading-none text-[#111111] tabular-nums">
                  {BLOG_VISITS_SUMMARY.maximum}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#111111]/70">
                  Maximum
                </p>
              </div>
            </div>

            <div className="h-[108px] w-full">
              {chartsReady && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={BLOG_VISITS_SUMMARY.chart}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    vertical={false}
                    stroke="#111111"
                    strokeOpacity={0.12}
                    strokeDasharray="3 4"
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#111111', fontSize: 11, opacity: 0.65 }}
                  />
                  <YAxis hide domain={[800, 5200]} />
                  <Tooltip
                    cursor={{
                      stroke: '#111111',
                      strokeOpacity: 0.25,
                      strokeDasharray: '3 3',
                    }}
                    content={<FlatChartTooltip unit="visits" />}
                  />
                  <Line
                    type="monotone"
                    dataKey="visits"
                    stroke="#111111"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: '#111111', stroke: '#F5B9DB', strokeWidth: 2 }}
                  />
                  {todayPoint && (
                    <ReferenceDot
                      x={todayPoint.day}
                      y={todayPoint.visits}
                      r={6}
                      fill="#111111"
                      stroke="#FFFFFF"
                      strokeWidth={2.5}
                      label={{
                        value: 'Today',
                        position: 'top',
                        fill: '#111111',
                        fontSize: 10,
                        fontWeight: 600,
                        offset: 8,
                      }}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
              )}
            </div>
          </div>
        </article>
      </div>

      {/* Row 2: Olive Placement drives + Blue Carousel images */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Olive Placement drives */}
        <article
          className={`relative overflow-hidden rounded-[18px] bg-[#9CAD6B] p-5 text-[#111111] transition-opacity duration-200 ${
            isDimmed('Drives') ? 'opacity-45' : 'opacity-100'
          }`}
        >
          <TriangleDecor />

          <div className="relative z-10 flex flex-col gap-5">
            <h2 className="font-display text-lg font-semibold tracking-tight text-[#111111]">
              Placement drives
            </h2>

            <div className="grid grid-cols-3 gap-2">
              {PLACEMENT_DRIVES_SUMMARY.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-[1.75rem] font-bold leading-none text-[#111111] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#111111]/75">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Blue Carousel images */}
        <article
          className={`relative overflow-hidden rounded-[18px] bg-[#B6CCEB] p-5 text-[#111111] transition-opacity duration-200 ${
            isDimmed('Images') ? 'opacity-45' : 'opacity-100'
          }`}
        >
          <StarburstDecor />

          <div className="relative z-10 flex flex-col gap-5">
            <h2 className="font-display text-lg font-semibold tracking-tight text-[#111111]">
              Carousel images
            </h2>

            <div className="grid grid-cols-3 gap-2">
              {CAROUSEL_IMAGES_SUMMARY.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-[1.75rem] font-bold leading-none text-[#111111] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#111111]/75">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
