import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { SignIn } from "@/components/SignIn";

import { briefRecipes } from '@/lib/brief-recipes';
import { recipeSlug, screenTitles } from '@/lib/screens';
import { isPrivateScreen } from '@/lib/private-screen';

const sectionAuth = (path: string) => path === "/login" || path === "/cadastro";
type Props = { params: Promise<{ screen?: string[] }>; searchParams: Promise<{ tab?: string }> };
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const [section, slug] = (await params).screen ?? [];
  const pathname = '/' + [section, slug].filter(Boolean).join('/');
  return { title: briefRecipes.find((item) => recipeSlug(item.title) === slug)?.title ?? screenTitles[pathname] ?? 'Saúde a dois',
    alternates: { canonical: pathname },
    robots: { index: false, follow: false } };
}
export default async function Page({params, searchParams}: Props) {
  const parts = (await params).screen ?? [];
  const pathname = '/' + parts.join('/');
  if (!parts.length && (await searchParams).tab === 'water') redirect('/agua');
  if (pathname === '/cadastro' && process.env.NEXT_PUBLIC_DATA_BACKEND === 'firebase') redirect('/login');
  if (sectionAuth(pathname)) return <SignIn createAccount={pathname === '/cadastro'} />;
  if (!isPrivateScreen(pathname, slug => briefRecipes.some(item => recipeSlug(item.title) === slug))) notFound();
  return <span aria-hidden="true" style={{ display: "block" }} />; // Preserve the router’s scroll and focus target.
}
