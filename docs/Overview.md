# Huurbaken — 24h Build Challenge Playbook

Dec 6, 2026 · @Toki Osman Nahian

## Task overview

Build and launch a complete, bilingual (Dutch + English) lead-generation website for **Huurbaken**, a fictional German company that buys rented homes and buildings directly from their owners, within 24 hours of receiving the brief. The single goal of the site: **property owners leave their details so Huurbaken can contact them.**

This tab holds the overview, stack and timeline. The other tabs hold the site structure and copy, the brand identity, the do's and don'ts, and the checklists.

### What Marstark is really testing

| What they check | What it proves |
| --- | --- |
| Live HTTPS link + Git repo | You ship end to end, including hosting and DNS |
| Logo, colours, fonts you designed | Design taste, not template filling |
| Dutch + English with a working switch | Real i18n, needed for their Dutch brands |
| Responsive on phone, tablet, desktop | Pixel-tight layouts at every size |
| Built with AI, zero AI slop | **The main filter.** It must look human, intentional, premium |
| A form that converts and actually works | You understand lead-gen, which is their whole business |

### Hard rules from the brief

- 24 hours, starting when the email was received, not when work starts
- Work alone; any AI tools allowed
- Open-source libraries and free stock photos only
- No copying another site's design, name, logo or text (inspiration only)
- Dutch AND English with a working language switch (test data only)
- Fully responsive: phone, tablet, desktop
- Delivered as a live HTTPS link + Git repository
- Logo as SVG + favicon, plus colour codes and font names in a `/brand` folder and the README

### What to send back (reply to the same email thread)

1. Live HTTPS link
2. Git repository link (public or shared)
3. Logo files (SVG + favicon) attached, colour hex codes and font names in the email body

### Business context in one paragraph

In Germany a tenanted property is hard to sell: owner-occupiers don't want it, so the buyer pool shrinks to investors and the price drops. Under § 566 BGB ("Kauf bricht nicht Miete") the lease survives the sale, so tenants can stay. Huurbaken's promise: we buy your rented property as it is, tenants included, with no viewings, no estate agent and a clear process. The audience is mostly owners aged 45+, often heirs or tired landlords. They distrust "we buy anything" quick-buyers, so the site must feel calm, transparent and serious.

### Open decision: why a German company speaks Dutch

The brief makes the company German but the site Dutch and English. Decide one story and state it in the README. Recommended: Huurbaken is based in Düsseldorf (NRW, near the Dutch border) and buys rental property in Germany from Dutch-speaking and international owners. Use a fictional +49 phone number and a fictional German address.

## Tech stack

The chosen stack works, with one flag: **Astryx is in beta and built for app UIs**, so it needs heavy theming to look like a premium marketing site.

### Your choices, checked

