import { findService, SYMPTOMS, VEHICLE_TYPES, type SymptomKey, type VehicleKey } from './catalog';
import type { WhatsAppContext } from './contact';

export const DISPATCH_STEPS = [
  { key: 'problem', title: 'What happened?' },
  { key: 'vehicle', title: 'Which vehicle?' },
  { key: 'where', title: 'Where are you?' },
  { key: 'access', title: 'Basement or low car park?' },
  { key: 'destination', title: 'Where should it go?' },
  { key: 'summary', title: 'Check and send' },
] as const;
export type DispatchStepKey = (typeof DISPATCH_STEPS)[number]['key'];

export type PinState =
  | { status: 'idle' }
  | { status: 'busy' }
  | { status: 'ok'; url: string }
  | { status: 'denied' | 'timeout' | 'error' | 'unsupported' };

export interface DispatchState {
  symptom: SymptomKey | '';
  vehicle: VehicleKey | '';
  area: string;
  landmark: string;
  basement: boolean;
  level: string;
  heightLimit: string;
  destination: string;
  pin: PinState;
}

export const EMPTY_DISPATCH: DispatchState = {
  symptom: '',
  vehicle: '',
  area: '',
  landmark: '',
  basement: false,
  level: '',
  heightLimit: '',
  destination: '',
  pin: { status: 'idle' },
};

const DASH = '—';

export interface TicketLine {
  label: string;
  value: string;
}

/** What the live ticket shows. Pure; tested. */
export function ticketLines(state: DispatchState): TicketLine[] {
  const symptom = SYMPTOMS.find((s) => s.key === state.symptom);
  const vehicle = VEHICLE_TYPES.find((v) => v.key === state.vehicle);
  const parking = state.basement
    ? ['Basement / low height', state.level && `level ${state.level}`, state.heightLimit && `limit ${state.heightLimit}`]
        .filter(Boolean)
        .join(', ')
    : 'Street or open car park';
  return [
    { label: 'PROBLEM', value: symptom?.label ?? DASH },
    { label: 'VEHICLE', value: vehicle?.label ?? DASH },
    { label: 'AREA', value: state.area.trim() || DASH },
    { label: 'LANDMARK', value: state.landmark.trim() || DASH },
    { label: 'PARKING', value: parking },
    { label: 'PIN', value: state.pin.status === 'ok' ? 'Location added' : state.pin.status === 'busy' ? 'Locating…' : DASH },
    { label: 'GOING TO', value: state.destination.trim() || DASH },
  ];
}

/** How many of the four core details are filled. */
export function detailsDone(state: DispatchState): number {
  return [state.symptom, state.vehicle, state.area.trim(), state.landmark.trim() || (state.pin.status === 'ok' ? 'pin' : '')].filter(
    Boolean,
  ).length;
}

/** WhatsApp context for the ticket. Nothing here is ever sent to analytics. */
export function dispatchContext(state: DispatchState): WhatsAppContext {
  const symptom = SYMPTOMS.find((s) => s.key === state.symptom);
  const vehicle = VEHICLE_TYPES.find((v) => v.key === state.vehicle);
  const service = symptom ? findService(symptom.service) : undefined;
  const area = state.area.trim();
  const extra: string[] = [];
  if (state.basement) {
    const parts = [state.level && `level ${state.level}`, state.heightLimit && `height limit ${state.heightLimit}`].filter(Boolean);
    extra.push(`Parking: basement / low-height car park${parts.length ? ` (${parts.join(', ')})` : ''}`);
  }
  if (state.pin.status === 'ok') extra.push(`Pin: ${state.pin.url}`);
  if (state.destination.trim()) extra.push(`Going to: ${state.destination.trim()}`);
  return {
    service: service?.waPhrase,
    area: area && area !== 'Somewhere else in Dubai' ? area : undefined,
    issue: symptom?.label,
    vehicle: vehicle?.label,
    location: state.landmark,
    extra,
  };
}

/** Google Maps link for a coordinate pair, 5 decimal places (~1 m). */
export const mapsLink = (lat: number, lng: number): string =>
  `https://maps.google.com/?q=${lat.toFixed(5)},${lng.toFixed(5)}`;
