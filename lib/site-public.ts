/**
 * The few site facts client components need (name and phone). Kept separate
 * from lib/site.ts so the full config, with its client-confirmation notes,
 * never ships to the browser. lib/site.ts re-uses these values.
 */
export const SITE_PUBLIC = {
  name: 'Fast Car Recovery',
  phone: {
    display: '050 164 5421',
    e164: '+971501645421',
    whatsappDigits: '971501645421',
  },
} as const;
