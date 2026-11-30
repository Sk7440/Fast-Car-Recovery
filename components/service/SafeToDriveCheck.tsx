'use client';

import { useState } from 'react';

const QUESTIONS = [
  'Is a warning light red or flashing?',
  'Is there smoke, a burning smell or leaking fluid?',
  'Has a knock affected a wheel, the steering or the brakes?',
] as const;

type Answer = boolean | null;

const toggle = (on: boolean) =>
  on ? 'border-signal bg-signal text-ink' : 'border-line-dark bg-asphalt text-concrete hover:border-fog';

/** "Is it safe to drive?" Three yes/no questions with a live verdict. */
export function SafeToDriveCheck() {
  const [answers, setAnswers] = useState<readonly Answer[]>([null, null, null]);
  const set = (index: number, value: boolean) =>
    setAnswers((prev) => prev.map((a, i) => (i === index ? value : a)));

  const anyYes = answers.some((a) => a === true);
  const allNo = answers.every((a) => a === false);
  const verdict = anyYes
    ? { title: 'Don’t drive it — book a flatbed', body: 'Switch on hazards, move to a safe spot only if you can, and call us. The car goes on the deck with its wheels off the road.', cls: 'bg-signal text-ink' }
    : allNo
      ? { title: 'A roadside fix may sort it', body: 'Call and describe what’s happening. If it turns out to need a tow, the flatbed comes to you.', cls: 'bg-concrete text-ink' }
      : { title: 'Answer all three', body: 'On a highway? Get behind the barrier before anything else.', cls: 'bg-asphalt text-concrete' };

  return (
    <div>
      <div className="flex flex-col">
        {QUESTIONS.map((question, i) => (
          <div key={question} className="flex flex-wrap items-center justify-between gap-3 border-t border-line-dark py-4">
            <p className="m-0 flex-[1_1_300px] text-[17px] font-semibold" id={`safe-q-${i}`}>
              {question}
            </p>
            <div role="group" aria-labelledby={`safe-q-${i}`} className="flex gap-2">
              <button type="button" aria-pressed={answers[i] === true} onClick={() => set(i, true)} className={`min-h-12 min-w-[72px] cursor-pointer rounded-[6px] border-[1.5px] font-bold ${toggle(answers[i] === true)}`}>
                Yes
              </button>
              <button type="button" aria-pressed={answers[i] === false} onClick={() => set(i, false)} className={`min-h-12 min-w-[72px] cursor-pointer rounded-[6px] border-[1.5px] font-bold ${toggle(answers[i] === false)}`}>
                No
              </button>
            </div>
          </div>
        ))}
      </div>
      <div role="status" className={`mt-5 rounded-[6px] p-5 ${verdict.cls}`}>
        <p className="h-display m-0 text-[26px] leading-[1.05] [font-stretch:78%]">{verdict.title}</p>
        <p className="mt-2 mb-0 text-base">{verdict.body}</p>
      </div>
    </div>
  );
}
