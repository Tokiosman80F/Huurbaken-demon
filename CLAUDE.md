# Huurbaken: project guide for Claude Code

## What we are building
A bilingual (Dutch default, English) lead-generation website for **Huurbaken**, a fictional German company (Düsseldorf) that buys rented homes and apartment buildings directly from owners, tenants included.
**The site has one job: property owners fill in the offer form so Huurbaken can contact them.** Every section and every decision serves that.

This is a 24-hour hiring challenge. Reviewers reject anything that looks AI-generated or templated. Everything must look intentional, specific and premium.

## Hard rules (from the brief)
- Do NOT copy any existing website's text, logo, name or design. Opendoor (opendoor.com) is a **layout and UX inspiration only**: never use its colours (#1941DD), wording, product names, stats, badges or images.
- Dutch AND English with a working language switch. Test data only.
- Fully responsive: 360 px phone → 1440 px+ desktop.
- Open-source libraries and free stock photos only (Unsplash, Pexels); credit photos in README.

## Stack
- Next.js (App Router) + TypeScript (strict) + React 19
- UI: Tailwind CSS v4 + shadcn-style components (no component library installed)
  - Styling and variants: Tailwind classes on semantic CSS variables (`app/globals.css`: background, foreground, heading, primary, accent, muted, highlight, destructive, border, ring). Never raw hex in components. Variants with `class-variance-authority`, class merging with `cn()` from `lib/utils.ts`.
  - Composition: split components into composable sub-parts (`Card`, `CardHeader`, `CardTitle`…) and support `asChild` via Radix `Slot`, instead of one wrapper with many props.
  - Accessible primitives: interactive components (accordion, dialog, checkbox, radio group, select) wrap unstyled Radix primitives from the `radix-ui` package for keyboard, focus and ARIA. Plain elements (input, label, button) stay native.
  - Add `sonner` only if a toast is genuinely needed; form errors stay inline.
- `motion` (Framer Motion), import from `motion/react`
- `next-intl` for i18n (`/nl`, `/en`, translated pathnames)
- `react-hook-form` + `zod` (one shared schema for client and server)
- Supabase (leads table, RLS on, inserts only from a server action with the service key)
- Resend (new-lead email alert)
- Cloudflare Turnstile or honeypot + simple rate limit
- Icons: Lineicons free, outlined only (`@lineiconshq/react-lineicons` + `@lineiconshq/free-icons`)
- Fonts (both SIL Open Font License, free, safe in a public repo) via `next/font/google`:
  - Headings: **Schibsted Grotesk** 500/600 → `--font-schibsted`, Tailwind `font-heading`
  - Body, UI, form: **Hanken Grotesk** 400/500/600 → `--font-hanken`, Tailwind `font-sans` (body default)
  - Stack: `var(--font-hanken), system-ui, -apple-system, "Segoe UI", "Helvetica Neue", sans-serif` (same fallbacks for headings)
- Hosting: Vercel

## Design system (Opendoor-style discipline, Huurbaken identity)
White canvas, dark ink text, ONE saturated brand colour for every action, soft tinted panels between sections.

| Token | Hex | Use |
|---|---|---|
| green (brand/action) | #0A6B50 | buttons, links, active, logo, big numbers |
| green-hover | #08563F | hover/pressed |
| mint (tint) | #E8F3EE | highlight panels, selected cards, closing CTA |
| white | #FFFFFF | canvas |
| fog | #F5F7F6 | alternate sections, inputs |
| ink | #121A17 | headlines |
| slate | #3D4743 | body |
| stone | #646C68 | captions, helper text |
| mist | #E3E8E5 | borders |
| amber | #F2B33D | ONE marker only (Huurbaken bar in timeline, tiny badges); only ink text on it |
| brick | #B3412E | errors |

Dark mode follows the system setting (`prefers-color-scheme`) by overriding the same tokens in `app/globals.css`, so components never need `dark:` classes: night #0E1512, body #B8C4BE, heading #EDF3F0, green #4CC79B (hover #72D6B1, dark text #0B1A14 on it), mint panel #173027, fog #151E1A, stone #8E9B95, mist #27322D, brick #F0806B, amber unchanged. Every text pair passes WCAG AA in both modes. Photos need no change; use `logo-light.svg` on dark.

Type (desktop / mobile): hero 64/40 600 lh 1.05 tracking -2% · section 44/30 600 · card title 22/20 500 · lead 20/18 · body 17 lh 1.6 · caption 14 500 · big number 56/40 600 tabular.
Layout: max width 1200, 12 cols, 24 gutter, text max 640 px; sections 120 px desktop / 72 mobile, alternate white and fog; radius 12 (inputs, buttons) and 20 (cards, photos); no shadows except sticky header after scroll.
Motion: fade-up 16 px / 300 ms / stagger 60 ms; timeline bars grow on view; form steps slide 24 px; disable all under `prefers-reduced-motion`.

