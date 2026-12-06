# Site structure and content

## Sitemap

The site has 7 content pages plus legal pages, all under `/nl` (default) and `/en`, and every page funnels to the offer form.

&#91;embedded content: sitemap · 7 pages, 1 form\]

Dutch is the default locale; the language switch keeps the visitor on the same page in the other language.

## Homepage sections

> **Superseded:** the homepage now follows the 11-section wireframe in *Design reference (Opendoor)* (also in CLAUDE.md). The Problem, Compare and Case-example sections below are dropped; their points live in the hero, timeline and proof row. The header keeps the phone number.

Every section on the homepage either builds trust or moves the owner toward the form; the form appears three times (hero, mid-page link, bottom).

| # | Section | Purpose | Content |
| --- | --- | --- | --- |
| 1 | Header | Navigation + always-visible contact | Logo, nav (How it works, What we buy, About, FAQ), phone +49, NL/EN switch, "Request an offer" button. Sticky, shrinks on scroll |
| 2 | Hero | Promise + first conversion | Headline: "We buy your rented property, tenants included." Sub: no viewings, no estate agent, no notice for anyone. Short form (property type + postcode → continue). Trust line: Takes 2 minutes · Free and without obligation · Fixed offer within 2 working days. Real photo of a brick rental building |
| 3 | The problem | Show you understand the owner | 3 pains: few buyers for tenanted homes, price discount from investors, viewings that disturb tenants. Short, factual |
| 4 | How it works | Remove fear of the unknown | 4 steps: send details → first estimate within 2 working days → one visit → notary appointment. Each with a realistic time |
| 5 | What we buy (Ankaufsprofil) | Qualify leads, look like a real buyer | Tenanted apartments, apartment buildings (3–40 units), mixed-use, inherited property, renovation backlog, rent arrears. Regions: NRW, Lower Saxony, Rhineland-Palatinate |
| 6 | Your tenants stay | The niche's unique reassurance | § 566 BGB in plain words: leases continue unchanged, we take over all landlord duties, we inform tenants together with you |
| 7 | How we calculate our offer | Beat the "lowball buyer" distrust | 4 factors: rent roll, condition, location, legal situation. A worked example with figures. Promise: the price only changes if the visit shows something you didn't tell us |
| 8 | Compare your options | Make the choice easy | Table: Huurbaken vs estate agent vs selling yourself, by time, costs, viewings, certainty |
| 9 | Case examples | Proof | 2–3 short, specific cases (city, units, situation, weeks to notary). No star ratings, no stock headshots |
| 10 | FAQ (top 5) | Answer objections | Tenant's right of first refusal, tax within 10 years, who pays the notary, can I sell part, what if I change my mind. Link to full FAQ |
| 11 | Final call to action | Main conversion | Full multi-step form, with the contact person's name and phone beside it |
| 12 | Footer | Trust + legal | Address, phone, email, nav, Impressum, Privacy, language switch, © year |

## Inner pages

Each inner page ends with the same call to action and a link to the form.

| Page | NL / EN slug | Holds |
| --- | --- | --- |
| How it works | `/nl/zo-werkt-het` · `/en/how-it-works` | The 4 steps in detail, a timeline in weeks, which documents you need, what happens to tenants |
| What we buy | `/nl/wat-wij-kopen` · `/en/what-we-buy` | Purchase profile + one short block per situation: tenanted apartment, apartment building, mixed-use, inheritance, arrears, renovation backlog |
| About us | `/nl/over-ons` · `/en/about-us` | Founding story, the team (fictional names, no AI faces), values, office address in Düsseldorf |
| FAQ | `/nl/veelgestelde-vragen` · `/en/faq` | 10–12 questions grouped: Process, Price, Tenants, Legal and tax. Accordion. FAQPage schema |
| Request an offer | `/nl/bod-aanvragen` · `/en/request-an-offer` | The full form, what happens next, phone and email |
| Thank you | `/nl/bedankt` · `/en/thank-you` | Confirmation, next steps with times, contact person, `noindex` |
| Privacy | `/nl/privacy` · `/en/privacy` | GDPR (DSGVO) notice: what is stored, why, how long, Supabase as processor |
| Impressum | `/nl/impressum` · `/en/legal-notice` | Required by German law: company, address, managing director, register number, VAT ID (all fictional) |
| 404 | both locales | Friendly message + link home and to the form |

## Lead form

The form asks for the minimum a serious buyer needs for a first estimate, in four short steps with a progress bar.

1. **Property**: type (apartment · house · apartment building · mixed-use · commercial), shown as large selectable cards
2. **Location and size**: postcode, city, number of units, approximate annual rent in € (optional)
3. **Situation** (multi-select, optional): inherited · several owners or heirs · rent arrears · renovation needed · no longer want to be a landlord · lives outside Germany · other
4. **Contact**: name, email, phone, preferred contact time, consent checkbox linking to Privacy

