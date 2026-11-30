'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { AREAS, SYMPTOMS, VEHICLE_TYPES } from '@/lib/catalog';
import { telHref, WA_LINK_PROPS, whatsappHref } from '@/lib/contact';
import {
  DISPATCH_STEPS,
  dispatchContext,
  detailsDone,
  EMPTY_DISPATCH,
  mapsLink,
  ticketLines,
  type DispatchState,
} from '@/lib/dispatch';
import { Icon } from '@/components/ui/Icon';
import { loadGsap, prefersReducedMotion } from '@/components/motion/idle';

const OTHER_AREA = 'Somewhere else in Dubai';

const PIN_COPY = {
  idle: { button: 'Share my location', note: 'Optional. Your phone only shares location when you press the button, and it goes nowhere except into this message.' },
  busy: { button: 'Finding you…', note: 'Waiting for your phone to share its location…' },
  ok: { button: 'Update my location', note: 'Location pin added to the ticket.' },
  denied: { button: 'Try again', note: 'Location permission was turned down. Type the nearest landmark instead, or share live location inside WhatsApp.' },
  timeout: { button: 'Try again', note: 'Your phone took too long to find a location. Type the nearest landmark instead.' },
  error: { button: 'Try again', note: 'We couldn’t get your location. Type the nearest landmark instead, or share live location inside WhatsApp.' },
  unsupported: { button: 'Not available', note: 'This browser can’t share location. Type the nearest landmark instead.' },
} as const;

const chip = (on: boolean) =>
  on ? 'bg-signal text-ink border-signal' : 'bg-asphalt text-concrete border-line-dark hover:border-fog';

const field =
  'w-full min-h-[52px] rounded-[6px] border-[1.5px] border-line-dark bg-asphalt px-3.5 text-base text-concrete placeholder:text-fog';

interface DispatchHelperProps {
  phoneDisplay: string;
  motorbikes: boolean;
}

