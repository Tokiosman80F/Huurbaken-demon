[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |[x] |# Huurbaken build plan

Three phases, each split into small tickets. One ticket = one focused change and, where it touches code, one commit (`feat:`, `fix:`, `style:`, `chore:`, `docs:`).
Status: `[x]` done · `[ ]` to do. The lead form (P2-14 to P2-17) is the site's only job: if time runs short, everything else gets trimmed first.

Rules for every ticket: copy from `messages/*.json` only, semantic tokens only (no raw hex), check 360 px and dark mode before closing.

---

## Phase 1: Setup and foundation

Everything installed, configured and live on HTTPS before any section is built.

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P1-01 | Brief, docs and copy | `docs/`, CLAUDE.md and `messages/en.json` + `nl.json` agree; same keys in both | [x] |
| P1-02 | Install the stack | motion, next-intl, react-hook-form, zod, Supabase, Resend, Lineicons, CVA, clsx, tailwind-merge, radix-ui installed; build passes | [x] |
| P1-03 | Theme tokens and fonts | Semantic colour tokens (light + dark, WCAG AA), radius tokens, Schibsted + Hanken, `cn()` | [x] |
| P1-04 | Remove boilerplate | Starter page and SVGs deleted (default README replaced in P3-13) | [x] |
| P1-05 | i18n routing | `i18n/routing.ts` with `nl` default + `en` and translated pathnames, `request.ts`, `navigation.ts`, `proxy.ts`; `app/[locale]/layout.tsx` sets `<html lang>`; `/nl` and `/en` render | [x] |
| P1-06 | Layout primitives | `Container` (1200 px, 24 px gutter) and `Section` (120/72 px spacing, white/fog/mint variants) | [x] |
| P1-07 | Button | CVA variants (primary, secondary, ghost, link) and sizes (default 44 px, lg 56 px), `asChild` via Radix Slot, focus ring | [x] |
| P1-08 | Form primitives | `Input`, `Label`, `FieldError`, `Select` (native) styled on tokens; error state uses brick + `aria-invalid` | [x] |
| P1-09 | Radix primitives | `Accordion`, `Dialog`/`Sheet`, `Checkbox`, `RadioGroup` (selectable cards) wrapped in shadcn-style sub-parts | [x] |
| P1-10 | Icon and motion helpers | `Icon` wrapper for outlined Lineicons (20/24 px); `FadeUp` / stagger wrapper with `MotionConfig reducedMotion="user"` | [x] |
| P1-11 | Supabase | Project created, `leads` table with the enums from CLAUDE.md, RLS on with no public policies, server-only client in `lib/supabase.ts` | [ ] |
| P1-12 | Resend | Account + API key, `lib/resend.ts`, test email arrives at `LEAD_NOTIFY_EMAIL` | [ ] |
| P1-13 | Environment | `.env.example` with every key, empty values; same keys set in Vercel | [ ] |
| P1-14 | Repo and first deploy | GitHub repo pushed, Vercel project linked, `/nl` and `/en` live on HTTPS | [ ] |
| P1-15 | Brand files | `/brand`: logo.svg, logo-mark.svg, logo-light.svg, favicon.svg, favicon.ico, apple-icon.png, colors.md, fonts.md, README.md; mark readable at 16 px | [x] |
| P1-16 | Photos | Hero building + 6 situation photos from Unsplash/Pexels, optimised WebP in `public/images/`, credits listed for the README (`docs/photo-credits.md`) | [x] |

---

## Phase 2: Build the UI

Mobile first. Shared parts, then the homepage top to bottom, then the form, then the inner pages.

### Shell

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P2-01 | Header | Sticky, logo, 4 links, phone, language switch, green CTA; shadow after 8 px scroll; burger opens a Sheet on mobile with focus trap | [x] |
| P2-02 | Language switch | Switches NL/EN and keeps the current page (translated slug) | [ ] |
| P2-03 | Footer | Tagline, 3 link columns, contact block, Impressum, Privacy, language switch, © year, fictional-company line | [x] |

### Homepage sections

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P2-04 | Hero + offer start | Two-sentence headline, one input row (postcode + type + "Get my offer"), reassurance chips, centred; three cutaway SVG scenes crossfading below (from `prototype/hero-scenes.mjs`), static under reduced motion; submits type + postcode to the full form as query params | [ ] |
| P2-05 | Owner stories | Title + arrows; slider of 4 story cards (first a muted looping video `public/videos/owner-notary.mp4`, then photos), quote + name + city; video paused under reduced motion; fictional note | [ ] |
| P2-06 | How it works | Photo card with per-step glass cards (`Steps.visual`), 4 steps auto-advancing every 5 s with progress line, link to the full process; static and fully open under reduced motion | [ ] |
| P2-07 | Time to sale | Two columns of duration-sized phase blocks (12 px per week, striped range), paid cards, amber total pill, photo card, estimate note; blocks grow in on view, static under reduced motion | [ ] |
| P2-08 | Your tenants stay | § 566 BGB lead, 4 points, § 577 exception, Dutch "koop breekt geen huur" note | [ ] |
| P2-09 | What we buy | 6 situation cards with photo; 3 per row desktop, swipe row on mobile | [ ] |
| P2-10 | How we arrive at our price | 4 factors, worked example table with tabular figures, the price promise, costs line | [ ] |
| P2-11 | FAQ | 5 homepage questions in an Accordion + "Ask your own question" (mailto or Dialog) | [ ] |
| P2-12 | Closing CTA | Mint panel, hero input repeated, contact person + phone | [ ] |
| P2-12a | Valuation calculator | "What is my building worth to Huurbaken?": units + yearly net cold rent + region + condition → indicative range (rent × regional multiplier − repairs − margin, same formula as the worked example); result CTA carries the values into the offer form. Clearly labelled as an estimate, not an offer | [ ] |
| P2-12b | Recent purchases + map | 6 fictional recent purchases (city, type, units, price, weeks to notary) as cards next to an open-source map (Leaflet + OpenStreetMap tiles, lazy-loaded, no API key) of NRW, Lower Saxony and Rhineland-Palatinate with a pin per purchase; "fictional examples" note | [ ] |
| P2-12c | People photos | Replace initials avatars (contact person, surveyor, team) with free stock portraits; credited, marked fictional | [ ] |
| P2-13 | Assemble homepage | All sections in CLAUDE.md order, alternating white/fog, fade-up motion | [ ] |

### Lead form (protected time)

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P2-14 | Shared schema | One zod schema per step + full schema, enums from CLAUDE.md, German 5-digit postcode, error keys map to `OfferForm.errors` | [ ] |
| P2-15 | Multi-step form UI | 4 steps, progress bar, type cards, situation multi-select, 24 px step slide; data kept on Back; prefilled from query params; keyboard usable; errors announced | [ ] |
| P2-16 | Server action | Validate → honeypot + rate limit → Supabase insert (locale, source_page) → Resend alert → redirect to thank-you; loading state, no double submit, translated server errors | [ ] |
| P2-17 | Request-an-offer page | Form + "Prefer to talk?" aside with contact person | [ ] |
| P2-18 | Thank-you page | 3 next steps with times, contact person, `noindex` | [ ] |

### Inner pages

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P2-19 | How it works | 4 steps with "you do / we do / how long", documents list, after the sale, CTA | [ ] |
| P2-20 | What we buy | Property types, situations, "what we usually don't buy", CTA | [ ] |
| P2-21 | About us | Story, why Dutch, principles, fictional team (no faces), office, CTA | [ ] |
| P2-22 | FAQ page | All questions grouped (process, price, tenants, legal), Accordion, CTA | [ ] |
| P2-23 | Privacy and Impressum | Both pages in both languages; EN Impressum at `/en/legal-notice` | [ ] |
| P2-24 | 404 | Friendly message, links home and to the form, both locales | [ ] |

---

## Phase 3: SEO, checks and production

Start this phase at hour 20 at the latest, whatever is left in phase 2.

### SEO

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P3-01 | Metadata | Title + description per page and locale from `Metadata.*`, canonical URL, `alternates.languages` (hreflang nl, en, x-default) | [ ] |
| P3-02 | sitemap.xml | `app/sitemap.ts` lists every page in both locales with translated slugs and hreflang alternates; thank-you excluded | [ ] |
| P3-03 | robots.txt | `app/robots.ts` allows all, disallows thank-you, points to the sitemap | [ ] |
| P3-04 | Structured data | JSON-LD Organization (name, address, phone) on every page, FAQPage on home and FAQ page | [ ] |
| P3-05 | OG image and icons | `opengraph-image.tsx` per locale with logo + headline; `icon.svg`, `apple-icon.png`, favicon in `app/` | [ ] |

### Checks

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P3-06 | Build health | `pnpm build`, `pnpm lint` and type check clean; no console errors or hydration warnings | [ ] |
| P3-07 | Lighthouse | Mobile 90+ in Performance, Accessibility, Best Practices, SEO on home and form page | [ ] |
| P3-08 | Responsive | 360, 390, 768, 1024, 1440 px, light and dark; no horizontal scroll | [ ] |
| P3-09 | Accessibility | Whole site and form by keyboard, visible focus, menu focus trap, labels on every field, errors read out | [ ] |
| P3-10 | Form end to end | One lead in NL and one in EN: both rows in Supabase with locale + source_page, both emails arrive, errors in the right language | [ ] |
| P3-11 | Links and language | Every nav and footer link works in both locales; switch keeps the page | [ ] |
| P3-12 | Copy proofread | Dutch read a second time (formal "u"), no banned words, no placeholders left except the marked fictional ones | [ ] |
| P3-13 | Security | `.env.local` not in git, service key only on the server, RLS blocks anonymous reads/writes, rate limit works | [ ] |

### Production and hand-in

| ID | Ticket | Done when | Status |
| --- | --- | --- | --- |
| P3-14 | README | Live link + screenshot, stack and why, brand (logo, hex, fonts), decisions (German company / Dutch site), AI use, run locally, env vars, photo credits, next steps | [ ] |
| P3-15 | Production deploy | Final deploy on HTTPS, real-device check over mobile data, OG preview checked by pasting the link in a chat | [ ] |
| P3-16 | Submission | Reply in the brief's email thread at least 1 hour early: live link, repo link, logo files attached, hex codes and font names; then freeze the repo | [ ] |
