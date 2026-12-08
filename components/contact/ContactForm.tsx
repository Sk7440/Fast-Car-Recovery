'use client';

import { useId, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { track } from '@/lib/analytics';
import { SERVICES } from '@/lib/catalog';
import { whatsappHref } from '@/lib/contact';

const MAX = 500;
const FIELD =
  'mt-2 w-full min-h-12 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-zinc-500 focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none';
const LABEL = 'block text-sm font-semibold text-ink';

const trimTo = (value: string): string => value.trim().slice(0, MAX);

/**
 * WhatsApp request form. On submit it opens WhatsApp with every field
 * URL-encoded into the message. Nothing is stored or sent anywhere else.
 */
export function ContactForm() {
  const ids = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!location.trim()) {
      setError('Please tell us where the car is, so we can send the right help.');
      document.getElementById(`${ids}-location`)?.focus();
      return;
    }
    setError('');
    const chosen = SERVICES.find((s) => s.slug === service);
    const href = whatsappHref({
      service: chosen?.waPhrase,
      location: trimTo(location),
      extra: [
        name.trim() && `Name: ${trimTo(name)}`,
        phone.trim() && `Call-back number: ${trimTo(phone)}`,
        message.trim() && `Details: ${trimTo(message)}`,
      ].filter((line): line is string => Boolean(line)),
    });
    track({ event: 'form_submit', placement: 'contact-form' });
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <form aria-labelledby={`${ids}-h`} noValidate onSubmit={onSubmit} className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
      <h2 id={`${ids}-h`} className="text-2xl font-extrabold tracking-tight text-ink">
        Send a request on WhatsApp
      </h2>
      <p className="mt-2 text-[15px] text-zinc-600">Fill in what you can. We open WhatsApp with your message ready to send.</p>
      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor={`${ids}-name`} className={LABEL}>
            Your name
          </label>
          <input id={`${ids}-name`} type="text" autoComplete="name" maxLength={MAX} value={name} onChange={(e) => setName(e.target.value)} className={FIELD} />
        </div>
        <div>
          <label htmlFor={`${ids}-phone`} className={LABEL}>
            Phone number
          </label>
          <input id={`${ids}-phone`} type="tel" autoComplete="tel" inputMode="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05x xxx xxxx" className={FIELD} />
        </div>
        <div>
          <label htmlFor={`${ids}-location`} className={LABEL}>
            Where is the car? <span aria-hidden="true" className="text-brand">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id={`${ids}-location`}
            type="text"
            required
            maxLength={MAX}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${ids}-location-err`}
            placeholder="Area, street or landmark, e.g. JLT Cluster D, level B1"
            className={`${FIELD} ${error ? 'border-brand' : ''}`}
          />
          <p id={`${ids}-location-err`} role="alert" className="mt-1.5 flex min-h-5 items-center gap-1.5 text-sm font-semibold text-brand-dark">
            {error ? (
              <>
                <Icon name="warning" size={16} />
                {error}
              </>
            ) : null}
          </p>
        </div>
        <div>
          <label htmlFor={`${ids}-service`} className={LABEL}>
            What do you need?
          </label>
          <select id={`${ids}-service`} value={service} onChange={(e) => setService(e.target.value)} className={FIELD}>
            <option value="">Not sure yet</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${ids}-message`} className={LABEL}>
            Anything else?
          </label>
          <textarea
            id={`${ids}-message`}
            rows={4}
            maxLength={MAX}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Car model, what happened, where it should go"
            className={`${FIELD} resize-y`}
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-wa px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-wa-dark hover:shadow-md active:translate-y-px"
        >
          <Icon name="whatsapp" size={18} />
          Open WhatsApp with my request
        </button>
        <p className="text-center text-xs text-zinc-600">Opens WhatsApp. Nothing is saved on this website.</p>
      </div>
    </form>
  );
}
