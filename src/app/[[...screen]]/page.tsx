import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { PrivateCantinho } from '@/components/PrivateCantinho';
import { SignIn } from "@/components/SignIn";

import { briefRecipes } from '@/lib/brief-recipes';
import { pages, recipeSlug, screenTitles, tabs } from '@/lib/screens';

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
  const isRecipe = parts.length === 2 && parts[0] === 'receitas' && (briefRecipes.some((item) => recipeSlug(item.title) === parts[1]) || /^meal-\d{1,12}$/.test(parts[1]));
  if (![...Object.values(tabs), ...pages].some((page) => page === pathname) && !isRecipe) notFound();
  return sectionAuth(pathname) ? <SignIn createAccount={pathname === "/cadastro"} /> : <PrivateCantinho pathname={pathname} />;
}
