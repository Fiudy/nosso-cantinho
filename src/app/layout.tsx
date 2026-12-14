import type { Metadata, Viewport } from 'next';
import './globals.css';
import './visual.css';
import './extra.css';
import './couple-polish.css';

export const metadata: Metadata = {
  title: { default: 'Nosso Cantinho · Saúde a dois', template: '%s · Nosso Cantinho' },
  icons: { icon: '/assets/brief/app-icon.webp', apple: '/icons/brief-192.png' },
  description: 'Um espaço leve para cuidar da alimentação e hidratação juntos.',
  manifest: '/manifest.webmanifest',
};
export const viewport: Viewport = { themeColor: '#fff7f2', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
