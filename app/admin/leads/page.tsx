import type { Metadata } from 'next';
import { db } from '@/lib/server/db';
import { requireAdminPage } from '@/lib/server/auth';

export const metadata: Metadata = { title: 'Leads — Netmax Admin' };
export const dynamic = 'force-dynamic';

export default async function LeadsPage() {
  await requireAdminPage();
  const leads = await db().lead.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  return (
    <section aria-labelledby="page-heading" className="pt-2 text-[var(--admin-text)]">
      <h1 id="page-heading" className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold">
        Leads
      </h1>
      <p className="mt-4 text-xs text-[var(--admin-muted)]">Latest 200, newest first (India time).</p>
      <div className="mt-2 overflow-x-auto rounded-[18px] bg-[var(--admin-surface)] p-4">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-xs text-[var(--admin-muted)]">
            <tr>{['Received', 'Name', 'Phone', 'Email', 'Course', 'Request', 'Message'].map((h) => <th key={h} className="p-2 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id} className="border-t border-[var(--admin-border)] align-top">
                <td className="p-2 tabular-nums">{l.createdAt.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
                <td className="p-2 font-medium">{l.name}</td>
                <td className="p-2"><a href={`tel:${l.phone}`} className="underline">{l.phone}</a></td>
                <td className="p-2">{l.email}</td>
                <td className="p-2">{l.courseName || l.courseSlug}</td>
                <td className="p-2">{l.intent}</td>
                <td className="max-w-64 break-words p-2">{l.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {leads.length === 0 && <p className="p-4 text-center text-sm text-[var(--admin-muted)]">No leads yet.</p>}
      </div>
    </section>
  );
}
