import type { Metadata } from 'next';
import { DrivesManager } from '@/components/admin/drives/DrivesManager';

export const metadata: Metadata = {
  title: 'Placement Drives — Netmax Admin',
};

export default function PlacementDrivesPage() {
  return (
    <section aria-labelledby="page-heading" className="pt-2">
      <h1
        id="page-heading"
        className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold text-[var(--admin-text)]"
      >
        Placement Drives
      </h1>
      <DrivesManager />
    </section>
  );
}
