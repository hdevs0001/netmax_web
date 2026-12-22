'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, LogOut, X } from 'lucide-react';
import {
  ADMIN_MOTION,
  ADMIN_NAV_GROUPS,
  ADMIN_NAV_ITEMS,
  type AdminNavItem,
} from '@/lib/admin-nav';
import { NetmaxLogoMark } from './NetmaxLogo';

interface TooltipState {
  label: string;
  top: number;
  left: number;
}

interface SidebarContentProps {
  pathname: AdminNavItem['href'];

  collapsed: boolean;
  isMobile?: boolean;
  onCloseMobile?: () => void;
  onLogoutClick: () => void;
  onTooltipChange?: (next: TooltipState | null) => void;
  layoutIdScope: string;
}

function SidebarContent({
  pathname,
  collapsed,
  isMobile = false,
  onCloseMobile,
  onLogoutClick,
  onTooltipChange,
  layoutIdScope,
}: SidebarContentProps) {
  const showLabels = isMobile || !collapsed;

  const handleLinkClick = () => {
    onTooltipChange?.(null);
    if (isMobile) {
      onCloseMobile?.();
    }
  };

  const showTooltip = (el: HTMLElement, label: string) => {
    if (showLabels || !onTooltipChange) return;
    const rect = el.getBoundingClientRect();
    onTooltipChange({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 14,
    });
  };

  const hideTooltip = () => {
    onTooltipChange?.(null);
  };

  return (
    <div className="flex h-full flex-col rounded-[22px] bg-[var(--admin-sidebar)] text-[var(--admin-sidebar-text)]">
      {/* Brand header — logo icon stays anchored horizontally */}
      <div className="flex h-[74px] shrink-0 items-center justify-between px-4">
        <Link
          href="/admin"
          onClick={handleLinkClick}
          className="group flex min-w-0 items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
          aria-label="Netmax Admin home"
          onMouseEnter={(e) => showTooltip(e.currentTarget, 'Netmax')}
          onMouseLeave={hideTooltip}
          onFocus={(e) => showTooltip(e.currentTarget, 'Netmax')}
          onBlur={hideTooltip}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center">
            <NetmaxLogoMark className="h-8 w-8 transition-transform duration-150 group-hover:scale-[1.04]" />
          </span>
          <motion.span
            initial={false}
            animate={{
              opacity: showLabels ? 1 : 0,
              x: showLabels ? 0 : -6,
            }}
            transition={ADMIN_MOTION.labelTransition}
            aria-hidden={!showLabels}
            className={`pl-1.5 font-display text-[1.15rem] font-bold tracking-tight text-white whitespace-nowrap shrink-0 ${
              showLabels ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            Netmax
          </motion.span>
        </Link>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
          >
            <X className="h-5 w-5" strokeWidth={1.7} />
          </button>
        )}
      </div>

      {/* Grouped navigation */}
      <nav
        aria-label="Admin navigation"
        className="sidebar-scroll flex-1 overflow-y-auto overflow-x-hidden px-4 py-2"
        onScroll={hideTooltip}
      >
        <div className="flex flex-col gap-6">
          {ADMIN_NAV_GROUPS.map((groupName) => {
            const items = ADMIN_NAV_ITEMS.filter((item) => item.group === groupName);

            return (
              <div key={groupName} className="flex flex-col gap-1">
                <div className="relative h-6 px-3">
                  <motion.p
                    initial={false}
                    animate={{
                      opacity: showLabels ? 1 : 0,
                      x: showLabels ? 0 : -4,
                    }}
                    transition={ADMIN_MOTION.labelTransition}
                    aria-hidden={!showLabels}
                    className="whitespace-nowrap text-[11px] font-medium tracking-[0.02em] text-white/45"
                  >
                    {groupName}
                  </motion.p>
                  {!showLabels && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-white/12"
                    />
                  )}
                </div>

                <ul className="flex flex-col gap-1">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={handleLinkClick}
                          aria-current={isActive ? 'page' : undefined}
                          aria-label={!showLabels ? item.label : undefined}
                          onMouseEnter={(e) => showTooltip(e.currentTarget, item.label)}
                          onMouseLeave={hideTooltip}
                          onFocus={(e) => showTooltip(e.currentTarget, item.label)}
                          onBlur={hideTooltip}
                          className={`group relative flex h-11 w-full items-center rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB] ${
                            isActive
                              ? 'text-[#F5B9DB]'
                              : 'text-white/75 hover:bg-white/[0.07] hover:text-white'
                          }`}
                        >
                          {/* Thin vertical pink line gliding on the left of active item */}
                          {isActive && (
                            <motion.span
                              layoutId={`${layoutIdScope}-active-line`}
                              transition={ADMIN_MOTION.activeIndicator}
                              aria-hidden="true"
                              className="pointer-events-none absolute top-2 bottom-2 -left-4 w-[3px] rounded-r-full bg-[#F5B9DB]"
                            />
                          )}

                          <span
                            className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center transition-colors duration-150 ${
                              isActive
                                ? 'text-[#F5B9DB]'
                                : 'text-white/65 group-hover:text-white'
                            }`}
                          >
                            <Icon className="h-[19px] w-[19px]" strokeWidth={1.65} />
                          </span>

                          <motion.span
                            initial={false}
                            animate={{
                              opacity: showLabels ? 1 : 0,
                              x: showLabels ? 0 : -6,
                            }}
                            transition={ADMIN_MOTION.labelTransition}
                            aria-hidden={!showLabels}
                            className={`relative z-10 pr-3 text-sm whitespace-nowrap shrink-0 ${
                              isActive ? 'font-medium' : 'font-normal'
                            } ${showLabels ? 'pointer-events-auto' : 'pointer-events-none'}`}
                          >
                            {item.label}
                          </motion.span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Logout pinned at bottom */}
      <div className="shrink-0 border-t border-white/10 p-4">
        <button
          type="button"
          onClick={() => {
            hideTooltip();
            if (isMobile) onCloseMobile?.();
            onLogoutClick();
          }}
          aria-label={!showLabels ? 'Logout' : undefined}
          onMouseEnter={(e) => showTooltip(e.currentTarget, 'Logout')}
          onMouseLeave={hideTooltip}
          onFocus={(e) => showTooltip(e.currentTarget, 'Logout')}
          onBlur={hideTooltip}
          className="group flex h-11 w-full items-center overflow-hidden rounded-xl text-white/75 transition-colors duration-150 hover:bg-white/[0.08] hover:text-[#F5B9DB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center">
            <LogOut className="h-[19px] w-[19px]" strokeWidth={1.65} />
          </span>
          <motion.span
            initial={false}
            animate={{
              opacity: showLabels ? 1 : 0,
              x: showLabels ? 0 : -6,
            }}
            transition={ADMIN_MOTION.labelTransition}
            aria-hidden={!showLabels}
            className="pr-3 text-sm font-normal whitespace-nowrap shrink-0"
          >
            Logout
          </motion.span>
        </button>
      </div>
    </div>
  );
}

