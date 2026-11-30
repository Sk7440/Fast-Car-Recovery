import Script from 'next/script';
import { site } from '@/lib/site';

/**
 * GA4, only when site.analytics.ga4Id is set. Loads after the page is
 * interactive. Events are the dataLayer pushes from lib/analytics.ts, which
 * never contain message text, phone numbers or locations.
 */
export function Ga4() {
  const id = site.analytics.ga4Id;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      <Script id="ga4-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
