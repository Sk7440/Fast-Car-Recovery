import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { homeAnswers, homeFaqs } from '@/lib/faqs';

const wordCount = (text: string): number => text.trim().split(/\s+/).length;
const answers = Object.values(homeAnswers());

describe('homepage question headings', () => {
  test('there are 4 to 6 of them and each one is a question', () => {
    expect(answers.length).toBeGreaterThanOrEqual(4);
    expect(answers.length).toBeLessThanOrEqual(6);
    for (const { q } of answers) expect(q).toMatch(/\?$/);
  });

  test.each(answers.map(({ q, a }) => [q, a]))('"%s" has a 40 to 60 word answer', (_q, a) => {
    expect(wordCount(a)).toBeGreaterThanOrEqual(40);
    expect(wordCount(a)).toBeLessThanOrEqual(60);
  });

  test('no question is asked twice on the page', () => {
    const questions = [...answers, ...homeFaqs()].map(({ q }) => q);
    expect(new Set(questions).size).toBe(questions.length);
  });

  test('no answer states a price the owner has not confirmed', () => {
    expect(JSON.stringify(answers)).not.toMatch(/AED|dirham/i);
  });
});

describe('truck wording matches a one-truck business', () => {
  test.each(['app/page.tsx', 'app/about/page.tsx', 'app/locations/dubai/page.tsx', 'components/home/HomeHero.tsx', 'lib/faqs.ts'])(
    '%s',
    (file) => {
      expect(readFileSync(file, 'utf8')).not.toMatch(/\btrucks\b|nearest (available )?(truck|one available)/i);
    },
  );
});
