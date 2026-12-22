import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Carousel Images — Netmax Admin',
};

export default function CarouselImagesPage() {
  return (
    <section aria-labelledby="page-heading" className="pt-2">
      <h1
        id="page-heading"
        className="border-b border-[var(--admin-border)] pb-5 font-display text-h3 font-semibold text-[var(--admin-text)]"
      >
        Carousel Images
      </h1>
    </section>
  );
}
