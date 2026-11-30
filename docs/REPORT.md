# Fast Car Recovery — build report

Date: 30 November 2026 · Next.js 16.4.6 · React 19.3.1 · Tailwind 4.3.5 · GSAP 3.15.1

## 1. What was built

- **42 static pages:** Home, Services hub plus 7 services, Areas hub plus 21 priority areas, Guides hub plus 6 guides, About, Contact, Privacy and Terms.
- **A real 404.**
- **Generated files:** `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `llms.txt`, and OG images (the root, plus one per service, area and guide).
- **Static output:** every page is static, and unknown slugs return 404 (`dynamicParams = false`).
- **One source of truth.** Every fact comes from `lib/site.ts`:
  - Content lives in `lib/services.ts`, `lib/areas.ts`, `lib/guides.ts` and `lib/jobs.ts`.
  - Lookups shared with client code live in `lib/catalog.ts`.
  - Components contain no hard-coded phone numbers, areas or service names.
- **Dubai-wide positioning.** No copy limits the service to 21 areas; a unit test enforces this. The Areas hub lists "We also cover" places, and its search never dead-ends: unmatched text falls through to WhatsApp with the search text included.
- **Contextual WhatsApp everywhere.** Header, top bar, drawer and the mobile call bar read the route, so service and area pages pre-fill e.g. "I need flatbed towing in Business Bay."
- **Interactions:**
  - Dispatch Helper: 6 skippable steps, a live ticket, and geolocation on request with denial and timeout states.
  - Symptom triage and the "Is it safe to drive?" check.
  - Area spot picker and zone filters animated with GSAP Flip.
  - Guide filter, roadside checklist and truck gallery.
  - Contact form that opens WhatsApp.
  - Click-to-load map facade.
- **Jobs carousel (§10.1):**
  - Proximity snapping and a hidden scrollbar.
  - **No wheel handler**, so a vertical wheel always scrolls the page.
  - Buttons, keyboard, and fine-pointer drag with momentum and click suppression.
  - Progress bar, counter and edge fades.
  - Desktop parallax.
- **Build guard.**
  - `pnpm build:production` refuses to build while any placeholder or unconfirmed claim remains: 26 config blockers, then content.
  - `next.config.ts` checks the config; `app/sitemap.ts` checks the content during the build.

## 2. Test and audit results

| Check | Result |
|---|---|
| Lint, type-check, build | clean |
| Unit tests (Vitest) | **99 passing**: `whatsappHref` with emoji, Arabic and `+`, `telHref`, guard, schema builders, JSON-LD escaping, area copy uniqueness (no shared 12-word run), meta descriptions 140–160 characters, copy rules, dispatch ticket, security headers |
| E2E (Playwright, 320/390/768/1024/1440 px) | **221 passing**, 74 skipped by design (viewport-specific). One reduced-motion check flaked once under full parallel load and passed 3/3 on rerun |
| E2E coverage | every route returns 200 with one H1 and no horizontal overflow; 404s; carousel (wheel, buttons, keys, zero CLS); CTAs on every page; call bar never covers the footer; drawer (trap, Escape, focus return, scroll lock); reduced motion; JS disabled; axe on 12 templates at 390 and 1440 px; area-search fallback; Dispatch Helper; OG images; llms.txt |
| axe-core | **0 violations** on every template |
| First-load JS (gzip, modern browsers) | Home **149.1 KB**, other templates **142–145 KB** (budget 150). React and the Next runtime alone are about 129 KB |

### Lighthouse CI (mobile, simulated throttling, 3 runs; median shown)

| URL | Perf | A11y | BP | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 72 (78/71/72) | 100 | 100 | 100 | 3.70 s | 698 ms | 0 |
| `/services/flatbed-towing` | 89 (93/82/89) | 100 | 100 | 100 | 0.95 s | 428 ms | 0 |
| `/areas/business-bay` | 83 (83/78/90) | 100 | 100 | 100 | 0.95 s | 686 ms | 0 |
| `/guides/sheikh-zayed-road-…` | 66 (80/66/56) | 100 | 100 | 100 | 4.12 s | 888 ms | 0 |

**Not met: Performance ≥ 90, LCP ≤ 2.0 s and TBT ≤ 150 ms.**

- **What these numbers are.** They come from the local Windows machine (benchmark index about 1,100–1,200), and the same build moved by up to 30 points between runs.
- **Re-check after deploy.** Run PageSpeed Insights on the Vercel URL before deciding on further work.
- **Fixes already applied:**
  - Motion removed (–53 KB on every page).
  - `next/image` client code replaced with server `getImageProps` (–9.5 KB).
  - GSAP loads on first interaction.
  - Archivo self-hosted as two 14.5 KB static cuts instead of a 90 KB variable file.
  - Hero photo at quality 60, carousel images lazy, and a shorter image width ladder.
  - Font preloads limited to the two LCP-path fonts.
  - Chevron drift moved to the compositor.
- **What remains:**
  - **Hydration and parsing.** Hydrating the server-rendered tree and parsing the inline RSC payload (pages are 150–250 KB of HTML) dominate TBT.
  - **Image-LCP pages.** On the home and guide pages the photo is the LCP element, and under 4× CPU throttling it waits for the main thread.
- **Next options, in order:**
  1. Measure on PSI or Vercel first.
  2. Shrink client components on Home (ZoneFilter and ServiceIndex could become server markup with a tiny DOM-toggling script).
  3. Make the guide hero image smaller or below the fold.
- **One rejected option.** I tried wrapping sections in `<Suspense>` to split hydration. React then outlined large boundaries into hidden segments that need JavaScript, which broke the no-JS requirement, so I removed it. A test now guards against it.

### Structured data

- **What's built:** one `@graph` per page with `AutomotiveBusiness` (areaServed: Dubai city and emirate, offer catalogue by `@id`), `WebSite`, `WebPage`, `BreadcrumbList`, `Service` (plus per-area `Service` with a `Place` area), `FAQPage` for visible FAQs only, and `Article` for guides.
- **What's tested:** shapes and `@id` references are unit-tested.
- **What's not yet done:** I couldn't run Schema.org's validator and the Rich Results Test, because both need a public URL. Run them on one page per template after deploy.

## 3. Deviations from the brief (and why)

1. **Cache Components is off.** Next 16 removes `dynamicParams` when it's on, and the brief requires `dynamicParams = false`. Everything is still statically prerendered.
2. **Motion is not used.** It added about 53 KB gzipped to every route and broke the 150 KB budget. The drawer (280 ms slide plus overlay) and the Dispatch Helper steps (16 px plus opacity, 180 ms) use CSS keyframes with the same timings. The helper animates steps in but not out. The FAQ uses a CSS height transition.
3. **GSAP loads on first scroll, touch, click or key press** instead of `requestIdleCallback`, so it never runs during load. Hero motion (highlight wipe, photo settle, inset rise, dot pulse, chevron drift) is pure CSS, so the LCP never waits on JS.
4. **Archivo uses static cuts.** Condensed ExtraBold (75%) is used for headings and SemiCondensed ExtraBold (87.5%) for Call buttons, instead of the variable font at 72%/85%. The difference is visually very close, at about a third of the bytes.
5. **"How it works" line direction:** vertical when the steps are stacked (mobile), horizontal when they sit in a row. The brief had these reversed, which would run against the layout.
6. **The hero WhatsApp button links straight to WhatsApp.** A text link below it reads "build your message in 10 seconds ↓" and points to `#dispatch`. Primary paths must work without JS.
7. **Compact header below 1024 px.** The full desktop nav overflowed at 768 px. The top bar (with WhatsApp) still shows from 761 px.
8. **CSP has `script-src 'unsafe-inline'`.** Static pages can't carry per-request nonces, and Next inlines its bootstrap scripts. Everything else is `'self'`, with `frame-ancestors 'none'` and Google Maps frames only.
9. **The contact form needs JS** to combine its fields. Without JS, the Call, WhatsApp and email cards above it still work.
10. **Service-page area chips link to the area page.** That page has a "{Service} in {Area}" WhatsApp button carrying both values, which keeps the chips as plain internal links for SEO.

