import type { Metadata } from 'next';
import { AnalyticsClient } from '@/components/admin/analytics/AnalyticsClient';

export const metadata: Metadata = { title: 'Analytics — Netmax Admin' };

export default function AnalyticsPage() {
  return (
    <section aria-labelledby="page-heading" className="pt-2">
      <h1 id="page-heading" className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold text-[var(--admin-text)]">
        Analytics
      </h1>
      <AnalyticsClient />
    </section>
  );
}
