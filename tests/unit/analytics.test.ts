import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { track } from '@/lib/analytics';

describe('track', () => {
  const fakeWindow: { dataLayer?: unknown[] } = {};

  beforeEach(() => {
    delete fakeWindow.dataLayer;
    vi.stubGlobal('window', fakeWindow);
  });
  afterEach(() => vi.unstubAllGlobals());

  // gtag.js ignores plain objects and arrays: only an Arguments object is a command.
  test('queues a gtag event command that GA4 will read', () => {
    track({ event: 'call_click', placement: 'header', area: 'Business Bay' });

    const [entry] = fakeWindow.dataLayer ?? [];
    expect(Object.prototype.toString.call(entry)).toBe('[object Arguments]');
    expect(Array.from(entry as ArrayLike<unknown>)).toEqual(['event', 'call_click', { placement: 'header', area: 'Business Bay' }]);
  });

  test('keeps commands that are already queued', () => {
    fakeWindow.dataLayer = ['existing'];
    track({ event: 'whatsapp_click', placement: 'footer' });
    track({ event: 'form_submit', placement: 'contact-form' });
    expect(fakeWindow.dataLayer).toHaveLength(3);
    expect(fakeWindow.dataLayer[0]).toBe('existing');
  });
});
