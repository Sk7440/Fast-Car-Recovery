# MASTER PROMPT — Fast Car Recovery (Dubai) · Production website build

> Paste everything below this line into Claude Code, run from the repository root.
> The `design-reference/` folder from this kit must sit in the repository root.

---

## 0. Role, outcome, and how you work

You are a senior Next.js engineer, technical SEO specialist and motion designer. You are building a **production website** for **Fast Car Recovery**, a 24/7 car recovery, flatbed towing and roadside assistance business that serves **all of Dubai**.

The visual design is already approved. Your job is to turn it into a fast, accessible, search-ready Next.js site that matches the design, adds tasteful motion, and fixes the issues listed in this prompt. **Do not redesign.** Wherever the reference and this prompt disagree, this prompt wins.

Work in this order and do not skip ahead:

1. **Plan mode first.** Read this whole prompt and everything in `design-reference/`. Then present a plan with the file tree, the data model, the route list, the animation inventory and the open questions (§3). Wait for approval.
2. **Build in phases (§16).** At the end of each phase, run the checks for that phase, fix what fails, and give a short summary before you move on.
3. **Never invent business facts.** Phone, WhatsApp, address, hours, prices, response times, fleet size, reviews, licences and service limits come only from `lib/site.ts`, and the client fills that file in. Where a fact is missing, use a typed placeholder and list it in the final report.
4. **Read the version-matched docs before writing framework code.** After `create-next-app`, run `next dev` once. Recent Next.js versions write an `AGENTS.md` block that points to the docs bundled in `node_modules`. Read the relevant pages (Metadata, Image, Fonts, Route Handlers, `generateStaticParams`, async `params`, `sitemap`/`robots`, `opengraph-image`) before using those APIs. Do not rely on memory for Next.js APIs.
5. **Optional:** if the environment allows it, install the official GSAP agent skills (`npx skills add https://github.com/greensock/gsap-skills`) and follow them for GSAP code.

---

## 1. What is in `design-reference/`

| Path | What it is | How to use it |
|---|---|---|
| `pages/*.dc.html` | The approved design, one file per page or component. These are HTML with inline styles, exported from a design canvas. | Treat them as the visual source of truth: spacing, type, colour, copy tone, section order. |
| `pages/Styleguide.dc.html` | The design system, "Deck & Chevron". | Copy its tokens into the Tailwind theme (§7). |
| `pages/Header.dc.html`, `Footer.dc.html` | Shared header (with mobile drawer) and footer, including the fixed mobile call bar. | Build these as layout components. |
| `pages/*Mobile.dc.html` | Mobile layouts for Home, Service, Area and Contact. | Match them at 390 px. |
| `images/` | 14 photos. Nine are real jobs from the client's truck, with customer number plates already blurred. Five are stock and start with `stock-`. | Import them through `next/image`. Keep the SEO filenames. Mark stock photos in data so they can be replaced later. |
| `brand/` | Logo set: SVG and PNG, primary, on-dark, one-colour, stacked, symbol, app icons, favicons and the WhatsApp profile image. | Use the SVGs in the header and footer. Use the PNGs for icons and the manifest. The logo is pending client sign-off, so load every logo path from `lib/site.ts`. |
| `screenshots/` | The home page rendered at 1440 px and 390 px. | Visual comparison target. |

**How to read the `.dc.html` syntax.** It is template markup, not runnable HTML:

- `{{ value }}` is a data hole. `<sc-for list="{{ items }}" as="x">` is a loop and `<sc-if>` is a condition.
- `<dc-import name="Header">` includes another component file.
- `class Component extends DCLogic { renderVals() {...} }` at the bottom of a file holds that page's data arrays (services, areas, guides, gallery jobs) and the UI state.
- `hint-*` attributes are canvas-only and can be ignored.

Port the structure and data into React Server Components and typed data files. Do not ship any of the template syntax.

**Known defect in the reference.** `Main.dc.html` builds the "Our truck. Our jobs." photo strip as a native overflow row with `scroll-snap-type: x mandatory` and a visible OS scrollbar. A screen recording from the client shows it jerking, snapping back and trapping wheel and trackpad input. Rebuild it to the spec in §10.1. Do not copy it.

---

## 2. Positioning change: the service covers ALL of Dubai

The reference copy says "21 Dubai areas" in several places. That is wrong. The business covers the **whole of Dubai**. The 21 areas are **priority SEO targets**, the places the client most wants calls from. They are not the limits of the service.

Apply this everywhere:

1. **No copy may suggest that the service is limited to listed areas.** Replace each "21 Dubai areas" with Dubai-wide wording:
   - Hero: "Flatbed towing and roadside help anywhere in Dubai."
   - Areas section on Home: H2 "All of Dubai. One dispatch line." Then a lead-in to the priority areas such as "Areas we're called to most".
   - Top bar: "Dispatch open 24/7 · All of Dubai", only if 24/7 is verified (§3).
2. **Areas hub (`/areas`).**
   - H1: "Car recovery across Dubai".
   - Then a statement of Dubai-wide coverage.
   - Then the 21 priority areas, grouped by zone, each linking to its page.
   - Then a plain-text list "We also cover" with other Dubai communities, roads and districts. These are not links and do not get pages. Build the list from `lib/areas.ts → alsoCovered[]`.
   - The area search must **never dead-end**. If a search matches no priority area, show: "We cover all of Dubai — send us your location on WhatsApp", with the search text inserted into the WhatsApp message.
3. **Service pages say "available across Dubai".** Each one links to the priority areas as chips: "Flatbed towing in Business Bay", and so on. Each chip links to the area page, and the WhatsApp context includes both the service and the area.
4. **Structured data.** The business `areaServed` is Dubai as a whole (§11.4). Area pages add `Service` entries whose `areaServed` is that place.
5. **Edge of coverage.** Show whatever `site.coverage.notes` holds, for example "Hatta: call first" or "Trips to other emirates: ask dispatch". Never claim coverage outside what the client confirms.

