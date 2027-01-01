import { describe, expect, test } from 'vitest';
import { AREA_META_HOOK } from '@/lib/area-meta';
import { ALSO_COVERED, AREA_ITEMS } from '@/lib/areas';
import { AREA_SLUGS, SERVICE_SLUGS } from '@/lib/catalog';
import { areaPlaces } from '@/lib/areas';
import { homeFaqs } from '@/lib/faqs';
import { GUIDES } from '@/lib/guides';
import { areaDescription, areaTitle, fullTitle, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import sitemap from '@/app/sitemap';
import { REDIRECTS } from '@/lib/redirects';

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


  test('every intro is answer-first: service, area, Dubai, 24 hours, phone', () => {
    for (const area of AREA_ITEMS) {
      const first = area.intro.split(/(?<=[.!?])\s+/)[0];
      expect(first, area.slug).toMatch(/car recovery/i);
      expect(first, area.slug).toContain(area.name.split(' & ')[0]);
      expect(first, area.slug).toContain('Dubai');
      expect(first, area.slug).toContain('24 hours');
      expect(first, area.slug).toContain('+971 50 164 5421');
      expect(area.updatedAt, area.slug).toBe('2026-12-26');
    }
  });

  test('pairwise similarity of area copy stays under 30% (8-word shingles)', () => {
    const body = (area: (typeof AREA_ITEMS)[number]) =>
      [area.intro, ...area.accessNotes.map((n) => n.body), ...area.faqs.map((f) => f.a)].join(' ');
    const sentencesOf = (text: string) =>
      text.split(/(?<=[.!?])\s+/).map((x) => x.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    const sets = AREA_ITEMS.map((a) => new Set(sentencesOf(body(a)).flatMap((x) => shingles(x, 8))));
    let worst = 0;
    let pair = '';
    for (let i = 0; i < AREA_ITEMS.length; i++) {
      for (let j = i + 1; j < AREA_ITEMS.length; j++) {
        const shared = [...sets[i]].filter((x) => sets[j].has(x)).length;
        const sim = shared / Math.min(sets[i].size, sets[j].size);
        if (sim > worst) { worst = sim; pair = `${AREA_ITEMS[i].slug} vs ${AREA_ITEMS[j].slug}`; }
      }
    }
    expect(worst, pair).toBeLessThan(0.3);
  });

  test('priority services, guide and places are real, with no placeholder spots', () => {
    const guideSlugs = new Set(GUIDES.map((g) => g.slug));
    for (const area of AREA_ITEMS) {
      expect(area.priorityServices, area.slug).toHaveLength(3);
      for (const slug of area.priorityServices) expect(SERVICE_SLUGS, area.slug).toContain(slug);
      expect(new Set(area.priorityServices).size, area.slug).toBe(3);
      expect(guideSlugs, area.slug).toContain(area.guideSlug);
      for (const place of areaPlaces(area)) {
        expect(place, area.slug).not.toMatch(/somewhere else|another tower/i);
      }
    }
    const businessBay = AREA_ITEMS.find((a) => a.slug === 'business-bay');
    expect(businessBay && areaPlaces(businessBay)).toContain('Bay Avenue');
  });

  test('operational facts stay unverified until the client confirms', () => {
    expect(AREA_ITEMS.every((a) => a.verification.operational === false)).toBe(true);
  });
});

