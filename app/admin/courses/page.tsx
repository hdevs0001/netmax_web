import type { Metadata } from 'next';
import { courses } from '@/data/courses';

export const metadata: Metadata = {
  title: 'Courses — Netmax Admin',
};

export default function CoursesPage() {
  return (
    <section aria-labelledby="page-heading" className="pt-2">
      <h1
        id="page-heading"
        className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold text-[var(--admin-text)]"
      >
        Courses
      </h1>
      <div className="mt-5 overflow-x-auto rounded-[18px] bg-[var(--admin-surface)] p-4 text-[var(--admin-text)]">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="text-xs text-[var(--admin-muted)]">
            <tr>{['Course', 'Category', 'Duration', 'Status'].map((h) => <th key={h} className="p-2 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.slug} className="border-t border-[var(--admin-border)]">
                <td className="p-2 font-medium">{c.card.title}</td>
                <td className="p-2">{c.card.category}</td>
                <td className="p-2">{c.card.durationLabel}</td>
                <td className="p-2 capitalize">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