**Priority areas.** Slugs are final. The anchors are public geography for drafting copy: check each one on a map, and never present it as an operational claim.

| # | Area | Slug | Zone | Public anchors to verify |
|---|---|---|---|---|
| 1 | Bur Dubai | `bur-dubai` | Old Dubai | Khalid Bin Al Waleed Rd, Al Fahidi, Creek side |
| 2 | Al Mankhool | `al-mankhool` | Old Dubai | Al Mankhool Rd, near BurJuman |
| 3 | Deira | `deira` | Old Dubai | Al Rigga, Baniyas Rd, Al Maktoum and Garhoud bridges |
| 4 | Downtown Dubai | `downtown-dubai` | Centre | Sheikh Mohammed bin Rashid Blvd, Financial Centre Rd, tower basements |
| 5 | Business Bay | `business-bay` | Centre | Al Khail Rd (E44), Marasi Dr, tower basements |
| 6 | Trade Centre | `trade-centre` | Centre | Dubai World Trade Centre, Sheikh Zayed Rd |
| 7 | Sheikh Zayed Road | `sheikh-zayed-road` | Centre | E11 corridor, numbered interchanges |
| 8 | Dubai Marina & JBR | `dubai-marina-jbr` | New Dubai | Al Sufouh Rd, The Walk, Marina basements |
| 9 | JLT | `jlt` | New Dubai | Clusters A–Z, E11 access |
| 10 | Jumeirah | `jumeirah` | New Dubai | Jumeirah Beach Rd, Al Wasl Rd |
| 11 | Al Barsha | `al-barsha` | New Dubai | Al Barsha 1–3, Mall of the Emirates |
| 12 | JVC | `jvc` | New Dubai | Hessa St, Al Khail Rd |
| 13 | Emirates Hills | `emirates-hills` | New Dubai | Gated villa community: gate pass and security |
| 14 | Dubai Hills | `dubai-hills` | New Dubai | Al Khail Rd, Umm Suqeim St, Dubai Hills Mall |
| 15 | Mirdif | `mirdif` | East & Creek | Algeria Rd, Tripoli St, City Centre Mirdif |
| 16 | Al Mizhar | `al-mizhar` | East & Creek | Al Mizhar 1–4, Al Khawaneej Rd |
| 17 | Dubai Festival City | `dubai-festival-city` | East & Creek | Festival City Mall, Garhoud Bridge side |
| 18 | Al Jaddaf | `al-jaddaf` | East & Creek | Culture Village, Al Jaddaf waterfront |
| 19 | Dubai Creek Harbour | `dubai-creek-harbour` | East & Creek | Ras Al Khor Rd |
| 20 | Nad Al Sheba | `nad-al-sheba` | East & Creek | Meydan, Nad Al Sheba 1–4 |
| 21 | Dubai Silicon Oasis | `dubai-silicon-oasis` | East & Creek | Sheikh Mohammed bin Zayed Rd (E311) |

Zones on the Areas hub: **Old Dubai & Deira · Downtown & SZR · New Dubai · East & Creek**. Keep the design's zone filter. Animate re-ordering with GSAP Flip (§10.2).

---

## 3. Blockers: the client must confirm these, and you must not guess

Create `lib/site.ts` with these fields typed and filled with **obvious placeholders**. Add a build guard (§13): `SITE_ENV=production next build` must **fail** while any placeholder remains.

- Business name (confirmed: "Fast Car Recovery"), legal name if different, canonical domain, email.
- Phone in display form and E.164, and the WhatsApp number as digits only.
- Public street address, **or** `serviceAreaBusiness: true` with no public address. This decides the Map facade, the Contact page and the schema.
- Hours. Is 24/7 operationally true? If not, every "24/7" and "any hour" string must come from config and change with it.
- Pricing policy: is "the total price is agreed before loading" the real policy? Are "photos before loading", "we'll say if we can't" and "your choice of garage" real policies? (About page, "Four rules".)
- Coverage notes: Hatta, Jebel Ali, Dubai South, Al Qudra desert roads, trips to other emirates.
- Vehicle limits: maximum weight, motorbikes, vans, and the lowest ground clearance they can load.
- Google Business Profile URL and real social profiles (for `sameAs`).
- GA4 measurement ID, if any.
- Logo sign-off. Paths go in `site.brand.*`, so a different logo means editing one file.
- Testimonials: none until the client supplies real, consented ones with a source URL.

---

## 4. Tech stack (check the latest stable versions at install time)

- **Next.js 16.x** (App Router) with **React 19.x**, TypeScript `strict`, and the ESLint config generated by `create-next-app`. In current Next.js, `params` is async; follow the installed docs.
- **Tailwind CSS v4.** CSS-first config with `@theme` tokens in `app/globals.css`.
- **GSAP 3.13+ with `@gsap/react` (`useGSAP`).** All plugins are free, including SplitText, Flip and ScrollTrigger. GSAP is the **only scroll and timeline animation engine**.
- **Motion (`motion` package, `motion/react`).** Allowed **only** for presence and exit animations in three client components: the mobile drawer, the Dispatch Helper steps and the FAQ disclosure. Use `LazyMotion` with features **loaded asynchronously**, the `m` component and `strict`. Do not use `<motion.*>` anywhere. If a CSS or GSAP version is simpler, use that instead.
- **No smooth-scroll hijacking.** No Lenis, no ScrollSmoother, no wheel interception. Scroll stays native.
- **Fonts via `next/font/google`, self-hosted, `display: swap`:**
  - **Archivo**: variable, with the `wdth` axis, for display text.
  - **Public Sans**: 400, 600, 700, for body text.
  - **JetBrains Mono**: 500 and 600, for labels.
