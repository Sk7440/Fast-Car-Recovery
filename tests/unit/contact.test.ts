import { describe, expect, test } from 'vitest';
import { buildWhatsAppMessage, telHref, whatsappHref } from '@/lib/contact';

const decodeText = (href: string): string => new URL(href).searchParams.get('text') ?? '';

describe('telHref', () => {
  test('returns a tel: link for an E.164 number', () => {
    expect(telHref('+971501234567')).toBe('tel:+971501234567');
  });

  test('strips spaces, dashes and brackets', () => {
    expect(telHref('+971 (50) 123-4567')).toBe('tel:+971501234567');
  });

  test('throws for a local number without country code', () => {
    expect(() => telHref('050 123 4567')).toThrow(/E\.164/);
  });
});

describe('buildWhatsAppMessage', () => {
  test('defaults to recovery in Dubai', () => {
    expect(buildWhatsAppMessage({}, 'Fast Car Recovery')).toBe(
      'Hi Fast Car Recovery, I need recovery in Dubai.',
    );
  });

  test('combines service and area', () => {
    expect(
      buildWhatsAppMessage({ service: 'car towing and recovery', area: 'Business Bay' }, 'Fast Car Recovery'),
    ).toBe('Hi Fast Car Recovery, I need car towing and recovery in Business Bay.');
  });

  test('adds detail lines and skips empty values', () => {
    const message = buildWhatsAppMessage(
      { area: 'JLT', issue: 'Flat tyre', vehicle: '  ', location: 'Cluster D, B2', extra: ['', 'Parking: basement'] },
      'Fast Car Recovery',
    );
    expect(message.split('\n')).toEqual([
      'Hi Fast Car Recovery, I need recovery in JLT.',
      'Problem: Flat tyre',
      'Location: Cluster D, B2',
      'Parking: basement',
    ]);
  });
});

describe('whatsappHref', () => {
  test('uses wa.me with digits only', () => {
    const href = whatsappHref({}, '971501234567');
    expect(href.startsWith('https://wa.me/971501234567?text=')).toBe(true);
  });

  test('encodes spaces as %20, never +', () => {
    const href = whatsappHref({ area: 'Business Bay' }, '971501234567');
    expect(href).not.toMatch(/\+/);
    expect(href).toContain('Business%20Bay');
  });

  test('round-trips emoji and Arabic text exactly', () => {
    const location = 'دبي مارينا 🚗 + برج';
    const href = whatsappHref({ location }, '971501234567');
    expect(decodeText(href)).toContain(`Location: ${location}`);
    expect(href).toContain('%2B'); // the literal plus survives as %2B
  });

  test('keeps line breaks', () => {
    const href = whatsappHref({ issue: 'Accident', vehicle: 'SUV' }, '971501234567');
    expect(decodeText(href).split('\n')).toHaveLength(3);
  });

  test('throws when the number is not digits only', () => {
    expect(() => whatsappHref({}, '+971501234567')).toThrow(/digits only/);
  });
});
