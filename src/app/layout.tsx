import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nosso Cantinho · Saúde a dois',
  description: 'Um espaço leve para cuidar da alimentação e hidratação juntos.',
  manifest: '/manifest.webmanifest',
};
export const viewport: Viewport = { themeColor: '#fff7f2', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