## 4. Open blockers from §3 (the client must answer; `pnpm build:production` lists them all)

| # | Item | Where |
|---|---|---|
| 1 | Canonical domain, email, legal name | `site.url`, `site.email`, `site.legalName` |
| 2 | Phone (display and E.164) and WhatsApp digits | `lib/site-public.ts` |
| 3 | Public address, or service-area business | `site.serviceAreaBusiness`, `site.address` |
| 4 | Is dispatch really 24/7? Otherwise the opening hours | `site.hours` |
| 5 | Policies: price before loading, photos before loading, "we'll say if we can't", customer's choice of garage, ride-along | `site.policies.*` |
| 6 | Coverage notes: Hatta, Jebel Ali, Dubai South, Al Qudra, other emirates | `site.coverage.notes` |
| 7 | Vehicle limits: motorbikes, vans, max weight, min clearance, deck length | `site.vehicles.*` |
| 8 | Company facts: owner, year, trucks, trade licence, base area, insurance, payment methods | `site.company.*` |
| 9 | Google Business Profile and real social URLs | `site.social` |
| 10 | GA4 ID and Search Console / Bing tokens | `site.analytics`, `site.verification` |
| 11 | Logo sign-off ("Tailgate" round 4) | `site.brand.signedOff` |
| 12 | Guide author (currently "Dispatch team") | `site.author` |
| 13 | Legal review of Privacy and Terms (`[CLIENT LEGAL REVIEW]`) | `lib/legal.ts` |
| 14 | Testimonials: none until real, consented ones with a source exist | — |
| 15 | Stock-photo licences (5 files in `public/images/stock`), or real replacements | `lib/images.ts` |

