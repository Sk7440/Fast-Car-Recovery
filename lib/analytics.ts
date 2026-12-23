/**
 * GA4 events. Only placement and page context are sent — never message
 * text, phone numbers or location (§12.3).
 */

export type TrackEvent =
  | { event: 'call_click'; placement: string; service?: string; area?: string }
  | { event: 'whatsapp_click'; placement: string; service?: string; area?: string }
  | { event: 'form_submit'; placement: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Queue a gtag command. gtag.js only reads Arguments objects from the
 * dataLayer (plain objects are for Tag Manager), so rest args won't do.
 */
const gtag: (command: 'event', name: TrackEvent['event'], params: Record<string, string>) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
};

export function track({ event, ...params }: TrackEvent): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  gtag('event', event, params);
}

/** Data attributes that CTA anchors carry; read by AnalyticsListener. */
export interface TrackAttributes {
  'data-track': 'call' | 'whatsapp';
  'data-placement': string;
  'data-service'?: string;
  'data-area'?: string;
}

export function trackAttributes(
  kind: 'call' | 'whatsapp',
  placement: string,
  context: { service?: string; area?: string } = {},
): TrackAttributes {
  return {
    'data-track': kind,
    'data-placement': placement,
    ...(context.service ? { 'data-service': context.service } : {}),
    ...(context.area ? { 'data-area': context.area } : {}),
  };
}
