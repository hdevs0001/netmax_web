import 'server-only'
import { BetaAnalyticsDataClient, type protos } from '@google-analytics/data'
import { db } from './db'
import { HttpError } from './http'

type Request = protos.google.analytics.data.v1beta.IRunReportRequest
export type Range = { startDate: string; endDate: string }

function config() {
  const { GA4_PROPERTY_ID: id, GA4_CLIENT_EMAIL: client_email, GA4_PRIVATE_KEY: key } = process.env
  if (!id || !client_email || !key)
    throw new HttpError(503, 'Google Analytics is not configured. Set GA4_PROPERTY_ID, GA4_CLIENT_EMAIL and GA4_PRIVATE_KEY.')
  return {
    property: `properties/${id}`,
    client: new BetaAnalyticsDataClient({
      credentials: { client_email, private_key: key.replace(/\\n/g, '\n') },
    }),
  }
}

const notAdmin = {
  notExpression: { filter: { fieldName: 'pagePath', stringFilter: { matchType: 'BEGINS_WITH' as const, value: '/admin' } } },
}
const names = (list: string[]) => list.map((name) => ({ name }))
const TOTALS = ['activeUsers', 'totalUsers', 'newUsers', 'sessions', 'screenPageViews', 'engagementRate', 'averageSessionDuration', 'engagedSessions', 'eventCount']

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
    run(['date'], ['activeUsers', 'sessions', 'screenPageViews'], { orderBys: [{ dimension: { dimensionName: 'date' } }], limit: 400 }),
    run(['sessionDefaultChannelGroup'], ['sessions', 'activeUsers']),
    run(['pagePath', 'pageTitle'], ['screenPageViews', 'activeUsers'], { limit: 500 }),
    run(['landingPage'], ['sessions', 'activeUsers']),
    run(['deviceCategory'], ['activeUsers', 'sessions']),
    run(['country', 'city'], ['activeUsers', 'sessions']),
    run(['eventName'], ['eventCount', 'keyEvents'], { limit: 20 }),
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

export async function getReport(range: Range, previous: Range | null, refresh: boolean) {
  const { property } = config()
  const cacheKey = JSON.stringify([property, range, previous])
  const hit = await db().analyticsCache.findUnique({ where: { cacheKey } })
  if (hit && !refresh && hit.expiresAt > new Date())
    return { ...(hit.payload as Awaited<ReturnType<typeof build>>), fetchedAt: hit.fetchedAt, stale: false }
  try {
    const payload = await build(range, previous)
    const fetchedAt = new Date()
    const data = { payload, fetchedAt, expiresAt: new Date(fetchedAt.getTime() + (Number(process.env.GA4_CACHE_MINUTES) || 10) * 60_000) }
    await db().analyticsCache.upsert({ where: { cacheKey }, create: { cacheKey, ...data }, update: data })
    return { ...payload, fetchedAt, stale: false }
  } catch (error) {
    console.error('GA4 report failed', error)
    if (hit) return { ...(hit.payload as Awaited<ReturnType<typeof build>>), fetchedAt: hit.fetchedAt, stale: true }
    throw new HttpError(502, 'Google Analytics could not be reached. Check the credentials and property access.')
  }
}

export async function getRealtimeUsers() {
  try {
    const { client, property } = config()
    const [res] = await client.runRealtimeReport({ property, metrics: names(['activeUsers']) })
    return Number(res.rows?.[0]?.metricValues?.[0]?.value ?? 0)
  } catch {
    return null
  }
}

/** Blog page views: last 7 complete days against the 7 before. */
export async function getBlogVisits() {
  const { client, property } = config()
  const today = new Date(Date.now() + 19_800_000).toISOString().slice(0, 10)
  const cacheKey = JSON.stringify([property, 'blog', today])
  const hit = await db().analyticsCache.findUnique({ where: { cacheKey } })
  type Visits = { views: number; previous: number; daily: Array<{ date: string; views: number }> }
  if (hit && hit.expiresAt > new Date()) return hit.payload as Visits
  try {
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
    const payload: Visits = { views: sum(days.slice(7)), previous: sum(days.slice(0, 7)), daily: days.slice(7) }
    const data = { payload, fetchedAt: new Date(), expiresAt: new Date(Date.now() + 10 * 60_000) }
    await db().analyticsCache.upsert({ where: { cacheKey }, create: { cacheKey, ...data }, update: data })
    return payload
  } catch (error) {
    console.error('GA4 blog report failed', error)
    if (hit) return hit.payload as Visits
    throw new HttpError(502, 'Google Analytics could not be reached.')
  }
}
