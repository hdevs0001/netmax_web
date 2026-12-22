import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Control — Netmax Admin',
};

export default function AdminControlPage() {
  return (
    <section aria-labelledby="page-heading" className="pt-2">
      <h1
        id="page-heading"
        className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold text-[var(--admin-text)]"
      >
        Admin Control
      </h1>
    </section>
  );
}
