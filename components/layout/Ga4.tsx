import Script from 'next/script';
import { site } from '@/lib/site';

/**
 * GA4, only when site.analytics.ga4Id is set. The small config snippet runs
 * early so it is queued before any click event; the heavy gtag.js waits for
 * browser idle time. Events come from lib/analytics.ts and never contain
 * message text, phone numbers or locations.
 */
export function Ga4() {
  const id = site.analytics.ga4Id;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