- **Icons.** A small local SVG icon component matching the design's 2–2.4 stroke icons. No icon-font or kitchen-sink icon library in the client bundle.
- **Testing.**
  - Vitest for `lib/`.
  - Playwright for end-to-end tests, with `@axe-core/playwright`.
  - `@lhci/cli` for Lighthouse CI.
  - `schema-dts` for typed JSON-LD.
- **Package manager:** pnpm. **Hosting target:** Vercel. Do not depend on Vercel-only APIs.

---

## 5. Architecture

```
app/
  layout.tsx                 # fonts, <html lang="en-AE">, Header, Footer, MobileCallBar, base JSON-LD graph
  page.tsx                   # Home
  services/page.tsx          # hub
  services/[slug]/page.tsx   # 7 services; dynamicParams = false
  areas/page.tsx             # hub (Dubai-wide + 21 priority areas + alsoCovered)
  areas/[slug]/page.tsx      # 21 areas; dynamicParams = false
  guides/page.tsx
  guides/[slug]/page.tsx     # 6 guides; dynamicParams = false
  about/page.tsx  contact/page.tsx  privacy/page.tsx  terms/page.tsx
  not-found.tsx              # real 404 with Call/WhatsApp
  sitemap.ts  robots.ts  manifest.ts
  llms.txt/route.ts          # generated from config + data (static)
  opengraph-image.tsx        # + per-segment OG images via next/og
  icon.png  apple-icon.png   # from design-reference/brand
components/
  layout/ Header.tsx  MobileDrawer.tsx(client)  Footer.tsx  MobileCallBar.tsx(client)  TopBar.tsx
  cta/ CallButton.tsx  WhatsAppButton.tsx      # server components; hrefs from lib/contact.ts
  home/ Hero.tsx  DispatchHelper.tsx(client)  TrustStrip.tsx  ServiceTriage.tsx(client)  JobsCarousel.tsx(client)
        HowItWorks.tsx  AreasSection.tsx  FaqSection.tsx  GuidesPreview.tsx  FinalCta.tsx
  area/ … service/ … guide/ …                 # page-specific sections
  motion/ Reveal.tsx(client)  useScrollAnimations.ts  gsap.ts (register plugins once)
  seo/ JsonLd.tsx  Breadcrumbs.tsx
  ui/ Icon.tsx  Chevron.tsx  MapFacade.tsx(client)  Section.tsx  Container.tsx
lib/
  site.ts        # SiteConfig: brand, contact, hours, coverage, social, analytics, brand asset paths
  contact.ts     # telHref(), whatsappHref(ctx) — URLSearchParams only
  services.ts    # ServiceItem[] (7)
  areas.ts       # AreaItem[] (21) + zones + alsoCovered[]
  guides.ts      # GuideItem[] (6), typed blocks (or MDX if you justify it)
  jobs.ts        # gallery jobs (real photos only)
  seo.ts         # buildMetadata(), title templates, canonical helper
  schema.ts      # JSON-LD builders (graph with @id references)
  guard.ts       # placeholder detector used by the build guard
tests/ e2e/*.spec.ts  unit/*.test.ts
```

Rules:

- **Server Components are the default.** A component is a client component only if it needs state, effects or browser APIs. Animation code lives in small client leaf components that wrap server-rendered markup, so the content is in the HTML.
- **One source of truth.** Metadata, schema, sitemap, `llms.txt`, footer, CTAs and copy all read from `lib/*`. No hard-coded phone numbers, areas or service names in components.
- **Contextual WhatsApp everywhere.** Every CTA accepts `{ service?, area?, vehicle?, issue?, location? }`. `MobileCallBar` derives the context from the route with `usePathname()` and the lookup tables in `lib/`. Example message: `Hi Fast Car Recovery, I need flatbed towing in Business Bay.` Encode with `URLSearchParams` and open in a new tab with `rel="noopener noreferrer"`.

---

## 6. Data model (extend as needed and keep it strict)

```ts
export interface SiteConfig {
  name: string; legalName?: string; url: string; locale: 'en-AE';
  phone: { display: string; e164: string; whatsappDigits: string };
  email: string;
  serviceAreaBusiness: boolean;
  address?: { streetAddress: string; locality: 'Dubai'; region: 'Dubai'; countryCode: 'AE'; lat?: number; lng?: number };
  hours: { twentyFourSeven: boolean; spec?: Array<{ days: string[]; opens: string; closes: string }> };
  coverage: { summary: string; notes: string[] };      // e.g. "All of Dubai", "Hatta: call first"
  policies: { priceAgreedBeforeLoading: boolean; photosBeforeLoading: boolean; /* … */ };
  brand: { logo: string; logoOnDark: string; logoMono: string; symbol: string; ogTemplateBg: string };
  social: { googleBusinessProfile?: string; instagram?: string; facebook?: string; tiktok?: string };
  analytics: { ga4Id?: string };
}

export interface AreaItem {
  slug: string; name: string; zone: 'old-dubai' | 'centre' | 'new-dubai' | 'east-creek';
  intro: string;                         // 2–3 sentences unique to this area
  anchors: string[];                     // roads/landmarks (public geography, map-checked)
  accessNotes: { title: string; body: string }[];   // e.g. basement height, gate pass, highway barrier
  nearby: string[];                      // slugs of neighbouring priority areas
  faqs: { q: string; a: string }[];      // 3–4, specific to the area
  heroImage?: { src: string; alt: string; stock: boolean };
  verification: { geography: boolean; operational: boolean; reviewedAt?: string };
  updatedAt: string;                     // ISO; feeds sitemap lastModified
}
```

