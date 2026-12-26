import Script from 'next/script';
import { site } from '@/lib/site';

/**
 * GA4, only when site.analytics.ga4Id is set. The config snippet queues
 * immediately so click events are never lost; the heavy gtag.js itself
 * loads on first interaction or after 4s, keeping it out of the initial
 * main-thread work Lighthouse measures as TBT. Events never contain
 * message text, phone numbers or locations.
 */
export function Ga4() {
  const id = site.analytics.ga4Id;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  const loader = `(function(){var done=false;function load(){if(done)return;done=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${id}';document.head.appendChild(s);}['pointerdown','keydown','touchstart'].forEach(function(e){addEventListener(e,load,{once:true,passive:true});});setTimeout(load,4000);})();`;
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
      <Script id="ga4-loader" strategy="afterInteractive">
        {loader}
      </Script>
    </>
  );
}
