"use client";

import { useRouter } from "next/navigation";
import { useAdminContext } from "@/components/admin/AdminShell";
import { OverviewKpiCards } from "@/components/admin/overview/OverviewKpiCards";
import { RecentBlogPostsPanel } from "@/components/admin/overview/RecentBlogPostsPanel";
import { OverviewRightRail } from "@/components/admin/overview/OverviewRightRail";
import { OVERVIEW_SUMMARY_LINE } from "@/data/admin-placeholder";

export function OverviewClient() {
  const { searchQuery, activeFilters } = useAdminContext();
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_336px] xl:gap-6">
      <div className="flex min-w-0 flex-col gap-6">
        <header className="flex flex-col gap-1.5 pt-1">
          <h1 className="font-display text-[clamp(2rem,3vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--admin-text)]">
            Hello, Admin
          </h1>
          <p className="text-sm text-[var(--admin-muted)] sm:text-[0.9375rem]">
            {OVERVIEW_SUMMARY_LINE}
          </p>
        </header>

        <OverviewKpiCards activeFilters={activeFilters} />

        <RecentBlogPostsPanel searchQuery={searchQuery} />
      </div>

      <div className="min-w-0 xl:pt-2">
        <OverviewRightRail
          onViewAllDetails={() => router.push("/admin/placement-drives")}
        />
      </div>
    </div>
  );
}