Form behaviour:

- Validate each step with the same `zod` schema on client and server; error texts come from the translation files
- Keep entered data when going back a step; never lose input on an error
- Submit through a Next.js server action: validate → spam check → insert into Supabase → send Resend alert → redirect to Thank you
- Show a loading state on the button and disable double submit
- Hero mini-form (type + postcode) passes its values into the full form via query params
- Store `locale` and `source_page` with every lead
- Fully keyboard-usable, labels on every field, errors announced to screen readers

## Sample copy

The final copy for every page lives in `messages/en.json` and `messages/nl.json`; this table was the starting point.

Dutch uses the formal **u** throughout, because the audience is older owners and the subject is a large financial decision. Have the Dutch checked by a second AI tool or a Dutch speaker before launch.

| Element | English | Dutch |
| --- | --- | --- |
| Hero headline | We buy your rented property. Tenants included. | Wij kopen uw verhuurde vastgoed. Met huurders en al. |
| Hero sub | No viewings, no estate agent, no notice for anyone. A fixed offer within two working days. | Geen bezichtigingen, geen makelaar, niemand hoeft te vertrekken. Binnen twee werkdagen een vast bod. |
| Primary button | Request a free offer | Vraag een vrijblijvend bod aan |
| Trust line | Takes 2 minutes · Free and without obligation · Fixed offer within 2 working days | Duurt 2 minuten · Gratis en vrijblijvend · Vast bod binnen 2 werkdagen |
| Tenants section title | Your tenants stay. Their leases do too. | Uw huurders blijven. Hun huurcontract ook. |
| Tenants body | Under German law a sale does not end a lease (§ 566 BGB). We take over every right and duty as landlord, and we tell your tenants together with you. | Volgens Duits recht breekt koop geen huur (§ 566 BGB). Wij nemen alle rechten en plichten als verhuurder over en informeren uw huurders samen met u. |
| Offer section title | How we arrive at our price | Zo komen wij tot ons bod |
| Offer promise | Our offer only changes if the visit shows something you didn't tell us. | Ons bod verandert alleen als de bezichtiging iets laat zien wat u ons niet had verteld. |
| Form step 1 | What kind of property do you own? | Wat voor vastgoed bezit u? |
| Consent | I agree that Huurbaken may contact me about my property. See our privacy notice. | Ik ga akkoord dat Huurbaken contact met mij opneemt over mijn woning. Zie onze privacyverklaring. |
| Thank you | Thank you. We will call you within one working day. | Dank u wel. Wij bellen u binnen één werkdag. |

Case example format (fictional test data): **Krefeld · 6 units · 2 tenants in arrears.** Inherited by two siblings living in Utrecht. From first call to notary: 5 weeks. All tenants stayed.

## Project folder structure

```
huurbaken/
├─ brand/                     # logo.svg, logo-mark.svg, logo-light.svg, favicon.svg, colors.md, fonts.md
├─ messages/
│  ├─ en.json
│  └─ nl.json
├─ public/
│  └─ images/                 # optimised WebP photos
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx         # homepage
│  │  │  ├─ how-it-works/
│  │  │  ├─ what-we-buy/
│  │  │  ├─ about-us/
│  │  │  ├─ faq/
│  │  │  ├─ request-an-offer/
│  │  │  ├─ thank-you/
│  │  │  ├─ privacy/
│  │  │  ├─ impressum/
│  │  │  └─ not-found.tsx
│  │  ├─ globals.css          # Tailwind + semantic tokens
│  │  ├─ fonts.ts             # Schibsted Grotesk + Hanken Grotesk (next/font/google)
│  │  ├─ icon.svg  apple-icon.png  opengraph-image.tsx
│  │  ├─ sitemap.ts  robots.ts
│  ├─ components/
│  │  ├─ layout/              # Header, Footer, LanguageSwitch
│  │  ├─ sections/            # Hero, Proof, Steps, Timeline, Tenants, Profile, Pricing, Faq, Cta
│  │  ├─ form/                # LeadForm, steps, schema.ts
│  │  └─ ui/                  # shadcn-style primitives (Button, Input, Accordion…), motion wrappers
│  ├─ i18n/                   # routing.ts, request.ts, navigation.ts (next-intl)
│  ├─ lib/                    # supabase.ts, resend.ts, turnstile.ts
│  └─ actions/submit-lead.ts  # server action
├─ .env.example
└─ README.md
```

In this repo the code lives at the root (`app/`, `components/`, `lib/`), without the `src/` folder shown above.

Translated slugs (`zo-werkt-het`) are mapped with `next-intl` pathnames, so the folder names stay English.
