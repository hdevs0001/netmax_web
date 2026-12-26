import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Images,
  Briefcase,
  ShieldCheck,
  ChartColumn,
  Users,
} from 'lucide-react';

export type AdminNavGroup = 'General' | 'Tools';

export interface AdminNavItem {
  label: string;
  href:
    | '/admin'
    | '/admin/courses'
    | '/admin/blog'
    | '/admin/carousel'
    | '/admin/placement-drives'
    | '/admin/analytics'
    | '/admin/leads'
    | '/admin/admin-control';
  icon: LucideIcon;
  group: AdminNavGroup;
}

export const ADMIN_NAV_ITEMS: readonly AdminNavItem[] = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard, group: 'General' },
  { label: 'Courses', href: '/admin/courses', icon: BookOpen, group: 'General' },
  { label: 'Blog', href: '/admin/blog', icon: FileText, group: 'General' },
  { label: 'Carousel Images', href: '/admin/carousel', icon: Images, group: 'General' },
  { label: 'Placement Drives', href: '/admin/placement-drives', icon: Briefcase, group: 'General' },
  { label: 'Leads', href: '/admin/leads', icon: Users, group: 'General' },
  { label: 'Analytics', href: '/admin/analytics', icon: ChartColumn, group: 'General' },
  { label: 'Admin Control', href: '/admin/admin-control', icon: ShieldCheck, group: 'Tools' },
] as const;

export const ADMIN_NAV_GROUPS: readonly AdminNavGroup[] = ['General', 'Tools'] as const;

export const ADMIN_MOTION = {
  /** Soft, critically damped spring with zero bounce. */
  activeIndicator: {
    type: 'spring' as const,
    stiffness: 420,
    damping: 40,
    mass: 0.85,
  },
  drawer: {
    type: 'spring' as const,
    stiffness: 360,
    damping: 38,
    mass: 0.9,
  },
  easeOut: [0.22, 1, 0.36, 1] as const,
  sidebarTransition: {
    duration: 0.24,
    ease: [0.22, 1, 0.36, 1] as const,
  },
  labelTransition: {
    duration: 0.16,
    ease: [0.22, 1, 0.36, 1] as const,
  },
  pageEnter: {
    duration: 0.22,
    ease: [0.22, 1, 0.36, 1] as const,
  },
};

export function isAdminRoute(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export function normalizeAdminPath(pathname: string): AdminNavItem['href'] {
  const cleaned = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/admin';
  // Nested routes such as /admin/blog/new keep their section highlighted.
  const match = ADMIN_NAV_ITEMS.find(
    (item) => item.href === cleaned || (item.href !== '/admin' && cleaned.startsWith(`${item.href}/`))
  );
  return match ? match.href : '/admin';
}

export function getActiveNavItem(pathname: string): AdminNavItem {
  const normalized = normalizeAdminPath(pathname);
  return ADMIN_NAV_ITEMS.find((item) => item.href === normalized) ?? ADMIN_NAV_ITEMS[0];
}