Seven `ServiceItem`s, taken from `Services.dc.html` logic:

| Slug | Service |
|---|---|
| `flatbed-towing` | Flatbed towing |
| `accident-recovery` | Accident recovery |
| `sports-low-car-recovery` | Sports & low cars |
| `battery-jump-start` | Battery jump start |
| `flat-tyre-help` | Flat tyre help |
| `fuel-delivery` | Fuel delivery |
| `car-lockout` | Car lockout |

Each service has these fields:

- `when` (symptoms), `whatToTellUs`, `steps[]`, `limits[]`, `faqs[]`, `image`, `metaTitle`, `metaDescription`, `keywords` (internal mapping only; never emitted as a meta keywords tag) and `updatedAt`.
- Keep the triage symptom map from the design.
- The car-lockout safety line stays word for word: "If a child or pet is inside, call 999 first."

Six guides, taken from `Guides.dc.html`. Write each as real, conservative safety content with an accountable author: `site.name` "Dispatch team" until the client names a person.

---

## 7. Design system: copy these tokens exactly ("Deck & Chevron")

| Token | Value | Use |
|---|---|---|
| `--signal` | `#FFC400` | Call buttons and highlights. **Ink text only** on it (11.6:1). |
| `--ink` | `#121417` | Text and dark sections |
| `--concrete` | `#F2F0EA` | Page background |
| `--white` | `#FFFFFF` | Panels and cards |
| `--wa` | `#11733A` | WhatsApp only. White text 5.9:1. Never use brand `#25D366` with white text. |
| `--muted` | `#555B63` | Secondary text |
| `--body` | `#3D424A` | Long-form body text on light backgrounds |
| `--asphalt` | `#1C2026` | Dark controls |
| `--fog` | `#A7AEB7` | Muted text on dark backgrounds |
| `--line` | `#D9D5CC` | Dividers |
| `--line-dark` | `#3A4049` | Dividers on dark backgrounds |
| `--error` | `#8A1C1C` | Form errors |

- **Display type.** Archivo 850, `font-stretch: 72%`, uppercase, line-height 0.9. H1 `clamp(48px,7vw,104px)`; H2 `clamp(34px,4.2vw,58px)` at 75–78% width, weight 800.
- **Body type.** Public Sans 16–20 px, line-height 1.55.
- **Labels.** JetBrains Mono 600, 11–13 px, uppercase, letter-spacing 0.05–0.08em. Captions read like a job sheet: `REAL JOB · RANGE ROVER · 02:40`.
- **Hazard chevron band.** `repeating-linear-gradient(-45deg, var(--signal) 0 14px, var(--ink) 14px 28px)`. Use it on edges and dividers only, **never behind text**.
- **Radii.** 6 px on controls and photos, 8 px on panels, pills only for filter chips.
- **Layout.** 1280 px max container with fluid 20–48 px gutters. Use flex-wrap and auto-fit grids.
- **Targets.** Minimum touch target 48 px; hero CTAs 60 px tall. **Call is always yellow and WhatsApp always green**, in that order on every page.
- **Focus.** 3 px `--signal` outline with a 3 px offset on every interactive element, and an ink halo where the background is yellow.
- **z-index order.** content < sticky header (40) < mobile call bar (50) < drawer and overlay (60) < skip link (70).

---

## 8. Pages (structure from the reference, with the changes in §2)

**Every page:**

- Top bar (desktop): dispatch status and Call and WhatsApp links.
- Sticky header: logo, nav (Services, Areas, Driver guides, About, Contact), WhatsApp and Call buttons.
- Mobile: logo, Call button, and a menu button that opens a focus-trapped drawer.
- Footer: services, all 21 priority areas, guides, contact details, legal links.
- Fixed mobile call bar: Call takes 1.25 fraction of the width and WhatsApp 1 fraction, with a 3 px signal top border and `env(safe-area-inset-bottom)` padding. The page gets matching bottom padding so the bar never covers content.

1. **Home** (`Main.dc.html` order), with these changes:
   - **Hero.** Dispatch status label; H1 "Car recovery in Dubai. **Any hour.**" (the highlight span); lead copy; Call and WhatsApp buttons; real photo stack.
   - **Dispatch Helper** (dark): "Tell us what happened. We'll handle the rest."
   - **Trust strip:** Flatbed / All of Dubai / Any hour / Price agreed first. Each item comes from config and only shows if its fact is verified.
   - **"Seven jobs. One number."** Symptom triage and the 7 service cards.
   - **"Our truck. Our jobs. No stock photos."** The jobs carousel (§10.1). Real photos only.
   - **"Three steps. No surprises."**
   - **Areas section:** "All of Dubai. One dispatch line." with the priority-area grid and a link to the hub.
   - **FAQ** ("Straight answers"), the **Driver guides** preview, then the **final yellow CTA** ("Stuck right now?").
2. **Services hub:**
   - H1 "Roadside assistance & recovery services in Dubai".
   - "Not sure what you need?" triage.
   - All services.
   - "What sets the price": distance, vehicle, access, job. No prices unless the client supplies them.
3. **Service detail** (`Service.dc.html`), in this order:
   - Hero with H1 "{Service} in Dubai".
   - "When you need…"
   - "Is it safe to drive?" check (the 3-question interactive card)
   - "What happens on the job"
   - Area chips (Dubai-wide statement + 21 links)
   - "Recently on our deck" (real jobs)
   - FAQs, related services, final CTA.
4. **Areas hub:** see §2.
5. **Area detail** (`Area.dc.html`), in this order:
   - H1 "Car recovery in {Area}"
   - "Where in {Area}?" (pin, text location or landmarks)
   - "Breaking down in {Area}" (3 access notes)
   - The service list with area-aware WhatsApp links
   - Nearby areas, FAQs, final CTA.
