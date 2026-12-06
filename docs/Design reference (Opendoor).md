# Design reference: Opendoor

Huurbaken borrows Opendoor's **layout system and UX patterns**: a white canvas, one confident brand colour, a hero built around a single input, numbered steps and a timeline comparison. It keeps its **own colour, logo, copy and photos**, because the brief rejects any copy of an existing site's name, logo or text.

## What opendoor.com does

As of 6 December 2026, the [Opendoor homepage](https://www.opendoor.com/) runs top to bottom like this:

| # | Opendoor section | Pattern worth taking |
| --- | --- | --- |
| 1 | Nav: Sell, Buy, Agents, Mortgage, Sign in | Very few nav items, one clear primary action |
| 2 | Hero: "Your home. Your options." + address field | Short two-part headline; the form IS the hero; "Takes 2 minutes" + privacy note under it; review-site link below |
| 3 | Testimonials + two stats | Proof straight after the hero, before any explanation |
| 4 | "Sell your home the easy way": 4 numbered steps | Process in four plain steps |
| 5 | "Cash Now, More Later": timeline comparison | Stacked duration bars: their weeks vs a traditional sale's months |
| 6 | Repairs, listing, marketing handled | One benefit block with an image |
| 7–10 | Buy, mortgage, market report, agents | Not relevant to Huurbaken (single product) |
| 11 | FAQ: 4 questions + "Ask anything else" field | Short FAQ with an open question box |
| 12 | Closing address CTA | The hero form repeated at the bottom |
| 13 | Footer: trust badges, link columns, legal text | Dense, organised footer with disclosures |

Brand facts: Opendoor's official brand colour is **Opendoor Blue `#1941DD`** ([partner brand kit](https://partner-sdk.opendoor.com/brand/)), used on white. Their logo is custom lettering with a door icon, and their stated brand pillars are simplicity, empowerment and trustworthiness ([Opendoor Design](https://medium.com/opendoor-design/redesigning-real-estate-58a9b0e9e7a7)). Their imagery mixes lifestyle photos of people at home, round testimonial headshots and app screenshots.

## Take vs leave

| Take (layout and UX) | Leave (their identity) |
| --- | --- |
| White canvas, lots of air, one strong brand colour | Opendoor Blue `#1941DD` or any near-identical blue |
| Hero = one big input + one button, short headline | Their headline wording, "Your home. Your options." |
| Small reassurance line under the form (time + privacy) | Their "Cash Now, More Later" product names |
| Proof directly under the hero | Their stats, review counts, Trustpilot or BBB badges |
| 4 numbered steps | Their door icon or lettering style |
| Timeline comparison bars (Huurbaken vs agent) | Their photos, illustrations or app screenshots |
| Short FAQ + "ask a question" field | Their section order copied one-to-one |
| Repeated form at the bottom, organised footer | Any of their text, even translated |

The test: if a Marstark reviewer opens both sites side by side, they should see the same quality and clarity, but never think one was copied from the other.

## Huurbaken design system

The system copies Opendoor's discipline, not its colours: a white page, dark ink text, one saturated brand colour for every action, and soft tinted panels to separate sections. Huurbaken's colour is a deep green, so it stays unmistakably its own.

### Colours

| Role | Name | Hex | Use |
| --- | --- | --- | --- |
| Brand / action | Huur green | `#0A6B50` | Buttons, links, active states, logo, key numbers |
| Action hover | Deep green | `#08563F` | Button hover and pressed |
| Brand tint | Mint panel | `#E8F3EE` | Highlight panels, selected form cards, timeline bar background |
| Canvas | White | `#FFFFFF` | Page background |
| Soft surface | Fog | `#F5F7F6` | Alternate section background, inputs |
| Ink | Ink | `#121A17` | Headlines |
| Body text | Slate | `#3D4743` | Paragraphs |
| Muted | Stone | `#646C68` | Captions, helper text |
| Line | Mist | `#E3E8E5` | Borders, dividers |
| Highlight | Beacon amber | `#F2B33D` | One marker only: the Huurbaken bar in the timeline, small badges |
| Error | Brick | `#B3412E` | Form errors |

White text on Huur green passes WCAG AA. Never put text on amber except ink. Dark-mode values for every role are in the Brand identity doc.

### Type (Schibsted Grotesk headings, Hanken Grotesk body)

| Style | Desktop / mobile | Weight | Notes |
| --- | --- | --- | --- |
| Hero headline | 64 / 40 px | 600 | Two short sentences, line height 1.05, tracking −2% |
| Section headline | 44 / 30 px | 600 | Line height 1.1 |
| Card title | 22 / 20 px | 500 |  |
| Lead text | 20 / 18 px | 400 | Slate colour |
| Body | 17 / 17 px | 400 | Line height 1.6 |
| Label / caption | 14 px | 500 | Stone colour |
| Big number | 56 / 40 px | 600 | Tabular figures, Huur green |

### Layout

- Max content width 1200 px, 12-column grid, 24 px gutters; text blocks max 640 px wide
- Section spacing 120 px desktop, 72 px mobile; alternate white and Fog backgrounds
- Hero: text and form on the left 6 columns, photo on the right 6; on mobile the form comes straight after the headline and the photo goes below
- Every section has one idea, one headline, and at most one button
- Radius: 12 px on inputs and buttons, 20 px on cards and photos; no shadows except a soft one on the sticky header

### Components

| Component | Spec |
| --- | --- |
| Hero input | One row: postcode field + property-type select + green button "Get my offer", 56 px tall. Under it: "Takes 2 minutes · Free and without obligation · Fixed offer within 2 working days" in Stone |
| Primary button | Huur green, white text, 56 px (large) / 44 px (default), 12 px radius |
| Secondary button | White, 1 px Mist border, ink text |
| Step card | Big green number (1–4), title, two lines of text, small Lineicons icon |
| Timeline comparison | Two horizontal bars on one scale: Huurbaken (amber, short) vs selling through an agent (Mist, long), with week labels. Label the agent duration as an estimate |
| Proof row | One big number + label, two or three short owner quotes with city (fictional, labelled as examples in the README) |
| Situation cards | Photo top, title, one line, arrow link. 3 per row desktop, swipe row on mobile |
| FAQ | Accordion of 4–6 questions + "Ask your own question" field that opens the contact form |
| Closing CTA | Full-width Mint panel with the hero input repeated |
| Sticky header | White, logo left, 4 links, language switch, green "Get an offer" button; on mobile a burger + the button |
| Footer | 4 link columns, contact block, Impressum and Privacy, language switch |

### Motion (Framer Motion)

- Sections fade up 16 px on first view, 300 ms, ease-out, stagger 60 ms for cards
- Timeline bars grow from 0 to their length when scrolled into view
- Form steps slide 24 px horizontally between steps
- Header gains a shadow after 8 px of scroll
- All of it off when `prefers-reduced-motion` is set

## Homepage wireframe

The homepage follows Opendoor's rhythm (form first, proof, steps, timeline, FAQ, form again) with Huurbaken's own sections in between. This order replaces the one in the Structure and content tab.

&#91;embedded content: homepage wireframe · 11 sections\]

The tenants and offer-calculation sections have no Opendoor equivalent; they answer the two worries specific to selling a rented building.
