import type { Metadata, Viewport } from 'next';
import { AppRouteShell } from '@/components/AppRouteShell';
import { briefRecipes } from '@/lib/brief-recipes';
import { recipeSlug } from '@/lib/screens';
import './globals.css';
import './visual.css';
import './welcome-scene.css';
import './rotina-motion.css';
import './extra.css';
import './couple-polish.css';
import './route-motion.css';
import './home-motion.css';
import './recipe-motion.css';
import './couple-profile-motion.css';
import './cantinho-select.css';

export const metadata: Metadata = {
  title: { default: 'Nosso Cantinho · Saúde a dois', template: '%s · Nosso Cantinho' },
  icons: { icon: '/assets/brief/app-icon.webp', apple: '/icons/brief-192.png' },
  description: 'Um espaço leve para cuidar da alimentação e hidratação juntos.',
  manifest: '/manifest.webmanifest',
};
export const viewport: Viewport = { themeColor: '#fff7f2', width: 'device-width', initialScale: 1 };
const recipeSlugs = Array.from(new Set(briefRecipes.map(recipe => recipeSlug(recipe.title))));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><AppRouteShell recipeSlugs={recipeSlugs}>{children}</AppRouteShell></body></html>;
}