6. **Guides hub and article:**
   - The hub has a category filter (client-side filter over server-rendered cards).
   - Articles have a breadcrumb, H1, dates, author, readable body, related services and areas, and an unobtrusive CTA.
7. **About** ("A recovery crew you can actually see", "White Isuzu, yellow deck", "Four rules"). Each rule renders only if its `policies.*` flag is true.
8. **Contact:**
   - "Reach dispatch any time", with direct Call and WhatsApp first.
   - "Send the details" form, which opens WhatsApp with the form fields, URL-encoded. No server storage unless the client asks for it.
   - Email and hours.
   - Map facade (§12.4).
9. **404:** helpful copy, Call and WhatsApp, and links to services and areas.
10. **Privacy and Terms:** plain-language templates marked `[CLIENT LEGAL REVIEW]`.

### Area pages must not be doorway pages

These are the pages that win local searches. Thin, swapped-name pages put the whole site at risk under Google's doorway-abuse policy. For each of the 21 areas:

- **Original copy.** Write a unique `intro`, 3 `accessNotes` and 3–4 `faqs` from that area's real situation. Examples: basement height limits and building security in tower districts, gate passes in villa communities, highway shoulders and barriers on the E11, E44 and E311, narrow streets and paid parking in old Dubai.
- **No templated sentences** reused across areas apart from the CTA and the short Dubai-wide coverage line. Add a unit test that fails if any two areas share a sentence of 12 words or more.
- **No made-up specifics.** No invented response times, "nearby depots", customer stories or landmarks you have not checked. Set `verification.operational: false` until the client confirms.
- **Interlinking:**
  - Each area page links to its `nearby` areas and to all 7 services.
  - Every service page links to all 21 areas.
  - The footer lists all 21 areas.
- **Reuse real job photos only where they truly fit**, otherwise use none. Never caption a photo with a place it was not taken.

### Copy rules (every page)

- Write in UAE/UK English ("tyre", "car park"). Use short sentences that can be read under stress. Lead with the next action.
- Make no unverifiable superlatives ("best", "cheapest", "#1", "fastest in Dubai"). Give no ETA promises; use "We send the nearest available truck."
- Write all copy fresh, keeping only the reference copy's voice. Do not reuse text from any other recovery website, including the client's other domains, so there is no duplicate-content problem.
- Plates: customer plates stay blurred, and the client's own truck plate may stay.

---

## 9. Dispatch Helper (client component, optional for the user, 10 seconds)

- **Steps:**
  1. **Problem.** The 7 symptoms from the design.
  2. **Vehicle:** sedan, SUV/4x4, sports/low, pickup/van, motorbike. Hide motorbike if it is not supported (§3).
  3. **Where:** free text, plus an optional "Share my location" button. Geolocation is requested **only on click**, with the purpose explained and timeout, denial and error states handled. The result is a Google Maps link.
  4. **Access:** a basement or low-clearance toggle that reveals level and height-limit fields.
  5. **Destination** (optional).
- **Summary.** A live mono **dispatch ticket** (`PROBLEM … VEHICLE … AREA … PARKING …`) that updates as fields change, then **Send on WhatsApp**. Call stays visible at every step.
- **Behaviour:**
  - The user can skip any step.
  - Back and forward keep their values.
  - Messages are built with `URLSearchParams`.
  - Nothing is sent automatically, and nothing (location included) is stored or sent to analytics.
- **Accessibility:** use a `fieldset` and `legend` per step and move focus to the step heading on change. An `aria-live="polite"` region holds the ticket. The flow works with the keyboard alone.
- **Motion:** step transitions use Motion `AnimatePresence`: x 16 px plus opacity, 180 ms. Ticket lines "print" in with a 40 ms stagger (GSAP). All of it is off under reduced motion.

---

## 10. Scroll and animation spec

### 10.1 Fix first: the "Our truck. Our jobs." carousel (the bug in the client's video)

Build `JobsCarousel` as **native horizontal scrolling with progressive enhancement**:

- **Snap and scrollbar.**
  - `scroll-snap-type: x proximity` (**never `mandatory`**) and `scroll-snap-align: start`.
  - `scroll-padding-inline` equal to the container gutter, so the first card lines up with the page grid.
  - Hide the native scrollbar (`scrollbar-width: none`; `::-webkit-scrollbar { display: none }`).
  - `overscroll-behavior-x: contain` to stop browser back-swipe and scroll chaining.
- **Wheel and trackpad.**
  - **Never convert vertical wheel movement into horizontal scrolling.** A vertical wheel or trackpad gesture over the strip must scroll the page.
  - Only native horizontal input moves the strip: trackpad swipe, Shift+wheel, touch.
- **Controls.**
  - Previous and next buttons (48 px, `aria-controls`) step by one card width.
  - Use `behavior: 'smooth'`, or `'auto'` under reduced motion.
  - Disable each button at its end, based on the scroll position.
  - A slim progress bar (signal on fog) and a mono counter `03 / 09`, both driven by the scroll position.
- **Drag to scroll** on `pointer: fine` devices only:
  - Use pointer events with pointer capture and a grab cursor.
  - Suppress clicks after a drag of more than 6 px.
  - Allow light momentum, so the strip coasts briefly after release.
- **Keyboard.** The region is focusable, with the label "Photos of recent recoveries". Left and Right step one card; Home and End jump to the ends. A visible focus ring is required.
- **Fade masks.** Edge fades with `mask-image` appear only on a side that has more content.
- **Images.**
  - `next/image` with fixed 3:4 boxes and `sizes="(min-width:1024px) 300px, 72vw"`.
  - Lazy-loaded, apart from the first two on desktop. **Zero layout shift**.
  - Captions in mono, for example `REAL JOB · BMW X5 · SUV`.
