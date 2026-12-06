# Huurbaken

A bilingual (Dutch and English) lead-generation site for **Huurbaken**, a fictional company in Düsseldorf that buys rented homes and apartment buildings directly from their owners, with the tenants in place.

The site has one job: get a property owner to fill in the offer form, so Huurbaken can call them back. Every section leads to that form.

- **Live:** https://hurbakenrent.vercel.app
- **Languages:** Dutch at `/nl` (default) and English at `/en`, with translated URLs (`/nl/bod-aanvragen` and `/en/request-an-offer`)

![Huurbaken logo](brand/preview.png)

![Scrolling through the Huurbaken homepage in dark mode](docs/demo.gif)

## What is in it

- **Homepage**
  - Hero with a postcode and property-type bar that hands both over to the full form, above three original SVG cutaway scenes that crossfade.
  - Owner stories.
  - How it works, with auto-advancing steps.
  - Time to sale: a week-by-week comparison with selling through an estate agent.
  - Your tenants stay: § 566 BGB in plain words.
  - What we buy.
  - Recent purchases on an OpenStreetMap map.
  - How we arrive at our price, with a worked example styled as a payment slip.
  - A valuation calculator that gives an indicative range.
  - FAQ.
  - Closing call to action.
- **Offer form:** four steps (property, location, situation, contact) with a progress bar. It keeps your data when you go back, validates per step, and its errors are translated.
- **Inner pages:** how it works, what we buy, about us, FAQ, request an offer, thank you (noindex), privacy, legal notice (Impressum), and a localised 404.
- **Dark mode:** follows the system setting, can be switched in the header, and the choice is remembered without a light flash on load.

## Stack and why

| Part | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript strict | Server components by default, so little JavaScript reaches the phone. Static pages per locale. |
| i18n | next-intl | Locale routing with translated pathnames. All copy lives in `messages/nl.json` and `messages/en.json`. |
| Styling | Tailwind CSS v4 on semantic tokens in `app/globals.css` | Components never use raw colours. Dark mode swaps the same tokens, so no component needs `dark:` classes. |
| Primitives | Radix (`radix-ui`): select, accordion, radio group, checkbox, dialog | Keyboard, focus and ARIA handled by Radix; our own styling on top. |
| Motion | Framer Motion (`motion/react`) | Scene crossfades, step cycling, form step slides. Everything goes still under `prefers-reduced-motion`. |
| Forms | react-hook-form + zod | One schema (`lib/offer-schema.ts`) validates in the browser and again on the server. |
| Data | Supabase Postgres | The `leads` table has check constraints and row-level security (RLS) on with no public policies. Only the server action writes to it, using the service key. |
| Email | Resend | Sends an alert for every new lead, with reply-to set to the owner. |
| Spam | Honeypot field + per-IP rate limit | No CAPTCHA friction for real owners. |
| Map | Leaflet + OpenStreetMap tiles | Open source with no API key. Lazy loaded only when the map scrolls into view. |
| Icons | Lineicons free (outlined) | One consistent line style. |
| Hosting | Vercel | |

### How a lead flows

`components/form/offer-form.tsx` → `submitOffer` server action (`app/[locale]/request-an-offer/actions.ts`):

1. Validate with zod.
2. Check the honeypot and rate limit.
3. Insert into Supabase, together with `locale` and `source_page`.
4. Send the Resend alert.
5. Redirect to the thank-you page.

The submit button is disabled while sending, so a lead can't be sent twice.

## Brand

- **Name:** *huur* means rent and *baken* means beacon. The logo is a gable roof whose peak rises into a marker post with a diamond light on top. It is flat and has one colour, and it works at 16 px. Files and usage rules are in [`brand/`](brand/README.md).
- **Colour:**
  - One saturated green, `#0A6B50`, for every action.
  - Mint `#E8F3EE` for highlight panels.
  - Ink `#121A17` for headlines, slate `#3D4743` for body text.
  - Fog `#F5F7F6` for alternating sections.
  - Amber `#F2B33D` only as a single small marker.
  - Every text pair passes WCAG AA in light and dark mode. The full palette is in [`brand/colors.md`](brand/colors.md).
- **Type** (all under the SIL Open Font License, loaded with `next/font`):
  - Schibsted Grotesk for headings.
  - Hanken Grotesk for body, UI and forms.
  - Caveat, only for the handwritten amounts on the worked-example slip.

## Decisions

- **A German company with a Dutch-first site.** The audience is Dutch owners of rented property in North Rhine-Westphalia, Lower Saxony and Rhineland-Palatinate. The copy is Dutch with formal "u", and German legal terms are kept and explained: § 566 BGB, "Kauf bricht nicht Miete", Mietspiegel.
- **Fast and certain, not "best price".**
  - The promise is a fixed offer within two working days, confirmed by one visit, then binding for four weeks.
  - The worked example and the calculator show how the price is built, so the number is explainable rather than hyped.
  - No star ratings, no big made-up statistics.
- **One action colour.** Green always means "do something". Tinted panels separate sections instead of shadows.
- **Original illustrations.** The hero cutaways are hand-written SVG (`lib/hero-scenes.mjs`), so nothing in the hero is stock.
- **No faces.** Stock licences don't allow identifiable people to appear to endorse a product. Stories use hands, buildings and places, and every name is marked as fictional.
- **Opendoor as a UX reference only.** The calm canvas, single input row and step layout were the inspiration. No colours, text, names, numbers or images were taken from it.

## SEO and sharing

- Title, description, canonical and hreflang per page and locale (`lib/metadata.ts`).
- `sitemap.xml` with language alternates, and `robots.txt` that excludes the thank-you pages.
- JSON-LD: `Organization` on every page, `FAQPage` on the home and FAQ pages.
- A share image per locale (`app/[locale]/opengraph-image.tsx`), plus favicon, SVG icon and Apple touch icon.

## Run it locally

```bash
pnpm install
cp .env.example .env.local   # fill in the keys below
pnpm dev                     # http://localhost:3000
```

| Variable | Where to get it |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project settings → API. Create the table with `supabase/migrations/0001_leads.sql`. |
| `RESEND_API_KEY` | Resend → API Keys (sending access is enough). |
| `LEAD_ALERT_TO`, `LEAD_ALERT_FROM` | Where alerts go and who they come from. `onboarding@resend.dev` works without a domain. |
| `NEXT_PUBLIC_SITE_URL` | Optional. On Vercel it falls back to the production domain. |

Without the Supabase keys the form still works, but it logs the lead to the server log instead of storing it.

## Photo credits

Free photos and video from Pexels and Unsplash, plus Microsoft Fluent Emoji stickers (MIT). The full list with photographers and links is in [`docs/photo-credits.md`](docs/photo-credits.md). All people and purchases shown on the site are fictional.

## How AI was used

I built this with Claude Code (Anthropic) as a pair programmer.

- **Where I directed:** I set the direction, the layout choices and every design call. I reviewed the result in the browser after each step and asked for changes where something looked templated or off: button alignment, the dropdown style, chip styling, the payment-slip look, the calculator layout.
- **Where Claude helped:**
  - Scaffolding components.
  - Writing the zod schema and the server action.
  - The SVG hero scenes.
  - The translations into formal Dutch.
  - Browser checks at 360 px, 1024 px and desktop width, in light and dark mode.
- **What I checked myself:** the copy rules (no banned words, formal "u"), the legal content and the brand. I also ran the end-to-end lead test: a real row in Supabase and a delivered Resend email.
