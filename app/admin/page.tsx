import type { Metadata } from 'next';
import { OverviewClient } from '@/components/admin/overview/OverviewClient';

export const metadata: Metadata = {
  title: 'Overview — Netmax Admin',
};

export default function AdminOverviewPage() {
  return <OverviewClient />;
}