- **Motion.**
  - Cards fade and rise once when the section enters view (GSAP `ScrollTrigger.batch`, `once: true`).
  - On desktop, the image inside each card gets a subtle parallax: `yPercent` -5 → 5, scrubbed, transform only.

### 10.2 Motion principles (every animation)

- **Purpose.** Motion guides the eye to the next action. It never decorates the emergency path or slows it down.
- **Properties.** Animate only `transform`, `opacity`, `clip-path` (never on the LCP element) and `background-position` (bands). No layout properties.
- **Timing.**
  - Durations 150–600 ms.
  - Eases `power3.out` or `expo.out` for entrances and `power2.inOut` for scrubs.
  - Stagger 0.04–0.08 s.
- **Never hide content in CSS.** Content is visible in server HTML and when JavaScript is off.
  - GSAP sets "from" states **only on elements below the initial viewport**, after hydration.
  - Elements in the first viewport are never hidden or faded from zero.
- **LCP protection.**
  - The H1 text and the hero photo are never animated from `opacity: 0`, never split-text revealed, and never clip-path revealed.
  - Allowed: the "ANY HOUR." highlight bar wiping in behind visible text (`scaleX` on a pseudo-element, origin left, 500 ms, after `document.fonts.ready`), and a 1.04 → 1 scale settle on the photo.
- **Reduced motion.**
  - `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` wraps every GSAP animation.
  - Motion uses `MotionConfig reducedMotion="user"`.
  - CSS keyframes sit inside `@media (prefers-reduced-motion: no-preference)`.
  - Under reduced motion everything is static and fully visible.
- **Performance.**
  - Register plugins once in `components/motion/gsap.ts`.
  - Use `useGSAP({ scope })` for automatic cleanup.
  - Load GSAP in client leaf components only, and dynamically import the heavier scroll module after first paint (`requestIdleCallback` with a fallback).
  - Pause looping CSS animations when they are off-screen (IntersectionObserver toggles a class).
  - Call `ScrollTrigger.refresh()` after fonts load.

### 10.3 Animation inventory (build exactly these; add nothing else without listing it in the plan)

| Where | Animation | Engine |
|---|---|---|
| Header | Gains a shadow and border once you scroll past 8 px. Uses an IntersectionObserver sentinel, not a scroll listener. **The header never hides.** | CSS class |
| Hero | Highlight-bar wipe; the inset truck photo rises 24 px and fades; the status dot pulses twice; the chevron strip under the photo drifts slowly. | GSAP + CSS |
| Dispatch Helper | Step transitions; ticket print-in | Motion + GSAP |
| Trust strip | Batch fade-up. **No counting numbers** (no unverified stats). | GSAP |
| Service cards | Batch fade-up with stagger; hover lifts the card 2 px and zooms the image 1.03 inside its frame. | GSAP + CSS |
| Jobs carousel | §10.1 | GSAP + native |
| How it works | A signal line draws through steps 01 → 03 as the section scrolls (scrub, `scaleX` on mobile and `scaleY` on desktop). Each step number fills when the line reaches it. | GSAP ScrollTrigger |
| Areas (Home and hub) | Area tiles stagger in. Zone filter changes animate with **Flip** (200 ms). | GSAP Flip |
| FAQ | Native `<details>`/`<summary>` semantics, with content height animated by Motion or by a CSS grid-rows transition. | Motion or CSS |
| Final CTA | The chevron band marquee loops while visible. | CSS |
| Mobile call bar | Slides up once the hero CTAs leave the viewport (IntersectionObserver). It is visible immediately on pages without a hero, and it always stays in the DOM and the tab order. | CSS transform |
| Mobile drawer | Slides in with a dimmed overlay. Focus trapped, Escape closes it, focus returns to the menu button, background scroll locked without a jump (`scrollbar-gutter: stable`). | Motion |
| Route changes | **None.** No page-transition wrapper, because it delays navigation. | — |

### 10.4 Scroll hygiene checklist

- `position: sticky` header. Every anchor target has `scroll-margin-top` equal to the header height (for example `#dispatch`).
- Use `svh`/`dvh`, never `100vh`, for any full-height block.
- `html { scroll-behavior: smooth }` only under `prefers-reduced-motion: no-preference`.
- No horizontal page overflow at 320 px. Add an end-to-end test that asserts `scrollWidth === clientWidth` on every route.
- No pinned or scroll-jacked sections anywhere.

---

## 11. SEO spec

### 11.1 Metadata (`lib/seo.ts → buildMetadata()`)

- `metadataBase` is `site.url`. Canonicals are absolute and have no trailing slash.
- Unique title and description on every route, with descriptions of 140–160 characters. Titles:

| Page | Title |
|---|---|
| Home | `Car Recovery & Towing in Dubai, 24/7 \| Fast Car Recovery`. "24/7" only if verified. |
| Services hub | `Roadside Assistance & Recovery Services in Dubai \| Fast Car Recovery` |
| Service | `{Service} in Dubai \| Fast Car Recovery`, for example `Flatbed Towing in Dubai \| Fast Car Recovery` |
| Area | `Car Recovery in {Area}, Dubai \| Fast Car Recovery`. If that is over about 65 characters, drop ", Dubai". |
| Guide | `{Guide title} \| Fast Car Recovery` |

- Open Graph and Twitter cards come from `next/og` images: a 1200×630 brand template (concrete background, chevron edge, logo, page H1, a real photo crop).
- `<html lang="en-AE">`, `themeColor` `#121417`, a web manifest, and icons from `design-reference/brand`.
- No `meta keywords` tag, and no "near me" stuffing. Proximity queries are won by relevance, the Google Business Profile and reviews, not by repeating "near me".

### 11.2 Keyword-to-page map

