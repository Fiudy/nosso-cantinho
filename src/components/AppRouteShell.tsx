'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { isPrivateScreen } from '@/lib/private-screen';

const PrivateCantinho = dynamic(() => import('@/components/PrivateCantinho').then(module => module.PrivateCantinho));

export function AppRouteShell({ children, recipeSlugs }: { children: ReactNode; recipeSlugs: string[] }) {
  const pathname = usePathname();
  const knownRecipes = useMemo(() => new Set(recipeSlugs), [recipeSlugs]);

  // Root layout persists across the catch-all segments. Keep authentication and
  // the navigation mounted, without showing private UI on auth or unknown routes.
  if (!pathname || !isPrivateScreen(pathname, slug => knownRecipes.has(slug))) return children;
  return <>{children}<PrivateCantinho pathname={pathname} /></>;
}