Every claim is a `Claim<T>`. Until `confirmed: true`, the dev build shows the design's assumed value and production refuses to build. A "no" answer switches the wording off everywhere: the trust strip, About's rules, FAQs, the hero line, the steps, and the schema hours.

## 5. Area facts for the client to check (`verification.operational: false` on all 21)

I wrote the anchors from public knowledge. I couldn't check them on a map here, so set `geography` as well as `operational` to `true` once checked. Items worth a look:

- **Sub-district numbering:** Al Barsha 1–3, Al Mizhar 1–4, Nad Al Sheba 1–4, JVC "numbered districts", and JLT "clusters A–Z".
- **Bur Dubai:** paid-parking "zone code" signs.
- **Access claims:**
  - Event-day closures at the Dubai World Trade Centre and Meydan.
  - Gate-pass procedures in Emirates Hills and Dubai Hills.
  - Barrier gates in Dubai Silicon Oasis.
  - Ongoing construction in Al Jaddaf and Creek Harbour.
- **Landmark descriptions:** Dubai Creek Harbour sits beside the Ras Al Khor sanctuary; Dubai Festival City near the Garhoud Bridge; Mirdif "near the airport".
- **Area photos:** only Business Bay and Marina/JBR show one, a real tower-pickup job captioned without a place name. The others show a roads-and-landmarks panel instead.
- **Guides:** the emergency numbers (999, 998, 997, 901), Dubai Police app reporting for minor accidents, and the mulkiya as proof of ownership.

## 6. Off-site SEO checklist (§11.5; not built)

1. Google Business Profile as a service-area business covering Dubai. Primary category: "Towing service" (secondary: "Roadside assistance service").
2. Keep the business name, address and phone (NAP) identical across the site, the Google Business Profile and every directory listing.
3. Ask for reviews after real jobs. Mark nothing up on-site until reviews are real and attributable.
4. Search Console and Bing Webmaster verification through the `site.verification` tokens.
5. Submit `/sitemap.xml` to both.

## 7. Known limitations

- The Lighthouse performance targets aren't met in this lab environment (see §2).
- Schema validators haven't been run (no public URL yet).
- Only 9 real photos exist. Service pages for on-the-spot jobs use flagged stock photos until real ones arrive.
- No git commit has been made yet. The repo is initialised on `main`.

## 8. Commands

```bash
pnpm dev                 # development
pnpm build && pnpm start # production build (warns about blockers)
pnpm build:production    # refuses to build while placeholders remain
pnpm test                # Vitest
pnpm test:e2e            # Playwright (after pnpm build)
CHROME_PATH=… pnpm exec lhci autorun   # Lighthouse CI (lighthouserc.json)
```