Use each page's terms naturally in the H1, the first paragraph, one H2, the image alt text and the meta description.

| Page | Primary | Secondary |
|---|---|---|
| Home | car recovery Dubai | car towing Dubai, towing service Dubai, 24/7 towing Dubai, roadside assistance Dubai, breakdown recovery Dubai |
| Flatbed towing | flatbed towing Dubai | flatbed recovery Dubai, tow truck Dubai, SUV towing Dubai |
| Accident recovery | accident recovery Dubai | car accident towing Dubai, damaged car transport Dubai |
| Sports & low cars | sports car recovery Dubai | low car towing Dubai, luxury car towing Dubai, supercar flatbed Dubai |
| Battery jump start | battery jump start Dubai | car battery dead Dubai, car won't start Dubai |
| Flat tyre help | flat tyre help Dubai | puncture roadside help Dubai, spare tyre fitting Dubai |
| Fuel delivery | fuel delivery Dubai | ran out of petrol Dubai, emergency fuel Dubai |
| Car lockout | car lockout Dubai | keys locked in car Dubai |
| Area × 21 | car recovery {Area} | towing {Area}, car towing in {Area} Dubai, recovery near {anchor} |
| Guides | each guide's own informational query | e.g. "car broke down on Sheikh Zayed Road what to do", "cost of car towing in Dubai" |

### 11.3 Crawl and index

- `generateStaticParams` with `dynamicParams = false`, so unknown slugs return a real 404.
- `sitemap.ts` is generated from the data. `lastModified` is each item's `updatedAt`, **not** the build time.
- `robots.ts` allows everything and lists the sitemap.
- `/llms.txt` is generated from config and data:
  - name, URL, contact channels, hours (as configured) and the Dubai-wide coverage statement with its notes;
  - the services list with URLs, the priority areas with URLs and the guides;
  - an explicit list of what is **not** offered.
- Breadcrumbs on every page except Home, and visible on the page.
- Image SEO: keep the descriptive filenames and write specific alt text, for example "Range Rover secured on our flatbed at night in Dubai".

### 11.4 Structured data (`lib/schema.ts`, typed with `schema-dts`, one `@graph` per page)

- **Business node.** `@id: {url}/#business`, `@type: "AutomotiveBusiness"`. Towing is not repair, so do not use `AutoRepair`, and do not use `EmergencyService` as a keyword.
  - Fields: `name`, `url`, `telephone`, `email`, `image` (a real truck photo) and `logo`.
  - `areaServed: { "@type": "City", "name": "Dubai" }` plus `{ "@type": "AdministrativeArea", "name": "Emirate of Dubai" }`.
  - `openingHoursSpecification` **only if `hours` is verified**.
  - `address` **only if** `serviceAreaBusiness === false`.
  - `sameAs` holds **only** real profile URLs. Never a WhatsApp link.
  - `hasOfferCatalog` lists the 7 services by `@id`.
- **`WebSite`** with `@id {url}/#website`, `publisher` → business, and **`WebPage`** for each route.
- **`Service`** on each service page: `provider` → business `@id`, `areaServed` Dubai, `serviceType`, URL. On area pages, add one `Service` per service with `areaServed: { "@type": "Place", "name": "{Area}, Dubai", "containedInPlace": { "@type": "City", "name": "Dubai" } }`.
- **`BreadcrumbList`** matching the visible breadcrumb. **`FAQPage`** only for FAQs visible on that page. **`Article`** for guides, with a real author and dates.
- **No `Review` or `AggregateRating`** unless real, attributable reviews exist on the page.
- Serialise through a `JsonLd` component that escapes `<` as `<`. Validate one page per template with Schema.org's validator and the Rich Results Test, and record the results in the report.

### 11.5 Off-site items (list them in the final report; do not build them)

- Google Business Profile as a service-area business covering Dubai, with the right primary category.
- NAP kept identical across the site, the Google Business Profile and directories.
- Reviews requested after real jobs.
- Search Console and Bing Webmaster verification through `site.ts` tokens.
- The sitemap submitted to both.

---

## 12. Performance, accessibility, conversion and security

### 12.1 Performance budget (fail the build or CI if exceeded)

- **Lighthouse mobile** (simulated throttling) on `/`, `/services/flatbed-towing`, `/areas/business-bay` and `/guides/[first]`:
  - **Performance ≥ 90**, Accessibility = 100, Best Practices = 100, SEO = 100.
- **Lab Core Web Vitals:** LCP ≤ 2.0 s, CLS ≤ 0.05, TBT ≤ 150 ms. **Field targets:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- **First-load JavaScript ≤ 150 KB gzipped on every route.** Check it with the build output or a bundle analyser. GSAP and Motion must not be in the critical path for the hero.
- **Images.** AVIF/WebP through `next/image` with correct `sizes`. Mark the hero LCP image for preload using the prop the installed Next.js docs give (`preload` or `priority`). Everything below the fold is lazy.
- **Fonts.** Only the hero's Archivo and the Public Sans weights are preloaded, with size-adjusted fallbacks to avoid layout shift.
- **Third-party scripts.**
  - GA4, if configured, loads after the page is interactive through `@next/third-parties` or `next/script` with `afterInteractive` or `lazyOnload`.
  - No chat widgets, no heatmaps, no Google Maps until the user clicks.

### 12.2 Accessibility (WCAG 2.2 AA)

- A skip link, landmarks, exactly one H1 per page and a logical heading order.
- A visible focus ring on everything, targets of 48 px or more, and text contrast verified for every token pair, including hover, focus and disabled states.
- Header dropdowns (if any) open on keyboard focus and with Enter or Space, and close with Escape.
- The drawer is a proper modal dialog: `aria-modal`, focus trap, focus return, `aria-controls` and `aria-expanded`.
- Filter chips use `aria-pressed`. The carousel region has a label and its buttons are named.
- Form fields have labels and errors linked with `aria-describedby`, using the error colour plus an icon and text.
- Zoom to 200% with no loss of content. No content that flashes.

