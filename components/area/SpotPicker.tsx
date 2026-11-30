'use client';

import { useId, useState } from 'react';
import { WA_LINK_PROPS, buildWhatsAppMessage, whatsappHref } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';

const LEVELS = ['Street level', 'Basement B1', 'Basement B2', 'Basement B3 or lower', 'Podium / upper level'] as const;

interface SpotPickerProps {
  areaName: string;
  spots: readonly string[];
}

/** "Where in {Area}?" Two taps build the WhatsApp message for the driver. */
export function SpotPicker({ areaName, spots }: SpotPickerProps) {
  const [spot, setSpot] = useState('');
  const [level, setLevel] = useState<string>(LEVELS[0]);
  const ids = useId();
  const context = { area: areaName, extra: [spot && `Near: ${spot}`, `Parking: ${level}`] };
  const preview = buildWhatsAppMessage(context);
  const tip = level.startsWith('Basement')
    ? 'Basement pickup: send a photo of the height-limit sign after this message.'
    : 'Add your live location in WhatsApp after sending, if you can.';

  return (
    <div className="flex flex-wrap gap-[clamp(24px,4vw,56px)]">
      <div className="min-w-0 flex-[1_1_520px]">
        <p id={`${ids}-near`} className="label mb-3 text-fog">
          Nearest place
        </p>
        <div role="group" aria-labelledby={`${ids}-near`} className="mb-6 flex flex-wrap gap-2">
          {spots.map((s) => {
            const on = spot === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setSpot(on ? '' : s)}
                className={`min-h-12 cursor-pointer rounded-full border-[1.5px] px-4 text-[15px] font-semibold ${
                  on ? 'border-signal bg-signal text-ink' : 'border-line-dark bg-asphalt text-concrete hover:border-fog'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
        <label htmlFor={`${ids}-level`} className="label mb-3 block text-fog">
          Parking level
        </label>
        <select
          id={`${ids}-level`}
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="min-h-[52px] w-full max-w-[360px] rounded-[6px] border-[1.5px] border-line-dark bg-asphalt px-3.5 text-base text-concrete"
        >
          {LEVELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 rounded-[6px] bg-concrete p-6 text-ink">
        <p className="m-0 font-mono text-xs font-bold tracking-[0.08em]">YOUR MESSAGE</p>
        <p aria-live="polite" className="m-0 rounded-[6px] border border-line bg-white p-4 font-mono text-sm leading-relaxed font-medium whitespace-pre-line">
          {preview}
        </p>
        <a
          href={whatsappHref(context)}
          {...WA_LINK_PROPS}
          data-track="whatsapp"
          data-placement="area_spot_picker"
          data-area={areaName}
          className="btn btn-wa min-h-14 text-[17px]"
        >
          <Icon name="whatsapp" />
          Send on WhatsApp
        </a>
        <p className="m-0 text-[13px] text-muted">{tip}</p>
      </div>
    </div>
  );
}
