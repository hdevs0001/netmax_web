'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ADMIN_MOTION,
  normalizeAdminPath,
  type AdminNavItem,
} from '@/lib/admin-nav';
import type { SearchFilterKey } from '@/data/admin-placeholder';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopBar } from './AdminTopBar';

interface AdminSearchContextValue {
  searchQuery: string;
  activeFilters: SearchFilterKey[];
}

const AdminSearchContext = createContext<AdminSearchContextValue>({
  searchQuery: '',
  activeFilters: [],
});

export function useAdminContext() {
  return useContext(AdminSearchContext);
}

interface AdminShellProps {
  children: React.ReactNode;
}

const SIDEBAR_STORAGE_KEY = 'netmax-admin-sidebar-collapsed';

export function AdminShell({ children }: AdminShellProps) {
  const rawPathname = usePathname() ?? '/admin';
  const pathname: AdminNavItem['href'] = normalizeAdminPath(rawPathname);

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<SearchFilterKey[]>([]);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true');
    } catch {
      // Ignore storage restrictions.
    }
  }, []);

  const toggleCollapse = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage restrictions.
      }
      return next;
    });
  }, []);

  const toggleFilter = useCallback((key: SearchFilterKey) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  }, []);

  const handleLogoutClick = useCallback(async () => {
    setLogoutError(false);
    const response = await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null);
    // 401 means the session has already ended.
    if (response?.ok || response?.status === 401) window.location.assign('/admin-login');
    else setLogoutError(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AdminSearchContext.Provider value={{ searchQuery, activeFilters }}>
        <div className="admin-theme flex h-dvh w-full overflow-hidden bg-[var(--admin-bg)] text-[var(--admin-text)]">
          <AdminSidebar
            pathname={pathname}
            collapsed={collapsed}
            onToggleCollapse={toggleCollapse}
            mobileOpen={mobileOpen}
            onCloseMobile={() => setMobileOpen(false)}
            onLogoutClick={handleLogoutClick}
          />

          <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
            <AdminTopBar
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              activeFilters={activeFilters}
              onToggleFilter={toggleFilter}
              onOpenMobileMenu={() => setMobileOpen(true)}
              onLogoutClick={handleLogoutClick}
            />

            <main
              className="admin-scroll flex-1 overflow-y-auto bg-[var(--admin-bg)]"
              tabIndex={-1}
            >
              <div className="mx-auto w-full max-w-[1440px] px-4 pt-2 pb-10 sm:px-6 lg:px-7">
                <motion.div
                  key={pathname}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={ADMIN_MOTION.pageEnter}
                >
                  {children}
                </motion.div>
              </div>
            </main>
          </div>

          <AnimatePresence>
            {logoutError && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16, ease: ADMIN_MOTION.easeOut }}
                className="fixed right-5 bottom-5 z-50 rounded-full bg-[var(--admin-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--admin-primary-fg)]"
              >
                Logout failed. Check your connection and try again.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AdminSearchContext.Provider>
    </MotionConfig>
  );
}