### 12.3 Conversion and tracking

- Primary contact paths (`tel:` and `wa.me`/`api.whatsapp.com` links) are plain anchors that **work without JavaScript**.
- Push `dataLayer` events: `call_click` and `whatsapp_click` (with `placement`, `service` and `area`), and `dispatch_step` and `dispatch_submit` (step names only).
- **Never** send message text, phone numbers or location to analytics.

### 12.4 Map facade

- A static image or styled placeholder, plus a "Load map" button, plus a text alternative.
- If `serviceAreaBusiness`, show a map of the Dubai coverage area rather than a pin.
- The iframe loads only on click, with a `title`, `loading="lazy"` and `referrerpolicy`.

### 12.5 Security headers (`next.config.ts headers()`)

- **CSP:** self, plus Google Maps frame sources on demand, plus GA4 domains if configured.
- **HSTS**, `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.
- **`Permissions-Policy`:** `geolocation=(self)`, camera and microphone denied.
- **`frame-ancestors 'none'`.**

---

## 13. Build guard

`lib/guard.ts` scans `site.ts` and the data for placeholders: `[CLIENT`, `TODO`, `+9715000000`, `example.ae`, and any `verification.operational === false` item marked for launch.

- **Development:** warn.
- **`SITE_ENV=production`:** throw at build time with a readable list of what is missing.

---

## 14. Tests (write them; they must pass)

**Unit tests (Vitest):**

- `whatsappHref` encoding with emoji and Arabic text.
- `telHref`.
- The schema builders produce valid shapes.
- The placeholder guard.
- The area copy-uniqueness check from §8.

**End-to-end tests (Playwright),** at 320, 390, 768, 1024 and 1440 px:

- Every route returns 200 and has one H1; unknown slugs return 404.
- No horizontal overflow on any route.
- **Carousel:**
  - A vertical `mouse.wheel(0, 600)` over the strip increases `window.scrollY` and leaves the strip's `scrollLeft` unchanged.
  - The Next button increases `scrollLeft` by about one card width.
  - Previous is disabled at the start.
  - The keyboard arrow keys work.
  - The section's layout-shift entries total 0.
- **CTAs:**
  - `tel:` and WhatsApp hrefs are correct on every page.
  - The WhatsApp text includes the service or area on service and area pages.
  - The mobile call bar is present and never covers the footer's last link.
- **Drawer:** focus trap, Escape and focus return.
- **Reduced motion** (`page.emulateMedia({ reducedMotion: 'reduce' })`): every section is visible immediately, with no element at `opacity < 1`.
- **JavaScript disabled:** hero, CTAs and all content visible, and links work.
- **axe-core:** zero violations on every template.

**Lighthouse CI:** `lighthouserc` with the §12.1 assertions on the four sample URLs.

---

## 15. Image handling

- Import the photos from `design-reference/images` into `public/images/jobs` (real) and `public/images/stock`.
- Generate blur placeholders.
- Never upscale, and keep the originals' aspect ratio.
- Stock photos are flagged in data (`stock: true`). They appear on the service pages for on-the-spot services only, until the client supplies real photos. They **never** appear in "Our truck. Our jobs."
- Alt text describes the scene factually, with no keyword stuffing.

---

## 16. Build phases (stop and report after each one)

1. **Phase 0 — Plan.**
   - File tree, data shapes, route list, the animation inventory with estimated JavaScript cost, and the §3 questions.
   - **Wait for approval.**
2. **Phase 1 — Foundation:**
   - Project setup, tokens, fonts, layout, header, drawer, footer, mobile call bar.
   - `lib/site.ts`, `lib/contact.ts` and the guard.
   - Check: lint, type-check and build all pass; the drawer accessibility test passes.
3. **Phase 2 — Data and pages.** All data files and every route, rendered statically with **no motion yet**. Check:
   - Route, H1, 404 and overflow tests.
   - Visual comparison against the screenshots at 390 px and 1440 px.
4. **Phase 3 — SEO:**
   - Metadata, schema graph, sitemap, robots, `llms.txt` and OG images.
   - Check: schema unit tests; validate one page per template.
5. **Phase 4 — Interaction and motion:**
   - Dispatch Helper, triage, carousel (§10.1), map facade, then the §10.3 inventory.
   - Check: carousel, reduced-motion and no-JavaScript tests; bundle sizes.
6. **Phase 5 — Hardening:**
   - Security headers, the performance budget and Lighthouse CI.
   - axe on every template and a manual keyboard pass.
7. **Phase 6 — Report:**
   - What was built.
   - Test and Lighthouse results, with the numbers.
   - The open blocker list from §3.
   - Unverified area facts for the client to check.
   - The off-site SEO checklist from §11.5.
   - Known limitations.

## 17. Definition of done

- [ ] All routes are static, correct, and match the design at 390 px and 1440 px.
- [ ] No copy anywhere suggests the service is limited to 21 areas. The Areas hub search never dead-ends.
- [ ] The jobs carousel passes every §10.1 behaviour, and the client's scroll issue cannot be reproduced.
- [ ] Every animation is in the §10.3 inventory, transform or opacity only, off under reduced motion, and none hides first-viewport or no-JavaScript content.
- [ ] Lighthouse mobile ≥ 90 / 100 / 100 / 100 on all four sample URLs, and first-load JS ≤ 150 KB gzipped.
- [ ] axe reports zero violations, and the keyboard-only pass is complete.
- [ ] Schema validates. No fabricated facts, reviews, ETAs or prices. The build guard is active.
- [ ] Final report delivered with the blocker list.
