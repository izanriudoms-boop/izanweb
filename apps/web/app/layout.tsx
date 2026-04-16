import './globals.css';
import type { Metadata } from 'next';
import { absoluteUrl, siteConfig } from '@/lib/seo';
import { PlausibleScript } from '@/components/ui/plausible-script';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Izan | Automatización y consultoría IT',
    template: '%s | Izan'
  },
  description: siteConfig.description,
  openGraph: {
    title: 'Izan | Automatización y consultoría IT',
    description: siteConfig.description,
    url: siteConfig.url,
    type: 'website'
  },
  alternates: { canonical: absoluteUrl('/') }
};

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/casos', label: 'Casos' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/contacto', label: 'Contacto' }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <PlausibleScript />
        <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
          <nav className="container-app flex items-center justify-between py-4">
            <a href="/" className="text-sm font-semibold tracking-wide text-cyan-200">
              IZAN · SYSTEMS
            </a>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
