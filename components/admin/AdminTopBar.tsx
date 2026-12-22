'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LogOut, Menu, Search, X } from 'lucide-react';
import { ADMIN_MOTION } from '@/lib/admin-nav';
import {
  SEARCH_FILTER_OPTIONS,
  type SearchFilterKey,
} from '@/data/admin-placeholder';
import { LiveClock } from './LiveClock';
import { ThemeToggle } from './ThemeToggle';

interface AdminTopBarProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  activeFilters: SearchFilterKey[];
  onToggleFilter: (key: SearchFilterKey) => void;
  onOpenMobileMenu: () => void;
  onLogoutClick: () => void;
}

export function AdminTopBar({
  searchQuery,
  onSearchQueryChange,
  activeFilters,
  onToggleFilter,
  onOpenMobileMenu,
  onLogoutClick,
}: AdminTopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const logoutButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        avatarButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    logoutButtonRef.current?.focus();

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    setMenuOpen(false);
    avatarButtonRef.current?.focus();
    onLogoutClick();
  };

  return (
    <header className="sticky top-0 z-20 shrink-0 bg-[var(--admin-bg)] px-4 pt-4 pb-3 sm:px-6 lg:px-7">
      <div className="flex flex-wrap items-center justify-between gap-3 xl:flex-nowrap">
        {/* Left: Mobile trigger + round pink search button + pill search bar with filter chips */}
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--admin-surface)] text-[var(--admin-text)] transition-colors hover:bg-[var(--admin-surface-alt)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB] md:hidden"
          >
            <Menu className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => searchInputRef.current?.focus()}
            aria-label="Focus search"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5B9DB] text-[#111111] transition-transform duration-150 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--admin-text)]"
          >
            <Search className="h-[17px] w-[17px]" strokeWidth={2} />
          </button>

          <div className="flex h-11 min-w-0 flex-1 max-w-[660px] items-center gap-2 rounded-full bg-[var(--admin-surface)] pr-2 pl-4">
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search Netmax..."
              aria-label="Search Netmax admin"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--admin-text)] placeholder:text-[var(--admin-muted)] focus:outline-none"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchQueryChange('')}
                aria-label="Clear search"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--admin-muted)] transition-colors hover:bg-[var(--admin-surface-alt)] hover:text-[var(--admin-text)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Filter chips inside pill search field */}
            <div
              role="group"
              aria-label="Filter scope"
              className="hidden shrink-0 items-center gap-1 sm:flex"
            >
              {SEARCH_FILTER_OPTIONS.map((chip) => {
                const isActive = activeFilters.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => onToggleFilter(chip)}
                    aria-pressed={isActive}
                    className={`h-7 rounded-full px-3 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB] ${
                      isActive
                        ? 'bg-[var(--admin-primary-bg)] text-[var(--admin-primary-fg)]'
                        : 'bg-[var(--admin-chip-bg)] text-[var(--admin-muted)] hover:text-[var(--admin-text)]'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live date & time + theme switch + avatar menu */}
        <div className="flex shrink-0 items-center gap-3">
          <LiveClock />
          <ThemeToggle />

          <div ref={menuContainerRef} className="relative shrink-0">
            <button
              ref={avatarButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Admin account menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--admin-primary-bg)] font-display text-sm font-semibold tracking-tight text-[var(--admin-primary-fg)] transition-opacity duration-150 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
            >
              AD
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="menu"
                  aria-label="Account actions"
                  initial={{ opacity: 0, y: -4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ duration: 0.15, ease: ADMIN_MOTION.easeOut }}
                  style={{ transformOrigin: 'top right' }}
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-[18px] border border-[var(--admin-border)] bg-[var(--admin-surface)] p-1.5"
                >
                  <button
                    ref={logoutButtonRef}
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-left text-sm font-medium text-[var(--admin-text)] transition-colors duration-150 hover:bg-[var(--admin-surface-alt)] focus:bg-[var(--admin-surface-alt)] focus:outline-none"
                  >
                    <LogOut className="h-4 w-4 shrink-0 text-[var(--admin-muted)]" strokeWidth={1.7} />
                    <span className="whitespace-nowrap">Logout</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile filter chips row */}
      <div
        role="group"
        aria-label="Filter scope"
        className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:hidden"
      >
        {SEARCH_FILTER_OPTIONS.map((chip) => {
          const isActive = activeFilters.includes(chip);
          return (
            <button
              key={chip}
              type="button"
              onClick={() => onToggleFilter(chip)}
              aria-pressed={isActive}
              className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                isActive
                  ? 'bg-[var(--admin-primary-bg)] text-[var(--admin-primary-fg)]'
                  : 'bg-[var(--admin-surface)] text-[var(--admin-muted)]'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>
    </header>
  );
}