describe('catalogue completeness', () => {
  test('10 services in the reference order, 21 areas, 16 guides', () => {
    expect(SERVICE_ITEMS.map((s) => s.slug)).toEqual([...SERVICE_SLUGS]);
    expect(SERVICE_ITEMS.map((s) => s.slug)).toEqual([
      'car-towing',
      'flatbed-recovery',
      'accident-recovery',
      'motorcycle-recovery',
      'roadside-assistance',
      'battery-jump-start',
      'flat-tyre',
      'fuel-delivery',
      'car-lockout',
      'garage-services',
    ]);
    expect(AREA_ITEMS.map((a) => a.slug)).toEqual([...AREA_SLUGS]);
    expect(GUIDES).toHaveLength(16);
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(16);
  });

  test('every service page has a full set of sections', () => {
    for (const service of SERVICE_ITEMS) {
      expect(service.included.length, service.slug).toBeGreaterThanOrEqual(5);
      expect(service.types, service.slug).toHaveLength(4);
      expect(service.faqs.filter((f) => !f.requires).length, service.slug).toBeGreaterThanOrEqual(5);
    }
  });

  test('all ten service pages answer first and carry steps, price factors and links', () => {
    const priority = [...SERVICE_SLUGS];
    const validHrefs = new Set([
      ...SERVICE_ITEMS.map((s) => `/services/${s.slug}`),
      ...AREA_ITEMS.map((a) => `/locations/${a.slug}`),
      '/locations/dubai',
      ...GUIDES.map((g) => `/blog/${g.slug}`),
    ]);
    for (const slug of priority) {
      const service = SERVICE_ITEMS.find((s) => s.slug === slug);
      expect(service, slug).toBeDefined();
      if (!service) continue;
      expect(service.intro, slug).toContain('+971 50 164 5421');
      expect(service.intro, slug).toContain('Dubai');
      expect(service.intro, slug).toContain('24 hours');
      expect(service.steps?.length, slug).toBeGreaterThanOrEqual(4);
      expect(service.priceFactors?.length, slug).toBeGreaterThanOrEqual(4);
      expect(service.relatedLinks?.length, slug).toBeGreaterThanOrEqual(4);
      for (const link of service.relatedLinks ?? []) {
        expect(validHrefs.has(link.href), `${slug} -> ${link.href}`).toBe(true);
        expect(link.label.length, `${slug} -> ${link.href}`).toBeGreaterThan(15);
      }
      expect(['2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30'], slug).toContain(service.updatedAt);
    }
  });

  test('sitemap lastmod dates are honest per page', () => {
    const byPath = new Map(sitemap().map((entry) => [new URL(entry.url).pathname, String(entry.lastModified)]));
    expect(byPath.get('/services/car-towing')).toBe('2026-12-26');
    expect(byPath.get('/services/motorcycle-recovery')).toBe('2026-12-26');
    expect(byPath.get('/blog/car-towing-cost-dubai')).toBe('2026-12-26');
    expect(byPath.get('/blog/dead-battery-dubai-heat')).toBe('2026-12-26');
    expect(byPath.get('/blog/car-wont-start-dubai-checks')).toBe('2026-12-26');
    expect(byPath.get('/blog/flatbed-vs-wheel-lift-towing')).toBe('2026-12-26');
    expect(byPath.get('/blog/keys-locked-in-car-dubai')).toBe('2026-12-26');
    expect(byPath.get('/blog/motorcycle-transport-dubai')).toBe('2026-12-26');
    expect(byPath.size).toBe(56);
    expect(byPath.get('/blog/jump-start-or-replace-battery')).toBe('2026-12-27');
    expect(byPath.get('/blog/towing-car-to-workshop-dubai')).toBe('2026-12-28');
    expect(byPath.get('/blog/accident-car-cannot-be-driven-dubai')).toBe('2026-12-30');
    expect(byPath.get('/services/accident-recovery')).toBe('2026-12-29');
    expect(byPath.get('/blog/car-ran-out-of-fuel-dubai')).toBe('2026-12-30');
    expect(byPath.get('/services/fuel-delivery')).toBe('2026-12-30');
    expect(byPath.get('/services/garage-services')).toBe('2026-12-30');
    expect(byPath.get('/services/battery-jump-start')).toBe('2026-12-27');
    expect(byPath.get('/about')).toBe('2026-12-26');
    expect(byPath.get('/contact')).toBe('2026-12-30');
    expect(byPath.get('/privacy')).toBe('2026-12-23');
    expect(byPath.get('/terms')).toBe('2026-11-30');
  });

  test('every sitemap URL is a real route and guide aliases redirect to real guides', () => {
    const real = new Set([
      '/', '/services', '/locations', '/locations/dubai', '/blog', '/about', '/contact', '/privacy', '/terms',
      ...SERVICE_ITEMS.map((x) => `/services/${x.slug}`),
      ...AREA_ITEMS.map((x) => `/locations/${x.slug}`),
      ...GUIDES.map((x) => `/blog/${x.slug}`),
    ]);
    const paths = sitemap().map((e) => new URL(e.url).pathname);
    expect(paths).toHaveLength(56);
    for (const path of paths) expect(real.has(path), path).toBe(true);
    const wrong = ['/blog/car-wont-start-checks','/blog/flatbed-vs-tow-truck','/blog/keys-locked-in-car','/blog/ev-towing-dubai'];
    for (const path of wrong) {
      expect(paths, path).not.toContain(path);
      const r = REDIRECTS.find((x) => x.source === path);
      expect(r?.permanent, path).toBe(true);
      expect(real.has(r?.destination ?? ''), path).toBe(true);
    }
    for (const r of REDIRECTS) {
      if (!r.destination.includes(':')) expect(real.has(r.destination), r.source).toBe(true);
    }
  });

  test('the towing-cost guide is a full answer: 800+ words, factor table, FAQs', () => {
    const guide = GUIDES.find((g) => g.slug === 'car-towing-cost-dubai');
    expect(guide).toBeDefined();
    if (!guide) return;
    const text = [
      guide.standfirst,
      ...guide.blocks.flatMap((b) =>
        b.type === 'p' || b.type === 'h2'
          ? [b.text]
          : b.type === 'ul' || b.type === 'dont'
            ? [...b.items]
            : b.type === 'note' || b.type === 'link'
              ? [b.lead, b.text]
              : [b.caption, ...b.head, ...b.rows.flat()],
      ),
      ...(guide.faqs ?? []).flatMap((f) => [f.q, f.a]),
    ].join(' ');
    expect(text.split(/\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(800);
    expect(guide.blocks.some((b) => b.type === 'table')).toBe(true);
    expect(guide.faqs?.length).toBeGreaterThanOrEqual(4);
    expect(guide.updatedAt).toBe('2026-12-26');
    expect(text).not.toMatch(/\b(AED|dirhams?)\s*\d/i);
  });

  test('every guide is a full answer: quick answer, 800+ words, FAQs, links, fresh date', () => {
    for (const guide of GUIDES) {
      expect(guide.standfirst, guide.slug).toMatch(/^Quick answer:/);
      expect(guide.standfirst, guide.slug).toContain('+971 50 164 5421');
      const text = [
        guide.standfirst,
        ...guide.blocks.flatMap((b) =>
          b.type === 'p' || b.type === 'h2'
            ? [b.text]
            : b.type === 'ul' || b.type === 'dont'
              ? [...b.items]
              : b.type === 'note' || b.type === 'link'
                ? [b.lead, b.text]
                : [b.caption, ...b.head, ...b.rows.flat()],
        ),
        ...(guide.faqs ?? []).flatMap((f) => [f.q, f.a]),
      ].join(' ');
      expect(text.split(/\s+/).filter(Boolean).length, guide.slug).toBeGreaterThanOrEqual(800);
      expect(text, guide.slug).not.toMatch(/\b(AED|dirhams?)\s*\d/i);
      expect(guide.faqs?.length, guide.slug).toBeGreaterThanOrEqual(4);
      expect(guide.blocks.filter((b) => b.type === 'h2').length, guide.slug).toBeGreaterThanOrEqual(5);
      const h2ids = guide.blocks.flatMap((b) => (b.type === 'h2' ? [b.id] : []));
      expect(new Set(h2ids).size, guide.slug).toBe(h2ids.length);
      expect(guide.relatedServices.length, guide.slug).toBeGreaterThanOrEqual(2);
      expect(guide.relatedAreas.length, guide.slug).toBeGreaterThanOrEqual(3);
      expect(['2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2027-01-02'], guide.slug).toContain(guide.updatedAt);
    }
  });

  test('guide references point to active services', () => {
    const activeSlugs = new Set<string>(SERVICE_SLUGS);
    for (const guide of GUIDES) {
      for (const relatedSlug of guide.relatedServices) expect(activeSlugs.has(relatedSlug), guide.slug).toBe(true);
    }
  });

  test('guide related-guide links are valid, varied and never self-links', () => {
    const slugs = new Set(GUIDES.map((g) => g.slug));
    for (const guide of GUIDES) {
      expect(guide.relatedGuides?.length ?? 0, guide.slug).toBeGreaterThanOrEqual(2);
      for (const slug of guide.relatedGuides ?? []) {
        expect(slugs.has(slug), guide.slug).toBe(true);
        expect(slug, guide.slug).not.toBe(guide.slug);
      }
    }
  });

  test('the lockout page puts child and pet safety first', () => {
    const lockout = SERVICE_ITEMS.find((s) => s.slug === 'car-lockout');
    expect(lockout?.intro).toMatch(/If a child or a pet is inside, call 999 first\./);
    expect(lockout?.faqs[0].a).toMatch(/999/);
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
    // One dedicated guide answers the "near me" search intent (GSC: large
    // near-me impression cluster, no clicks); the phrase stays out of every
    // other page and is capped inside that guide so it cannot become stuffing.
    const rest = JSON.stringify({
      SERVICE_ITEMS: SERVICE_ITEMS.map((x) => ({ ...x, relatedLinks: (x.relatedLinks ?? []).filter((l) => !l.href.includes('near-me')) })),
      AREA_ITEMS,
      GUIDES: GUIDES.filter((g) => g.slug !== 'car-recovery-near-me-dubai'),
      PAGE_META,
      faqs: homeFaqs(),
    });
    expect(rest).not.toMatch(/near me/i);
    const nearMeGuide = GUIDES.find((g) => g.slug === 'car-recovery-near-me-dubai');
    const occurrences = JSON.stringify(nearMeGuide).match(/near me/gi)?.length ?? 0;
    expect(occurrences).toBeGreaterThan(0);
    expect(occurrences).toBeLessThanOrEqual(10);
  });

  test('no ETA promises', () => {
    expect(allCopy).not.toMatch(/\b\d+\s*(min|minute|minutes)\b(?! read)/i);
  });
});

describe('titles fit in search results', () => {
  const titles = [
    ...SERVICE_ITEMS.map((s) => s.metaTitle),
    ...GUIDES.map((g) => g.title),
    ...AREA_ITEMS.map((a) => areaTitle(a.name)),
    ...Object.values(PAGE_META).map((p) => p.title),
  ].map(fullTitle);

  test.each(titles.map((t) => [t]))('%s', (title) => {
    expect(title.length).toBeLessThanOrEqual(65);
  });

  test('every title is unique', () => {
    expect(new Set(titles).size).toBe(titles.length);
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

  test('money-page descriptions carry the call number for CTR', () => {
    for (const s of SERVICE_ITEMS) expect(s.metaDescription).toContain('050 164 5421');
    expect(PAGE_META.home.description).toContain('050 164 5421');
    expect(PAGE_META.home.description.toLowerCase()).toContain('near you');
    expect(PAGE_META.dubai.description).toContain('050 164 5421');
    expect(PAGE_META.locations.description).toContain('050 164 5421');
    expect(PAGE_META.locations.title.toLowerCase()).toContain('near you');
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
