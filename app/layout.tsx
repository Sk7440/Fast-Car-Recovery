import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Public_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import { AnalyticsListener } from '@/components/layout/AnalyticsListener';
import { Footer } from '@/components/layout/Footer';
import { Ga4 } from '@/components/layout/Ga4';
import { Header } from '@/components/layout/Header';
import { MobileCallBar } from '@/components/layout/MobileCallBar';
import { TopBar } from '@/components/layout/TopBar';
import { MotionLoader } from '@/components/motion/MotionLoader';
import { site } from '@/lib/site';
import './globals.css';

/*
 * Display face: Archivo, self-hosted as two static latin cuts from Google
 * Fonts (OFL). The full variable file with the width axis is ~90 KB and
 * competed with the LCP photo on mobile; these two are ~14.5 KB each.
 *  - Condensed ExtraBold (wdth 75): headings, the design's 72–80 % stretch.
 *  - SemiCondensed ExtraBold (wdth 87.5): Call buttons, the design's 85 %.
 */
const archivo = localFont({
  src: './fonts/archivo-condensed-800.woff2',
  weight: '800',
  display: 'swap',
  variable: '--font-archivo',
  fallback: ['Arial Narrow', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

const archivoSemi = localFont({
  src: './fonts/archivo-semicondensed-800.woff2',
  weight: '800',
  display: 'swap',
  variable: '--font-archivo-semi',
  // Not preloaded: only the LCP-path fonts (body + headings) are.
  preload: false,
  fallback: ['Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
  variable: '--font-public-sans',
});

// Labels: one static 600 cut; swaps in without competing with the LCP photo.
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: '600',
  display: 'swap',
  preload: false,
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  verification: {
    ...(site.verification.google ? { google: site.verification.google } : {}),
    ...(site.verification.bing ? { other: { 'msvalidate.01': site.verification.bing } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: '#121417',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en-AE"
      className={`${archivo.variable} ${archivoSemi.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <noscript>
          <style>{'.callbar{transform:none!important}'}</style>
        </noscript>
        <a
          href="#main"
          className="btn btn-call fixed top-2 left-2 z-[var(--z-skip)] -translate-y-[200%] focus:translate-y-0"
        >
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
          <Footer />
        <MobileCallBar />
        <AnalyticsListener />
        <MotionLoader />
        <Ga4 />
      </body>
    </html>
  );
}