## Homepage order
1. Sticky header: logo, How it works, What we buy, About us, FAQ, phone, NL/EN switch, green "Get an offer"
2. Hero: two-sentence headline + ONE input row (postcode + property type + "Get my offer"), reassurance chips under it ("Takes 2 minutes · Free and without obligation · Fixed offer within 2 working days"), all centred; below it a wide stage where three original SVG cutaway scenes (apartment building, shop with flats, rented house; tenants at home inside) crossfade like a looping video, with labelled progress bars. Scenes live in `prototype/hero-scenes.mjs`; first scene only under reduced motion
3. Owner stories: two-line title + prev/next arrows; a row of cards running off the right edge, first a wide muted looping video card (hands signing at the notary, caption on it), then photo cards; each card: quote, divider, name + city (fictional, noted). No faces: stock licences forbid implying endorsement by identifiable people
4. How it works: photo card left with glass cards that change per step (Krefeld details → €729,000 fixed offer → visit with Jonas Becker → notary date); right: two-line title + 4 steps (icon tile, title); the active step opens its text with a green progress line, auto-advancing every 5 s; all text open, first card only under reduced motion
5. Time to sale: left eyebrow + "Weeks, not months" + intro + green button, tilted photo card with caption; right two columns (Huurbaken logo + amber total pill | Selling through an agent), each phase a block sized by duration (solid = shortest, striped tail = longest), ending in a "Money in your account" card; empty space under the Huurbaken column with a calm "Sold." divider; labelled estimate
6. Your tenants stay: § 566 BGB in plain words ("Kauf bricht nicht Miete")
7. What we buy: 6 situation cards (apartment, building, mixed-use, inherited, arrears, renovation)
8. How we arrive at our price: 4 factors + worked example + promise ("the offer only changes if the visit shows something you did not tell us")
9. FAQ (5 on home: tenantBuys, tax, cost, sellPart, changeMind) + "Ask your own question"
10. Closing CTA: mint panel, hero input repeated, contact person (Sanne de Vries) + phone
11. Footer: link columns, contact, Impressum, Privacy, language switch

Other pages: how-it-works, what-we-buy, about-us, faq, request-an-offer (full form), thank-you (noindex), privacy, impressum (EN slug `legal-notice`), 404. Dutch slugs via next-intl pathnames (zo-werkt-het, wat-wij-kopen, over-ons, veelgestelde-vragen, bod-aanvragen, bedankt, privacy, impressum).

Offer model: fixed offer within 2 working days from the form data; one visit confirms it; then it is binding for 4 weeks. Regions: NRW, Lower Saxony, Rhineland-Palatinate.

Full brief in `docs/` (Overview, Structure and content, Brand identity, Design reference, Do's and don'ts, Checklists). Design reference wins on layout; `messages/*.json` is the final copy.

## Lead form
4 steps with progress bar: property type (large selectable cards) → postcode, city, units, annual rent (optional) → situation (multi-select, optional) → name, email, phone, contact time, consent.
Enums (zod + DB + message keys): property_type `apartment | house | apartment_building | mixed_use | commercial`; situation `inherited | co_owners | arrears | renovation | stop_letting | live_abroad | other`; contact_time `morning | afternoon | anytime | email_only`. Postcode: German, 5 digits. The hero mini-form passes type + postcode to the full form via query params.
Server action: zod validate → spam check → Supabase insert (store locale + source_page) → Resend alert → redirect to thank-you. Keep data when going back; loading state; no double submit; keyboard accessible; errors translated.

## Copy rules
- All strings in `messages/en.json` and `messages/nl.json`. Never hard-code text.
- Dutch uses formal "u" everywhere.
- Concrete and plain. Banned: unlock, seamless, empower, journey, elevate, revolutionise, "highest price", fake big stats, star ratings, lorem ipsum, emoji.
- Tone: calm, honest, German-serious. Fast and certain, not "best price".

## Code rules
- Server components by default; `'use client'` only where needed.
- Small components: `components/layout`, `components/sections`, `components/form`, `components/ui`.
- `next/image` for every image, `next/font` for fonts, semantic HTML, labelled inputs.
- Metadata per page and locale, hreflang, `sitemap.ts`, `robots.ts`, JSON-LD (Organization, FAQPage), `opengraph-image.tsx`.
- Never commit `.env.local` to a public repo. Keep `.env.example` updated.
- Small conventional commits: `feat:`, `fix:`, `style:`, `chore:`.
- Remove Next.js boilerplate (default README, svgs).

## Brand files
`/brand`: logo.svg, logo-mark.svg, logo-light.svg, favicon.svg, favicon.ico, apple-icon.png, colors.md, fonts.md, README.md.
Logo idea: "huur" = rent, "baken" = beacon/landmark → a gable roof whose peak rises into a marker post. Flat, no gradients, works at 16 px.

## Definition of done
Lighthouse mobile 90+ in all four categories · form works end to end in both languages · no horizontal scroll at 360 px · language switch keeps the page · favicon + OG preview correct · README explains stack, brand, decisions, AI use.
