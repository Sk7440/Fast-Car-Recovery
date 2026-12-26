import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import { ChromeScript } from '@/components/layout/ChromeScript';
import { MobileDrawerPanel } from '@/components/layout/MobileDrawer';
import { Footer } from '@/components/layout/Footer';
import { Ga4 } from '@/components/layout/Ga4';
import { Header } from '@/components/layout/Header';
import { IconSprite } from '@/components/ui/IconSprite';
import { MobileCallBar } from '@/components/layout/MobileCallBar';
import { site } from '@/lib/site';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  // Optional display, no preload: the font must never swap in after first
  // paint, and its 29KB preload must not compete with the LCP photo
  // (home LCP 2927ms in CI). With swap, fallback text reflowed on
  // service/area heroes when Geist arrived (CLS 0.249 on Business Bay,
  // where the Arial-metric fallback is unavailable). Optional means a
  // late font is not used for that page load instead of shifting layout;
  // the metric-adjusted local fallback in globals.css keeps that case
  // close, and reserved header/hero heights absorb any difference.
  display: 'optional',
  preload: false,
  variable: '--font-geist-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s – ${site.name}`,
  },
  applicationName: site.name,
  verification: {
    ...(site.verification.google ? { google: site.verification.google } : {}),
    ...(site.verification.bing ? { other: { 'msvalidate.01': site.verification.bing } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-AE" className={geist.variable}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        <a
          href="#main"
          className="fixed top-2 left-2 z-[70] -translate-y-[200%] rounded-full bg-brand px-5 py-3 font-semibold text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <IconSprite />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 pb-[calc(3.3125rem+env(safe-area-inset-bottom))] outline-none lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <MobileDrawerPanel phoneDisplay={site.phone.display} />
        <ChromeScript />
        <Ga4 />
      </body>
    </html>
  );
}
