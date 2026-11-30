'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';

/**
 * One delegated listener for every CTA anchor carrying data-track, so the
 * buttons themselves stay server components and plain links.
 */
export function AnalyticsListener() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>('a[data-track]');
      if (!link) return;
      const { track: kind, placement = 'unknown', service, area } = link.dataset;
      if (kind !== 'call' && kind !== 'whatsapp') return;
      track({
        event: kind === 'call' ? 'call_click' : 'whatsapp_click',
        placement,
        ...(service ? { service } : {}),
        ...(area ? { area } : {}),
      });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
