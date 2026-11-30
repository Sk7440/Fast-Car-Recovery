'use client';

import { useState } from 'react';

/** "At the roadside now?" Tick each step as you go. Nothing is stored. */
export function RoadsideChecklist({ steps }: { steps: readonly string[] }) {
  const [done, setDone] = useState<readonly boolean[]>(() => steps.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <>
      <div className="mb-3.5 h-1.5 overflow-hidden rounded-[3px] bg-[#EAE7E0]" aria-hidden="true">
        <div className="h-full origin-left rounded-[3px] bg-ink transition-transform" style={{ transform: `scaleX(${count / steps.length})` }} />
      </div>
      <p className="sr-only" aria-live="polite">
        {count} of {steps.length} steps done
      </p>
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
        {steps.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={done[i]}
              onClick={() => setDone((prev) => prev.map((d, j) => (j === i ? !d : d)))}
              className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-[6px] border-[1.5px] px-3 text-left text-[15px] font-semibold text-ink ${
                done[i] ? 'border-ink bg-[#FFF6D6]' : 'border-line bg-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex size-[22px] flex-none items-center justify-center rounded-[4px] border-2 border-ink text-sm font-black text-signal ${
                  done[i] ? 'bg-ink' : 'bg-white'
                }`}
              >
                {done[i] ? '✓' : ''}
              </span>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
