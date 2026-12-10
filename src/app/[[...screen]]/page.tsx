import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { Cantinho } from '@/components/Cantinho';
import { SignIn } from "@/components/SignIn";

import { briefRecipes } from '@/lib/brief-recipes';
import { pages, recipeSlug, tabs } from '@/lib/screens';

const sectionAuth = (path: string) => path === "/login" || path === "/cadastro";
type Props = { params: Promise<{ screen?: string[] }>; searchParams: Promise<{ tab?: string }> };
const titles: Record<string,string> = { receitas: 'Receitas', agua: 'Água', compras: 'Lista de compras', perfil: 'Meu perfil', login: 'Entrar', cadastro: 'Criar conta', favoritos: 'Favoritos', notificacoes: 'Notificações', preferencias: 'Preferências alimentares' };
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const [section, slug] = (await params).screen ?? [];
  return { title: briefRecipes.find((item) => recipeSlug(item.title) === slug)?.title ?? titles[section] ?? 'Saúde a dois',
    alternates: { canonical: section ? '/' + [section, slug].filter(Boolean).join('/') : '/' },
    ...(section === 'login' || section === 'cadastro' ? { robots: { index: false, follow: false } } : {}) };
}
export default async function Page({params, searchParams}: Props) {
  const parts = (await params).screen ?? [];
  const pathname = '/' + parts.join('/');
  if (!parts.length && (await searchParams).tab === 'water') redirect('/agua');
  const isRecipe = parts.length === 2 && parts[0] === 'receitas' && (briefRecipes.some((item) => recipeSlug(item.title) === parts[1]) || /^meal-\d{1,12}$/.test(parts[1]));
  if (![...Object.values(tabs), ...pages].some((page) => page === pathname) && !isRecipe) notFound();
  return sectionAuth(pathname) ? <SignIn createAccount={pathname === "/cadastro"} /> : <Cantinho pathname={pathname} />;
}
