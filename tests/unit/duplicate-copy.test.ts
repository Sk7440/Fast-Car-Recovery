import { describe, expect, test } from 'vitest';
import { normalise, shingles, visibleText } from '../../scripts/check-duplicate-copy';

const overlap = (a: string, b: string): string[] => {
  const left = shingles(normalise(visibleText(`<body>${a}</body>`)));
  return [...shingles(normalise(visibleText(`<body>${b}</body>`)))].filter((s) => left.has(s));
};

describe('duplicate-copy guard', () => {
  test('flags a sentence copied word for word', () => {
    const sentence = '<p>Our drivers secure every wheel before the vehicle leaves the kerb.</p>';
    expect(overlap(sentence, sentence).length).toBeGreaterThan(0);
  });

  test('ignores text inside script, nav, header and footer', () => {
    const hidden = '<nav>one two three four five six seven eight nine</nav><footer>one two three four five six seven eight nine</footer>';
    expect(overlap(hidden, hidden)).toEqual([]);
  });

  test('shared service and place names alone are not a match', () => {
    const a = '<p>Car Towing & Recovery in Dubai Marina, Business Bay, Downtown Dubai and Deira.</p>';
    const b = '<h2>Car Towing & Recovery in Dubai Marina, Business Bay, Downtown Dubai and Deira</h2>';
    expect(overlap(a, b)).toEqual([]);
  });

  test('reworded copy on the same topic passes', () => {
    const a = '<p>We bring enough fuel to get you to the nearest petrol station quickly.</p>';
    const b = '<p>A can of fuel, sized for the short drive to the closest pump.</p>';
    expect(overlap(a, b)).toEqual([]);
  });
});
