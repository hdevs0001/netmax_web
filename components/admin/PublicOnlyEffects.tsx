'use client';

import { usePathname } from 'next/navigation';
import { isAdminRoute } from '@/lib/admin-nav';

interface PublicOnlyEffectsProps {
  children: React.ReactNode;
}

/**
 * Wrap public-only providers/effects (such as SmoothScrollProvider or CustomCursor)
 * so they are disabled on /admin routes without changing public site behavior.
 */
export function PublicOnlyEffects({ children }: PublicOnlyEffectsProps) {
  const pathname = usePathname();
  if (pathname && isAdminRoute(pathname)) {
    return null;
  }
  return <>{children}</>;
}