export function DispatchHelper({ phoneDisplay, motorbikes }: DispatchHelperProps) {
  const [state, setState] = useState<DispatchState>(EMPTY_DISPATCH);
  const [stepIndex, setStepIndex] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ticketRef = useRef<HTMLDListElement>(null);
  const [interacted, setInteracted] = useState(false);
  const ids = useId();

  const step = DISPATCH_STEPS[stepIndex];
  const vehicles = VEHICLE_TYPES.filter((v) => v.key !== 'motorbike' || motorbikes);
  const lines = ticketLines(state);
  const done = detailsDone(state);
  const waHref = whatsappHref(dispatchContext(state));
  const update = (patch: Partial<DispatchState>) => setState((s) => ({ ...s, ...patch }));

  // Focus the new step heading and record the step name (never its contents).
  useEffect(() => {
    if (!interacted) return;
    headingRef.current?.focus();
    track({ event: 'dispatch_step', step: step.key });
  }, [step.key, interacted]);

  // Ticket lines "print" in when the summary step opens.
  useEffect(() => {
    if (step.key !== 'summary' || prefersReducedMotion() || !ticketRef.current) return;
    const rows = ticketRef.current.querySelectorAll('dd');
    let cancelled = false;
    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      gsap.fromTo(rows, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.18, stagger: 0.04, ease: 'power3.out' });
    });
    return () => {
      cancelled = true;
    };
  }, [step.key]);

  const go = (index: number) => {
    setInteracted(true);
    setStepIndex(Math.max(0, Math.min(DISPATCH_STEPS.length - 1, index)));
  };

  const requestPin = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      update({ pin: { status: 'unsupported' } });
      return;
    }
    update({ pin: { status: 'busy' } });
    navigator.geolocation.getCurrentPosition(
      (pos) => update({ pin: { status: 'ok', url: mapsLink(pos.coords.latitude, pos.coords.longitude) } }),
      (err) => update({ pin: { status: err.code === 1 ? 'denied' : err.code === 3 ? 'timeout' : 'error' } }),
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
    );
  };

  const pinCopy = PIN_COPY[state.pin.status];

  const renderStep = () => {
    switch (step.key) {
      case 'problem':
        return (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
            {SYMPTOMS.map((s) => {
              const on = state.symptom === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => update({ symptom: on ? '' : s.key })}
                  className={`flex min-h-24 cursor-pointer flex-col justify-between gap-3 rounded-[6px] border-[1.5px] p-4 text-left font-bold transition-transform hover:-translate-y-0.5 ${chip(on)}`}
                >
                  <Icon name={s.icon} size={26} />
                  {s.label}
                </button>
              );
            })}
          </div>
        );
      case 'vehicle':
        return (
          <div className="flex flex-wrap gap-2">
            {vehicles.map((v) => {
              const on = state.vehicle === v.key;
              return (
                <button
                  key={v.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => update({ vehicle: on ? '' : v.key })}
                  className={`min-h-12 cursor-pointer rounded-full border-[1.5px] px-[18px] text-[15px] font-semibold ${chip(on)}`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        );
      case 'where':
        return (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
              <div>
                <label htmlFor={`${ids}-area`} className="mb-2 block text-sm font-semibold">
                  Area
                </label>
                <select id={`${ids}-area`} value={state.area} onChange={(e) => update({ area: e.target.value })} className={field}>
                  <option value="">Choose your area…</option>
                  {AREAS.map((a) => (
                    <option key={a.slug} value={a.name}>
                      {a.name}
                    </option>
                  ))}
                  <option value={OTHER_AREA}>{OTHER_AREA}</option>
                </select>
              </div>
              <div>
                <label htmlFor={`${ids}-land`} className="mb-2 block text-sm font-semibold">
                  Nearest landmark, tower or road
                </label>
                <input
                  id={`${ids}-land`}
                  type="text"
                  autoComplete="off"
                  value={state.landmark}
                  onChange={(e) => update({ landmark: e.target.value })}
                  placeholder="e.g. Bay Avenue, car park B2"
                  className={field}
                />
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={requestPin}
                disabled={state.pin.status === 'busy' || state.pin.status === 'unsupported'}
                aria-describedby={`${ids}-pin-note`}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[6px] border-[1.5px] border-dashed border-fog bg-transparent px-4 text-[15px] font-semibold text-concrete disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Icon name="pin" />
                {pinCopy.button}
              </button>
              <p id={`${ids}-pin-note`} role="status" className="mt-2.5 mb-0 min-h-5 text-sm text-fog">
                {pinCopy.note}
              </p>
            </div>
          </div>
        );
      case 'access':
        return (
          <div className="flex flex-col gap-4">
            <button
              type="button"
              aria-pressed={state.basement}
              aria-controls={`${ids}-basement`}
              onClick={() => update({ basement: !state.basement })}
              className={`inline-flex min-h-12 w-fit cursor-pointer items-center gap-2.5 rounded-[6px] border-[1.5px] px-4 text-[15px] font-semibold ${chip(state.basement)}`}
            >
              <Icon name="parking" />
              The car is in a basement or low-height car park
            </button>
            <div id={`${ids}-basement`} hidden={!state.basement} className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
              <div>
                <label htmlFor={`${ids}-level`} className="mb-2 block text-sm font-semibold">
                  Parking level
                </label>
                <input id={`${ids}-level`} type="text" value={state.level} onChange={(e) => update({ level: e.target.value })} placeholder="e.g. B2" className={field} />
              </div>
              <div>
                <label htmlFor={`${ids}-height`} className="mb-2 block text-sm font-semibold">
                  Height limit on the sign
                </label>
                <input id={`${ids}-height`} type="text" value={state.heightLimit} onChange={(e) => update({ heightLimit: e.target.value })} placeholder="e.g. 2.1 m" className={field} />
              </div>
            </div>
          </div>
        );
      case 'destination':
        return (
          <div>
            <label htmlFor={`${ids}-dest`} className="mb-2 block text-sm font-semibold">
              Destination (optional)
            </label>
            <input id={`${ids}-dest`} type="text" value={state.destination} onChange={(e) => update({ destination: e.target.value })} placeholder="Home, a garage, the dealer…" className={field} />
          </div>
        );
      case 'summary':
        return (
          <p className="m-0 max-w-[520px] text-base leading-relaxed text-fog">
            Check the ticket, then press <strong className="text-concrete">Send on WhatsApp</strong>. WhatsApp opens with the message ready and nothing is sent until you press send there. You can still edit it.
          </p>
        );
    }
  };

  const isLast = stepIndex === DISPATCH_STEPS.length - 1;

  return (
        <div className="flex flex-wrap items-start gap-[clamp(24px,3vw,40px)]">
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="label mb-4 text-fog" aria-hidden="true">
              Step {stepIndex + 1} of {DISPATCH_STEPS.length}
            </p>
            <div className="mb-6 flex gap-1.5" aria-hidden="true">
              {DISPATCH_STEPS.map((s, i) => (
                <span key={s.key} className={`h-1 flex-1 rounded-full ${i <= stepIndex ? 'bg-signal' : 'bg-line-dark'}`} />
              ))}
            </div>

              <fieldset key={step.key} className={`m-0 min-h-[280px] border-0 p-0 ${interacted ? 'step-enter' : ''}`}>
                <legend className="mb-4 p-0">
                  <h3 ref={headingRef} tabIndex={-1} className="m-0 font-display text-[clamp(24px,2.6vw,32px)] leading-none font-extrabold uppercase [font-stretch:78%] focus:outline-none">
                    <span className="mr-3 font-mono text-sm font-semibold tracking-[0.06em] text-fog">
                      {String(stepIndex + 1).padStart(2, '0')}
                    </span>
                    {step.title}
                  </h3>
                </legend>
                {renderStep()}
              </fieldset>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {stepIndex > 0 && (
                <button
                  type="button"
                  onClick={() => go(stepIndex - 1)}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[6px] border-[1.5px] border-line-dark bg-transparent px-4 font-semibold text-concrete"
                >
                  <Icon name="arrow-left" />
                  Back
                </button>
              )}
              {!isLast && (
                <button
                  type="button"
                  onClick={() => go(stepIndex + 1)}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-[6px] border-[1.5px] border-concrete bg-concrete px-5 font-bold text-ink"
                >
                  {stepIndex === DISPATCH_STEPS.length - 2 ? 'Review ticket' : 'Next'}
                  <Icon name="arrow" />
                </button>
              )}
              {!isLast && (
                <button
                  type="button"
                  onClick={() => go(DISPATCH_STEPS.length - 1)}
                  className="inline-flex min-h-12 cursor-pointer items-center px-3 font-semibold text-fog underline underline-offset-4"
                >
                  Skip to send
                </button>
              )}
            </div>
          </div>

          <aside aria-label="Your message preview" className="min-w-0 flex-[1_1_340px] overflow-hidden rounded-[6px] bg-concrete text-ink">
            <div className="chevron h-2.5" aria-hidden="true" />
            <div className="flex items-baseline justify-between gap-3 border-b-[1.5px] border-dashed border-[#B9B4A9] px-6 pt-6 pb-2">
              <p className="m-0 font-mono text-[13px] font-bold tracking-[0.06em]">DISPATCH TICKET</p>
              <p className="m-0 font-mono text-xs font-semibold text-muted">{done} OF 4 DETAILS</p>
            </div>
            <div className="h-1 bg-line" aria-hidden="true">
              <div className="h-1 origin-left bg-ink transition-transform" style={{ transform: `scaleX(${done / 4})` }} />
            </div>
            <dl ref={ticketRef} aria-live="polite" className="m-0 grid grid-cols-[96px_1fr] gap-x-3 gap-y-3 px-6 py-[18px] font-mono text-sm leading-snug font-medium">
              {lines.map((line) => (
                <div key={line.label} className="contents">
                  <dt className="text-muted">{line.label}</dt>
                  <dd className="m-0 font-semibold [overflow-wrap:anywhere]">{line.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2.5 px-6 pt-2 pb-6">
              <a
                href={waHref}
                {...WA_LINK_PROPS}
                onClick={() => track({ event: 'dispatch_submit' })}
                className="btn btn-wa min-h-14 text-[17px]"
              >
                <Icon name="whatsapp" />
                Send on WhatsApp
              </a>
              <a href={telHref()} data-track="call" data-placement="dispatch_helper" className="btn min-h-[52px] border-[1.5px] border-ink font-bold text-ink">
                <Icon name="phone" />
                Rather talk? Call {phoneDisplay}
              </a>
              <p className="m-0 mt-1 text-[13px] leading-snug text-muted">
                Opens WhatsApp with this message ready. You can edit it before sending.
              </p>
            </div>
          </aside>
        </div>
  );
}
