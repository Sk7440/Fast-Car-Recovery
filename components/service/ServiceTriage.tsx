'use client';

import type { ImgAttrs } from '@/lib/img';
import Link from 'next/link';
import { useState } from 'react';
import { SYMPTOMS } from '@/lib/catalog';
import { telHref, WA_LINK_PROPS, whatsappHref } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';
import { PlainImg } from '@/components/ui/PlainImg';

export interface TriageService {
  slug: string;
  name: string;
  waPhrase: string;
  why: string;
  ask: string;
  photo: ImgAttrs;
}

interface ServiceTriageProps {
  services: readonly TriageService[];
  phoneDisplay: string;
}

/** "Not sure what you need?" Pick a symptom; the recommended service updates live. */
export function ServiceTriage({ services, phoneDisplay }: ServiceTriageProps) {
  const [picked, setPicked] = useState(0);
  const symptom = SYMPTOMS[picked];
  const rec = services.find((s) => s.slug === symptom.service) ?? services[0];
  const wa = whatsappHref({ service: rec.waPhrase, issue: symptom.label });

  return (
    <div className="flex flex-wrap gap-[clamp(24px,4vw,56px)] p-[clamp(24px,4vw,48px)]">
      <div className="min-w-0 flex-[1_1_440px]">
        <h2 id="pick-h" className="h-display m-0 mb-2 text-[clamp(28px,3vw,40px)] [font-stretch:75%]">
          Not sure what you need?
        </h2>
        <p className="m-0 mb-6 text-fog">Pick what you’re seeing right now.</p>
        <div role="group" aria-label="What’s happening?" className="flex flex-col gap-2">
          {SYMPTOMS.map((s, i) => {
            const on = picked === i;
            return (
              <button
                key={s.key}
                type="button"
                aria-pressed={on}
                aria-controls="triage-result"
                onClick={() => setPicked(i)}
                className={`flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-[6px] border-[1.5px] px-[18px] text-left font-semibold ${
                  on ? 'border-signal bg-signal text-ink' : 'border-line-dark bg-asphalt text-concrete hover:border-fog'
                }`}
              >
                <span>{s.label}</span>
                <Icon name="arrow" />
              </button>
            );
          })}
        </div>
      </div>
      <div
        id="triage-result"
        role="region"
        aria-live="polite"
        aria-label="Recommended service"
        className="flex min-w-0 flex-[1_1_420px] flex-col overflow-hidden rounded-[6px] bg-concrete text-ink"
      >
        <div className="relative aspect-video">
          <PlainImg key={rec.slug} attrs={rec.photo} className="object-cover" />
        </div>
        <div className="flex flex-1 flex-col gap-3.5 p-6">
          <p className="label m-0 text-xs text-muted">You probably need</p>
          <p className="h-display m-0 text-[clamp(30px,3vw,40px)] leading-none [font-stretch:75%]">
            <Link href={`/services/${rec.slug}`} className="text-ink">
              {rec.name}
            </Link>
          </p>
          <p className="m-0 text-base text-body">{rec.why}</p>
          <p className="m-0 text-[15px]">
            <strong>Tell us:</strong> {rec.ask}
          </p>
          <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
            <a href={telHref()} data-track="call" data-placement="triage" className="btn btn-call min-h-[52px] flex-[1_1_180px] text-[17px]">
              <Icon name="phone" />
              Call {phoneDisplay}
            </a>
            <a href={wa} {...WA_LINK_PROPS} data-track="whatsapp" data-placement="triage" data-service={rec.waPhrase} className="btn btn-wa min-h-[52px] flex-[1_1_180px]">
              <Icon name="whatsapp" />
              WhatsApp about this
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
