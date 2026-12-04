import { SITE_PUBLIC as site } from './site-public';

/** Context that turns a generic WhatsApp link into a useful dispatch message. */
export interface WhatsAppContext {
  /** Phrase that completes "I need …", e.g. "car towing and recovery". */
  service?: string;
  /** Place name, e.g. "Business Bay". */
  area?: string;
  vehicle?: string;
  issue?: string;
  /** Free text or a Google Maps link. */
  location?: string;
  /** Extra lines appended as-is (Dispatch Helper, contact form). */
  extra?: readonly string[];
}

const E164 = /^\+[1-9]\d{6,14}$/;
const DIGITS = /^[1-9]\d{6,14}$/;

const clean = (value: string | undefined): string | undefined => {
  const trimmed = value?.replace(/\s+/g, ' ').trim();
  return trimmed ? trimmed : undefined;
};

export function telHref(e164: string = site.phone.e164): string {
  const compact = e164.replace(/[\s()-]/g, '');
  if (!E164.test(compact)) {
    throw new Error(`telHref: "${e164}" is not an E.164 number`);
  }
  return `tel:${compact}`;
}

/** The message a customer would type, built from whatever context we have. */
export function buildWhatsAppMessage(ctx: WhatsAppContext = {}, name: string = site.name): string {
  const service = clean(ctx.service);
  const area = clean(ctx.area);
  const place = area ?? 'Dubai';
  const opening = service ? `I need ${service} in ${place}.` : `I need recovery in ${place}.`;

  const lines = [`Hi ${name}, ${opening}`];
  const vehicle = clean(ctx.vehicle);
  const issue = clean(ctx.issue);
  const location = clean(ctx.location);
  if (issue) lines.push(`Problem: ${issue}`);
  if (vehicle) lines.push(`Vehicle: ${vehicle}`);
  if (location) lines.push(`Location: ${location}`);
  for (const line of ctx.extra ?? []) {
    const value = clean(line);
    if (value) lines.push(value);
  }
  return lines.join('\n');
}

/**
 * wa.me link with the message pre-filled.
 * Encoded with URLSearchParams; "+" (its encoding of a space) is rewritten to
 * %20 because some WhatsApp clients show a literal "+". A real plus sign is
 * already %2B at that point, so nothing else is affected.
 */
export function whatsappHref(
  ctx: WhatsAppContext = {},
  digits: string = site.phone.whatsappDigits,
): string {
  if (!DIGITS.test(digits)) {
    throw new Error(`whatsappHref: "${digits}" must be digits only, country code first`);
  }
  const params = new URLSearchParams({ text: buildWhatsAppMessage(ctx) });
  return `https://wa.me/${digits}?${params.toString().replace(/\+/g, '%20')}`;
}

/** Attributes every external WhatsApp link carries. */
export const WA_LINK_PROPS = { target: '_blank', rel: 'noopener noreferrer' } as const;