| Layer | Choice | Verdict | Notes |
| --- | --- | --- | --- |
| Framework | Next.js (App Router) + TypeScript | Keep | Matches their must-have list. Use React 19 (Astryx requires it) |
| UI system | [Astryx](https://github.com/facebook/astryx) (Meta) | Keep, with care | Beta. React 19 + StyleX, 150+ components, themed by CSS custom properties. Default themes look like internal tools; override tokens (colour, radius, type, spacing) or it will look generic. Use it for form controls, dialogs, accordion; hand-build hero and marketing sections |
| Styling | Tailwind CSS v4 | Add | Astryx documents a Tailwind setup with a token bridge (`@astryxdesign/core/tailwind-theme.css`). Use Tailwind for layout, Astryx for components |
| Animation | Framer Motion (package now named `motion`, import from `motion/react`) | Keep | Subtle only: fade/slide on scroll, form step transitions. Respect `prefers-reduced-motion` |
| Font | Schibsted Grotesk (headings) + Hanken Grotesk (body) via `next/font/google` | Keep | Free, SIL Open Font License, safe in a public repo. See Font setup below |
| Database | Supabase | Keep | Free tier, Postgres, easy insert from a server action. Enough for one `leads` table |
| Icons | [Lineicons](https://lineicons.com/docs/packages/react) free set | Keep | MIT licence, commercial use without attribution. Install `@lineiconshq/react-lineicons` + `@lineiconshq/free-icons`. Use one style (outlined) everywhere |
| Hosting | Vercel | Add | Free HTTPS, preview deploys per push, best Next.js support |

### Font setup: Schibsted Grotesk + Hanken Grotesk

Two free Google Fonts under the SIL Open Font License, so the repo can be public and no font files are committed. `next/font/google` self-hosts them at build time and writes a size-adjusted fallback, so text does not jump while loading.

- **Schibsted Grotesk** (500, 600): headings. A grotesque with a slightly editorial, serious tone.
- **Hanken Grotesk** (400, 500, 600): body, UI and form text. Very readable at 17–18 px.

```ts
// src/app/fonts.ts
import { Schibsted_Grotesk, Hanken_Grotesk } from "next/font/google";

export const heading = Schibsted_Grotesk({
  subsets: ["latin"], weight: ["500", "600"], variable: "--font-heading", display: "swap",
});
export const body = Hanken_Grotesk({
  subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap",
});
```

Font stack: `var(--font-body), system-ui, -apple-system, "Segoe UI", "Helvetica Neue", sans-serif` (headings use `--font-heading` with the same fallbacks).

### Database: Supabase vs alternatives

Supabase is the right call. A lead form needs one table and one insert, and Supabase gives that free in minutes. Add **Resend** next to it so every new lead also lands in an inbox, which is how a real sales team would work.

| Option | Good for | Why not first choice here |
| --- | --- | --- |
| **Supabase + Resend** | Stored leads + instant email alert | Recommended |
| Resend only | Fastest setup | Leads exist only in email, no record |
| Neon / Vercel Postgres + Drizzle | Pure Postgres | More setup, no dashboard to show leads |
| Formspree | Zero backend | Looks junior for a senior role |

### What you were missing

| Missing piece | Package / tool | Why it matters |
| --- | --- | --- |
| i18n routing | `next-intl` | `/nl` and `/en` routes, translated metadata, a switch that keeps the current page |
| Form state + validation | `react-hook-form` + `zod` | One schema validates on client and server, with translated errors |
| Email notification | `resend` (+ optional `react-email`) | Lead alert to an inbox and a confirmation to the owner |
| Spam protection | Cloudflare Turnstile or a honeypot field + rate limit | A public form gets bot spam within hours |
| SEO | Next.js `metadata`, `sitemap.ts`, `robots.ts`, JSON-LD | Hreflang, OG image, Organization + FAQPage schema |
| OG image | `next/og` (`opengraph-image.tsx`) | They will paste your link in chat; a branded preview matters |
| Images | `next/image` + free photos (Unsplash, Pexels) | WebP, lazy loading, credits in README |
| Linting | ESLint + Prettier | Clean diffs and commits they will read |
| Logo work | Figma or hand-written SVG, plus SVGOMG | Clean, small SVG for `/brand` and favicon |
| Favicon set | RealFaviconGenerator | `favicon.ico`, `icon.svg`, `apple-icon.png` |

### Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=      # server only, never exposed
RESEND_API_KEY=
LEAD_NOTIFY_EMAIL=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
```

Commit `.env.example` with empty values. Never commit `.env.local`.

### Leads table (Supabase)

```sql
create table leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  locale text not null,            -- 'nl' or 'en'
  property_type text not null,     -- apartment, house, apartment_building, mixed_use, commercial
  postcode text not null,
  city text,
  units int,
  annual_rent_eur int,
  situation text[],                -- inherited, co_owners, arrears, renovation, stop_letting, live_abroad, other
  name text not null,
  email text not null,
  phone text,
  contact_time text,               -- morning, afternoon, anytime, email_only
  consent boolean not null,
  source_page text
);
alter table leads enable row level security;  -- inserts only via server with service key
```

## 24-hour timeline

The site is live from hour 1 and the email goes out by hour 23, so a late problem never costs the submission.

&#91;embedded content: 24-hour build plan · 11 phases\]

The lead form gets the biggest protected block because it is the site's only job; everything else can be trimmed if time runs short.

## Sources

- [Astryx repository and README](https://github.com/facebook/astryx)
- [Astryx core quick start (Next.js, Tailwind)](https://raw.githubusercontent.com/facebook/astryx/HEAD/packages/core/README.md)
- [Schibsted Grotesk (Google Fonts)](https://fonts.google.com/specimen/Schibsted+Grotesk)
- [Hanken Grotesk (Google Fonts)](https://fonts.google.com/specimen/Hanken+Grotesk)
- [Lineicons React package docs](https://lineicons.com/docs/packages/react)
- [Lineicons licence](https://lineicons.com/docs/license-plan/license)
- [§ 566 BGB explained (bodenrichtwerte-deutschland.de)](https://www.bodenrichtwerte-deutschland.de/immobilienwissen/vermietete-immobilie-verkaufen)
- [Dawonia purchase profile](https://dawonia.de/de/investment/Ankaufsprofil)
