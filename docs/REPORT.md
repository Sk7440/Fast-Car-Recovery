# Fast Car Recovery — redesign report

Date: 9 December 2026 · Next.js 16.4.6 · React 19.3.1 · Tailwind 4 · Geist

The site was rebuilt in the layout and component style of fasttrackrecovery.ae. It keeps Fast Car Recovery's own name, logo, photos, phone, WhatsApp, email and 21 priority areas, and every sentence of copy is new.

## 1. Commits

| Commit | Branch | What |
|---|---|---|
| `abfaca2` | `fix/production-domain` | Domain hotfix: real canonical host, two-level launch guard, Vercel production detection, build-output scan, domain e2e test. Deploy this first. |
| (redesign) | `feat/fasttrack-redesign` | Design system, shell, every template, the 10-service catalogue, new URLs and redirects, copy guard, tests. |

Nothing has been pushed.

## 2. What was built

- **46 pages in the sitemap:** Home, Services hub plus 10 services, Locations hub, All Dubai, 21 area pages, Blog hub plus 6 posts, About, Contact, Privacy, Terms. Plus a real 404.
- **Services (Fast Track's slugs and order):** car-towing, flatbed-recovery, accident-recovery, motorcycle-recovery, roadside-assistance, battery-jump-start, flat-tyre, fuel-delivery, car-lockout, garage-services.
- **Design system:** brand red `#e11924`, navy top bar, sky hero, zinc sections, Geist, rounded cards and pills, photo frames with the orange corner accent. The old "Deck & Chevron" system, GSAP, the jobs carousel, triage widgets and the Dispatch Helper are gone.
- **Shell:** top bar with open-now dot and phone; header with keyboard-operable Services and Areas menus (all 10 services; "All Dubai Areas" first); blue Call and outlined WhatsApp; mobile drawer with focus trap; fixed mobile call bar; dark 5-column footer with an LLMS Info link.
- **Contact:** a WhatsApp request form (name, phone, location, service, details), URL-encoded into the message; nothing is stored.
- **Generated files:** sitemap, robots, `llms.txt`, manifest and OG images, all on the new URLs.

### Deliberate differences from Fast Track

1. Solid WhatsApp buttons use `#15803d` (about 5:1 contrast) instead of `#22b85a` (2.6:1).
2. Header WhatsApp text uses `#0b6b5d` instead of `#128c7e`, which failed AA contrast on white.
3. Small red-on-pink pills use `brand-dark` text for contrast.
4. No section is rendered twice.
5. No testimonials section (no real, consented testimonials exist).
6. Fast Track's nested sub-location pages were not copied.

## 3. Redirects (308, one hop each)

| Old | New |
|---|---|
| `/areas` | `/locations` |
| `/areas/:slug` | `/locations/:slug` |
| `/guides` | `/blog` |
| `/guides/:slug` | `/blog/:slug` |
| `/services/car-towing-recovery` | `/services/car-towing` |
| `/services/flat-tyre-help` | `/services/flat-tyre` |
| `/services/garage-workshop` | `/services/garage-services` |
| `/services/flatbed-towing` | `/services/flatbed-recovery` |
| `/services/sports-low-car-recovery` | `/services/car-towing` |

`tests/e2e/redirects.spec.ts` checks each one and that the target returns 200.

## 4. Checks

| Check | Result |
|---|---|
| Lint, type-check | clean |
| `pnpm build:production` | passes; build-output scan of 545 files finds no placeholders |
| Unit tests (Vitest) | **151 passing** (10 services, area 12-word uniqueness, titles ≤ 65 chars, descriptions 140–160 chars, schema, guard, duplicate-copy guard) |
| `pnpm check:copy` | **0 shared 8-word runs** with fasttrackrecovery.ae across 46 pages (7 found on the first run and rewritten) |
| E2E (Playwright) | First full run on the new build: 91 passed. All redirect, sitemap, route, 404, CTA, OG and domain tests pass. The failures found (contrast, header label mismatch, keyboard menu focus, two stale selectors) were fixed. **A clean full re-run has not completed**: the machine ran out of memory twice (about 600 MB free of 8 GB). |
| Lighthouse | **Not run** this round for the same reason. `lighthouserc.json` now targets `/`, `/services/car-towing`, `/locations/business-bay` and a blog post. |

Before/after screenshots: `.reference/before/` (old live site), `.reference/fasttrack/shots/` (reference), `.reference/after/` (new build) at 390 and 1440 px. Home, a service page and an area page were compared; the layouts match section by section.

## 5. Open items for the client

- **Area facts:** all 21 area pages have `verification.operational: false`. Check sub-district names, access notes (gated communities, event closures, barrier gates) and landmark descriptions in `lib/areas.ts`.
- **Price policy:** the "price agreed before loading" FAQ stays hidden until `site.policies.priceAgreedBeforeLoading` is confirmed.
- **Photos:** motorcycle recovery, fuel delivery and garage services have no photo of their own yet; they reuse other real job photos.
- **Testimonials:** add only real, consented ones with a source.
- **Legal review** of Privacy and Terms is still unconfirmed (`legalReview` in `lib/legal.ts`).

## 6. Off-site steps

1. Confirm the Vercel production deployment builds with `SITE_ENV=production` (it is also detected from `VERCEL_ENV`).
2. After deploy, resubmit `/sitemap.xml` in Search Console and request indexing of `/`.
3. Run PageSpeed Insights and the Rich Results Test on one page per template.
4. Keep the Google Business Profile name, phone and service area identical to the site. Another business uses the same name.

## 7. Commands

```bash
pnpm dev
pnpm build:production      # fails on placeholders
pnpm test                  # Vitest
pnpm check:copy            # duplicate-copy guard (after a build)
pnpm test:e2e              # Playwright (after a build); use --workers=1 on low memory
CHROME_PATH=… pnpm exec lhci autorun
```
