import 'server-only'
import { BetaAnalyticsDataClient, type protos } from '@google-analytics/data'
import { db } from './db'
import { HttpError } from './http'

type Request = protos.google.analytics.data.v1beta.IRunReportRequest
export type Range = { startDate: string; endDate: string }

export function describeError(error: unknown) {
  const { code, message = 'Unknown error' } = (error ?? {}) as { code?: number | string; message?: string }
  const hint =
    code === 7 ? 'Permission denied: add the service account as a Viewer on this property, and enable the Data API.'
    : code === 16 || /DECODER|invalid_grant|private key/i.test(message) ? 'Authentication failed: check the client email and private key.'
    : code === 3 ? 'Invalid request: check the property ID and the report fields.'
    : code === 8 ? 'Google Analytics quota exceeded. Try again later.'
    : 'See the server log for details.'
  const detail = message
    .replace(/-----BEGIN[\s\S]*/g, '[redacted]')
    .replace(/[\w.+-]+@[\w.-]+/g, '[email]')
    .slice(0, 400)
  return { code: code ?? null, hint, detail }
}

function config() {
  const { GA4_PROPERTY_ID: id, GA4_CLIENT_EMAIL: client_email, GA4_PRIVATE_KEY: key } = process.env
  if (!id || !client_email || !key)
    throw new HttpError(503, 'Google Analytics is not configured. Set GA4_PROPERTY_ID, GA4_CLIENT_EMAIL and GA4_PRIVATE_KEY.')
  if (!/^\d+$/.test(id.trim()))
    throw new HttpError(503, 'GA4_PROPERTY_ID must be the numeric property ID, not the G- measurement ID.')
  return {
    property: `properties/${id.trim()}`,
    client: new BetaAnalyticsDataClient({
      credentials: { client_email, private_key: key.trim().replace(/^"|"$/g, '').replace(/\\n/g, '\n') },
    }),
  }
}

const notAdmin = {
  notExpression: { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'BEGINS_WITH' as const, value: '/admin' } } },
}
const names = (list: string[]) => list.map((name) => ({ name }))
const TOTALS = ['activeUsers', 'totalUsers', 'newUsers', 'sessions', 'screenPageViews', 'engagementRate', 'averageSessionDuration', 'engagedSessions', 'eventCount']

const REPORTS = {
  totals: { dimensions: [] as string[], metrics: TOTALS },
  trend: { dimensions: ['date'], metrics: ['activeUsers', 'sessions', 'screenPageViews'] },
  channels: { dimensions: ['sessionDefaultChannelGroup'], metrics: ['sessions', 'activeUsers'] },
  pages: { dimensions: ['pagePath', 'pageTitle'], metrics: ['screenPageViews', 'activeUsers'] },
  landing: { dimensions: ['landingPage'], metrics: ['sessions', 'activeUsers'] },
  devices: { dimensions: ['deviceCategory'], metrics: ['activeUsers', 'sessions'] },
  places: { dimensions: ['country', 'city'], metrics: ['activeUsers', 'sessions'] },
  events: { dimensions: ['eventName'], metrics: ['eventCount', 'keyEvents'] },
}

/** Runs each report on its own, so a rejected field combination is named. */
export async function diagnoseGoogle() {
  const env = Object.fromEntries(
    ['GA4_PROPERTY_ID', 'GA4_CLIENT_EMAIL', 'GA4_PRIVATE_KEY'].map((k) => [k, !!process.env[k]]),
  )
  const checks: Record<string, unknown> = {}
  try {
    const { client, property } = config()
    const test = async (name: string, dimensions: string[], metrics: string[]) => {
      try {
        await client.runReport({
          property, dateRanges: [{ startDate: '7daysAgo', endDate: 'yesterday' }],
          dimensions: names(dimensions), metrics: names(metrics), dimensionFilter: notAdmin, limit: 1,
        })
        checks[name] = 'ok'
        return true
      } catch (error) {
        console.error(`GA4 diagnostic "${name}" failed`, error)
        checks[name] = describeError(error)
        return false
      }
    }
    // The minimal request covers authentication and property access.
    if (await test('minimal', [], ['activeUsers']))
      for (const [name, r] of Object.entries(REPORTS)) await test(name, r.dimensions, r.metrics)
  } catch (error) {
    checks.config = error instanceof HttpError ? error.message : describeError(error)
  }
  return { env, checks }
}

