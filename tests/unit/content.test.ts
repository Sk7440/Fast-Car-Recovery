import { describe, expect, test } from 'vitest';
import { AREA_META_HOOK } from '@/lib/area-meta';
import { ALSO_COVERED, AREA_ITEMS } from '@/lib/areas';
import { AREA_SLUGS, SERVICE_SLUGS } from '@/lib/catalog';
import { homeFaqs } from '@/lib/faqs';
import { GUIDES } from '@/lib/guides';
import { JOB_PHOTOS } from '@/lib/jobs';
import { areaDescription, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

/** Every sentence of copy an area page renders from its own data. */
function areaSentences(area: (typeof AREA_ITEMS)[number]): string[] {
  const text = [
    area.intro,
    ...area.accessNotes.flatMap((n) => [n.title, n.body]),
    ...area.faqs.flatMap((f) => [f.q, f.a]),
  ].join(' ');
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

/** Every run of 12 consecutive words in a sentence. */
function shingles(sentence: string, size = 12): string[] {
  const words = sentence.split(' ');
  if (words.length < size) return [];
  return Array.from({ length: words.length - size + 1 }, (_, i) => words.slice(i, i + size).join(' '));
}

describe('area pages are not doorway pages', () => {
  test('no two areas share a run of 12 or more words', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const area of AREA_ITEMS) {
      const own = new Set(areaSentences(area).flatMap((s) => shingles(s)));
      for (const shingle of own) {
        const other = seen.get(shingle);
        if (other && other !== area.slug) clashes.push(`${other} ↔ ${area.slug}: "${shingle}"`);
        seen.set(shingle, area.slug);
      }
    }
    expect(clashes).toEqual([]);
  });

  test('each area has a 2–3 sentence intro, 3 access notes and 3–4 FAQs', () => {
    for (const area of AREA_ITEMS) {
      const sentences = area.intro.split(/(?<=[.!?])\s+/).length;
      expect(sentences, area.slug).toBeGreaterThanOrEqual(2);
      expect(sentences, area.slug).toBeLessThanOrEqual(3);
      expect(area.accessNotes).toHaveLength(3);
      expect(area.faqs.length, area.slug).toBeGreaterThanOrEqual(3);
      expect(area.faqs.length, area.slug).toBeLessThanOrEqual(4);
    }
  });

  test('nearby areas are real priority areas and never the page itself', () => {
    for (const area of AREA_ITEMS) {
      expect(area.nearby.length, area.slug).toBeGreaterThanOrEqual(2);
      for (const slug of area.nearby) {
        expect(AREA_SLUGS).toContain(slug);
        expect(slug).not.toBe(area.slug);
      }
    }
  });

  test('operational facts stay unverified until the client confirms', () => {
    expect(AREA_ITEMS.every((a) => a.verification.operational === false)).toBe(true);
  });
});

describe('catalogue completeness', () => {
  test('7 services, 21 areas, 6 guides with matching slugs', () => {
    expect(SERVICE_ITEMS.map((s) => s.slug)).toEqual([...SERVICE_SLUGS]);
    expect(SERVICE_ITEMS.map((s) => s.name)).toEqual([
      'Car Towing & Recovery',
      'Roadside Assistance',
      'Battery Jump Start',
      'Flat Tyre Change',
      'Fuel Delivery',
      'Car Lockout Service',
      'Garage & Workshop',
    ]);
    expect(AREA_ITEMS.map((a) => a.slug)).toEqual([...AREA_SLUGS]);
    expect(GUIDES).toHaveLength(6);
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(6);
  });

  test('service related links and guide references point to active services', () => {
    const activeSlugs = new Set(SERVICE_SLUGS);
    for (const service of SERVICE_ITEMS) {
      for (const relatedSlug of service.related) expect(activeSlugs, service.slug).toContain(relatedSlug);
    }
    for (const guide of GUIDES) {
      for (const relatedSlug of guide.relatedServices) expect(activeSlugs, guide.slug).toContain(relatedSlug);
    }
  });

  test('the lockout safety line is word for word', () => {
    const lockout = SERVICE_ITEMS.find((s) => s.slug === 'car-lockout');
    expect(lockout?.safetyNote).toBe('If a child or pet is inside, call 999 first.');
  });

  test('the jobs carousel holds real photos only', () => {
    expect(JOB_PHOTOS.length).toBe(9);
    expect(JOB_PHOTOS.every((p) => !p.stock)).toBe(true);
  });

  test('also-covered list leaves out unconfirmed edge-of-coverage places', () => {
    for (const place of ['Hatta', 'Jebel Ali', 'Dubai South', 'Al Qudra']) {
      expect(ALSO_COVERED.some((p) => p.includes(place))).toBe(false);
    }
  });
});

describe('copy rules', () => {
  const allCopy = JSON.stringify({ SERVICE_ITEMS, AREA_ITEMS, GUIDES, PAGE_META, faqs: homeFaqs() });

  test('nothing suggests the service is limited to 21 areas', () => {
    expect(allCopy).not.toMatch(/21 (dubai )?areas/i);
  });

  test('no unverifiable superlatives or "near me" stuffing', () => {
    expect(allCopy).not.toMatch(/\b(best|cheapest|#1|number one|fastest|quickest in dubai)\b/i);
    expect(allCopy).not.toMatch(/near me/i);
  });

  test('no ETA promises', () => {
    expect(allCopy).not.toMatch(/\b\d+\s*(min|minute|minutes)\b(?! read)/i);
  });
});

describe('meta descriptions are 140–160 characters', () => {
  const within = (text: string) => text.length >= 140 && text.length <= 160;

  test.each(SERVICE_ITEMS.map((s) => [s.slug, s.metaDescription]))('service %s', (_slug, text) => {
    expect(text.length).toSatisfy(() => within(text));
  });

  test.each(AREA_ITEMS.map((a) => [a.slug, areaDescription(a.name, AREA_META_HOOK[a.slug])]))(
    'area %s',
    (_slug, text) => {
      expect(text.length).toSatisfy(() => within(text));
    },
  );

  test.each(GUIDES.map((g) => [g.slug, g.metaDescription]))('guide %s', (_slug, text) => {
    expect(text.length).toSatisfy(() => within(text));
  });

  test.each(Object.entries(PAGE_META).map(([k, v]) => [k, v.description]))('page %s', (_k, text) => {
    expect(text.length).toSatisfy(() => within(text));
  });

  test('every description is unique', () => {
    const all = [
      ...SERVICE_ITEMS.map((s) => s.metaDescription),
      ...AREA_ITEMS.map((a) => areaDescription(a.name, AREA_META_HOOK[a.slug])),
      ...GUIDES.map((g) => g.metaDescription),
      ...Object.values(PAGE_META).map((p) => p.description),
    ];
    expect(new Set(all).size).toBe(all.length);
  });
});