interface AdminSidebarProps {
  pathname: AdminNavItem['href'];

  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogoutClick: () => void;
}

export function AdminSidebar({
  pathname,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogoutClick,
}: AdminSidebarProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!collapsed) {
      setTooltip(null);
    }
  }, [collapsed]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseMobile();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  useEffect(() => {
    if (mobileOpen) {
      drawerRef.current?.focus();
    }
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop floating rounded sidebar with outer margin */}
      <div className="relative z-30 hidden h-full shrink-0 p-3 pr-0 md:block">
        <motion.aside
          aria-label="Sidebar"
          initial={false}
          animate={{ width: collapsed ? 76 : 252 }}
          transition={ADMIN_MOTION.sidebarTransition}
          className="relative h-full rounded-[22px] bg-[var(--admin-sidebar)]"
          style={{ willChange: 'width' }}
        >
          <div className="h-full w-full overflow-hidden rounded-[22px]">
            <SidebarContent
              pathname={pathname}
              collapsed={collapsed}
              onLogoutClick={onLogoutClick}
              onTooltipChange={setTooltip}
              layoutIdScope="desktop"
            />
          </div>

          {/* Small round pink collapse button resting on the right edge */}
          <button
            type="button"
            onClick={() => {
              setTooltip(null);
              onToggleCollapse();
            }}
            aria-expanded={!collapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="absolute top-12 -right-3.5 z-40 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--admin-bg)] bg-[#F5B9DB] text-[#111111] transition-transform duration-150 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] dark:focus-visible:ring-white"
          >
            <motion.span
              initial={false}
              animate={{ rotate: collapsed ? 180 : 0 }}
              transition={ADMIN_MOTION.sidebarTransition}
              className="flex items-center justify-center"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
            </motion.span>
          </button>
        </motion.aside>
      </div>

      {/* Unclipped fixed tooltip for collapsed state */}
      <AnimatePresence>
        {collapsed && tooltip && (
          <div
            style={{
              top: tooltip.top,
              left: tooltip.left,
            }}
            className="pointer-events-none fixed z-50 hidden -translate-y-1/2 md:block"
          >
            <motion.div
              key={tooltip.label}
              role="tooltip"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -4 }}
              transition={{ duration: 0.14, ease: ADMIN_MOTION.easeOut }}
              className="rounded-full bg-[#111111] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap dark:bg-[#FAFAFA] dark:text-[#111111]"
            >
              {tooltip.label}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 p-3 md:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: ADMIN_MOTION.easeOut }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-black/50"
            />

            <motion.div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Admin navigation drawer"
              tabIndex={-1}
              initial={{ x: '-110%' }}
              animate={{ x: 0 }}
              exit={{ x: '-110%' }}
              transition={ADMIN_MOTION.drawer}
              className="relative h-full w-[268px] max-w-[82vw] rounded-[22px] bg-[var(--admin-sidebar)] focus:outline-none"
            >
              <SidebarContent
                pathname={pathname}
                collapsed={false}
                isMobile
                onCloseMobile={onCloseMobile}
                onLogoutClick={onLogoutClick}
                layoutIdScope="mobile"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
