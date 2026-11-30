'use client';

import { useId, useState, type FormEvent } from 'react';
import { track } from '@/lib/analytics';
import { whatsappHref } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';

const MAX = 500;

const input =
  'w-full min-h-[54px] rounded-[6px] border-[1.5px] border-[#8C8676] bg-white px-3.5 text-base text-ink';

/**
 * "Send the details": opens WhatsApp with the fields URL-encoded. Nothing is
 * stored or sent anywhere else. Works as a plain GET to wa.me without JS.
 */
export function ContactForm({ phoneDisplay, telHref }: { phoneDisplay: string; telHref: string }) {
  const ids = useId();
  const [where, setWhere] = useState('');
  const [to, setTo] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!where.trim()) {
      setError('Tell us where the car is so we can send the right truck.');
      document.getElementById(`${ids}-where`)?.focus();
      return;
    }
    setError('');
    const href = whatsappHref({
      location: where.slice(0, MAX),
      vehicle: vehicle.slice(0, MAX),
      extra: [to.trim() && `Going to: ${to.trim().slice(0, MAX)}`, message.trim() && `What happened: ${message.trim().slice(0, MAX)}`],
    });
    track({ event: 'whatsapp_click', placement: 'contact_form' });
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <form aria-labelledby="form-h" noValidate onSubmit={onSubmit} className="min-w-0 flex-[1_1_520px]">
      <h2 id="form-h" className="h2 m-0 mb-2 text-[clamp(30px,3.4vw,46px)]">
        Send the details
      </h2>
      <p className="m-0 mb-7 text-base text-muted">We’ll open WhatsApp with this filled in. Only the first field is required.</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-[18px]">
        <div className="col-span-full">
          <label htmlFor={`${ids}-where`} className="mb-2 block font-bold">
            Where is the car now? <span className="text-error" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id={`${ids}-where`}
            name="where"
            type="text"
            required
            maxLength={MAX}
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${ids}-where-err` : undefined}
            placeholder="e.g. JLT Cluster D, basement B1"
            className={`${input} ${error ? 'border-error' : 'border-ink'}`}
          />
          <p id={`${ids}-where-err`} role="alert" className="mt-1.5 mb-0 flex min-h-5 items-center gap-1.5 text-sm font-semibold text-error">
            {error && (
              <>
                <Icon name="warning" size={16} />
                {error}
              </>
            )}
          </p>
        </div>
        <div>
          <label htmlFor={`${ids}-to`} className="mb-2 block font-bold">
            Where should it go?
          </label>
          <input id={`${ids}-to`} name="to" type="text" maxLength={MAX} value={to} onChange={(e) => setTo(e.target.value)} placeholder="Home, a garage, the dealer…" className={input} />
        </div>
        <div>
          <label htmlFor={`${ids}-veh`} className="mb-2 block font-bold">
            Vehicle
          </label>
          <input id={`${ids}-veh`} name="vehicle" type="text" maxLength={MAX} value={vehicle} onChange={(e) => setVehicle(e.target.value)} placeholder="e.g. Toyota Land Cruiser" className={input} />
        </div>
        <div className="col-span-full">
          <label htmlFor={`${ids}-msg`} className="mb-2 block font-bold">
            What happened?
          </label>
          <textarea
            id={`${ids}-msg`}
            name="message"
            rows={4}
            maxLength={MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="It won’t start, there’s a warning light…"
            className={`${input} resize-y py-3.5 leading-normal`}
          />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-wa min-h-[58px] cursor-pointer border-0 px-[26px] text-[17px]">
          <Icon name="whatsapp" />
          Continue in WhatsApp
        </button>
        <span className="text-sm text-muted">
          Or call{' '}
          <a href={telHref} data-track="call" data-placement="contact_form" className="inline-flex min-h-12 items-center font-bold text-ink">
            {phoneDisplay}
          </a>
        </span>
      </div>
    </form>
  );
}
