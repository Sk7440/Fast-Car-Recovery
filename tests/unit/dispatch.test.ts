import { describe, expect, test } from 'vitest';
import { buildWhatsAppMessage } from '@/lib/contact';
import { detailsDone, dispatchContext, EMPTY_DISPATCH, mapsLink, ticketLines, type DispatchState } from '@/lib/dispatch';

const filled: DispatchState = {
  ...EMPTY_DISPATCH,
  symptom: 'tyre',
  vehicle: 'suv',
  area: 'JLT',
  landmark: 'Cluster D',
  basement: true,
  level: 'B2',
  heightLimit: '2.1 m',
  destination: 'Al Quoz tyre shop',
  pin: { status: 'ok', url: mapsLink(25.0657, 55.1713) },
};

describe('dispatch ticket', () => {
  test('starts empty with dashes and street parking', () => {
    const lines = ticketLines(EMPTY_DISPATCH);
    expect(lines.find((l) => l.label === 'PROBLEM')?.value).toBe('—');
    expect(lines.find((l) => l.label === 'PARKING')?.value).toBe('Street or open car park');
    expect(detailsDone(EMPTY_DISPATCH)).toBe(0);
  });

  test('fills every line and counts four core details', () => {
    const lines = Object.fromEntries(ticketLines(filled).map((l) => [l.label, l.value]));
    expect(lines.PROBLEM).toBe('Flat or burst tyre');
    expect(lines.VEHICLE).toBe('SUV / 4x4');
    expect(lines.PARKING).toBe('Basement / low height, level B2, limit 2.1 m');
    expect(lines.PIN).toBe('Location added');
    expect(detailsDone(filled)).toBe(4);
  });

  test('builds the WhatsApp message with service and area', () => {
    const message = buildWhatsAppMessage(dispatchContext(filled), 'Fast Car Recovery');
    expect(message.split('\n')).toEqual([
      'Hi Fast Car Recovery, I need help with a flat tyre in JLT.',
      'Problem: Flat or burst tyre',
      'Vehicle: SUV / 4x4',
      'Location: Cluster D',
      'Parking: basement / low-height car park (level B2, height limit 2.1 m)',
      'Pin: https://maps.google.com/?q=25.06570,55.17130',
      'Going to: Al Quoz tyre shop',
    ]);
  });

  test('"Somewhere else in Dubai" falls back to Dubai in the opening line', () => {
    const message = buildWhatsAppMessage(dispatchContext({ ...EMPTY_DISPATCH, area: 'Somewhere else in Dubai' }), 'X');
    expect(message).toBe('Hi X, I need recovery in Dubai.');
  });
});