async function build(range: Range, previous: Range | null) {
  const { client, property } = config()
  const run = async (dimensions: string[], metrics: string[], extra: Request = {}) => {
    const [res] = await client.runReport({
      property,
      dateRanges: [range],
      dimensions: names(dimensions),
      metrics: names(metrics),
      dimensionFilter: notAdmin,
      orderBys: [{ metric: { metricName: metrics[0] }, desc: true }],
      limit: 10,
      ...extra,
    })
    return (res.rows ?? []).map((r) => [
      ...(r.dimensionValues ?? []).map((v) => v.value ?? ''),
      ...(r.metricValues ?? []).map((v) => v.value ?? '0'),
    ])
  }
  const [totals, before, trend, channels, pages, landing, devices, places, events] = await Promise.all([
    run([], TOTALS),
    previous ? run([], TOTALS, { dateRanges: [previous] }) : null,
    run(REPORTS.trend.dimensions, REPORTS.trend.metrics, { orderBys: [{ dimension: { dimensionName: 'date' } }], limit: 400 }),
    run(REPORTS.channels.dimensions, REPORTS.channels.metrics),
    run(REPORTS.pages.dimensions, REPORTS.pages.metrics, { limit: 500 }),
    run(REPORTS.landing.dimensions, REPORTS.landing.metrics),
    run(REPORTS.devices.dimensions, REPORTS.devices.metrics),
    run(REPORTS.places.dimensions, REPORTS.places.metrics),
    run(REPORTS.events.dimensions, REPORTS.events.metrics, { limit: 20 }),
  ])
  const under = (prefix: string) => pages.filter(([p]) => p === prefix || p.startsWith(`${prefix}/`)).slice(0, 10)
  const table = (title: string, columns: string[], rows: string[][]) => ({ title, columns, rows })
  return {
    totals: TOTALS.map((key, i) => ({ key, value: Number(totals[0]?.[i] ?? 0), previous: before?.[0] ? Number(before[0][i]) : null })),
    trend: trend.map(([date, users, sessions, views]) => ({ date: `${date.slice(4, 6)}/${date.slice(6)}`, users: +users, sessions: +sessions, views: +views })),
    tables: [
      table('Traffic acquisition', ['Channel', 'Sessions', 'Active users'], channels),
      table('Most visited pages', ['Path', 'Title', 'Views', 'Active users'], pages.slice(0, 10)),
      table('Top landing pages', ['Path', 'Sessions', 'Active users'], landing),
      table('Top blog pages', ['Path', 'Title', 'Views', 'Active users'], under('/blog')),
      table('Popular courses', ['Path', 'Title', 'Views', 'Active users'], under('/courses')),
      table('Devices', ['Device', 'Active users', 'Sessions'], devices),
      table('Locations', ['Country', 'City', 'Active users', 'Sessions'], places),
      table('Events', ['Event', 'Count', 'Key events'], events),
    ],
  }
}

type Cached<T> = { data: T; fetchedAt: Date; stale: boolean }

export async function cached<T extends object>(cacheKey: string, refresh: boolean, load: () => Promise<T>): Promise<Cached<T>> {
  const hit = await db()
    .analyticsCache.findUnique({ where: { cacheKey } })
    .catch((error) => (console.error('Analytics cache read failed', error), null))
  if (hit && !refresh && hit.expiresAt > new Date())
    return { data: hit.payload as T, fetchedAt: hit.fetchedAt, stale: false }

  let data: T
  try {
    data = await load()
  } catch (error) {
    console.error('GA4 report failed', error)
    if (hit) return { data: hit.payload as T, fetchedAt: hit.fetchedAt, stale: true }
    throw new HttpError(502, `Google Analytics request failed. ${describeError(error).hint}`)
  }

  const fetchedAt = new Date()
  const minutes = Number(process.env.GA4_CACHE_MINUTES) || 10
  const row = { payload: data as object, fetchedAt, expiresAt: new Date(fetchedAt.getTime() + minutes * 60_000) }
  await db()
    .analyticsCache.upsert({ where: { cacheKey }, create: { cacheKey, ...row }, update: row })
    .catch((error) => console.error('Analytics cache write failed', error))
  return { data, fetchedAt, stale: false }
}

export async function getReport(range: Range, previous: Range | null, refresh: boolean) {
  const { property } = config()
  const { data, fetchedAt, stale } = await cached(JSON.stringify([property, range, previous]), refresh, () => build(range, previous))
  return { ...data, fetchedAt, stale }
}

export async function getRealtimeUsers() {
  try {
    const { client, property } = config()
    const [res] = await client.runRealtimeReport({ property, metrics: names(['activeUsers']) })
    return Number(res.rows?.[0]?.metricValues?.[0]?.value ?? 0)
  } catch (error) {
    console.error('GA4 realtime failed', error)
    return null
  }
}

/** Blog page views: last 7 complete days against the 7 before. */
export async function getBlogVisits() {
  const { client, property } = config()
  const today = new Date(Date.now() + 19_800_000).toISOString().slice(0, 10)
  type Visits = { views: number; previous: number; daily: Array<{ date: string; views: number }> }
  const load = async (): Promise<Visits> => {
    const path = (matchType: 'EXACT' | 'BEGINS_WITH', value: string) => ({
      filter: { fieldName: 'pagePath', stringFilter: { matchType, value } },
    })
    const [res] = await client.runReport({
      property,
      dateRanges: [{ startDate: '14daysAgo', endDate: 'yesterday' }],
      dimensions: names(['date']),
      metrics: names(['screenPageViews']),
      dimensionFilter: { orGroup: { expressions: [path('EXACT', '/blog'), path('BEGINS_WITH', '/blog/')] } },
    })
    const byDate = new Map(res.rows?.map((r) => [r.dimensionValues?.[0]?.value, Number(r.metricValues?.[0]?.value)]))
    const days = Array.from({ length: 14 }, (_, i) => {
      const date = new Date(Date.parse(today) - (14 - i) * 86_400_000).toISOString().slice(0, 10)
      return { date: date.slice(5), views: byDate.get(date.replaceAll('-', '')) ?? 0 }
    })
    const sum = (list: typeof days) => list.reduce((total, d) => total + d.views, 0)
    return { views: sum(days.slice(7)), previous: sum(days.slice(0, 7)), daily: days.slice(7) }
  }
  return (await cached<Visits>(JSON.stringify([property, 'blog', today]), false, load)).data
}
