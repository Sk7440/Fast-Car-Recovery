/**
 * dataLayer events. Only placement and page context are sent — never message
 * text, phone numbers or location (§12.3).
 */

export type TrackEvent =
  | { event: 'call_click'; placement: string; service?: string; area?: string }
  | { event: 'whatsapp_click'; placement: string; service?: string; area?: string }
  | { event: 'dispatch_step'; step: string }
  | { event: 'dispatch_submit' };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(payload: TrackEvent): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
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
