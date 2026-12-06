# Do's and don'ts

The rule behind every line below: Marstark expects you to use AI and will reject anything that looks AI-made, so every choice must look deliberate and specific to Huurbaken.

## Design

| Do | Don't |
| --- | --- |
| One main colour, one accent used only for actions | Purple-blue gradients, neon, glassmorphism, floating blobs |
| White canvas with Fog sections and Mint panels, 1 px Mist lines, generous white space | Drop shadows on every card, one flat white page with no section rhythm |
| Real European brick buildings and stairwells | Handshake stock photos, American suburban houses, AI-generated people |
| Vary section layouts: split, full-width, table, timeline | Three identical icon cards in every section |
| Lineicons outlined, one size, one colour | Emoji as icons, mixed icon sets |
| Subtle motion that helps reading | Bouncing, spinning, parallax everywhere, scroll hijacking |
| Big readable type (body 17–18 px) | Tiny grey text, ALL CAPS paragraphs |
| Own every component: shadcn-style parts on semantic tokens, Radix for behaviour | A component library's default look, or raw hex scattered through components |

## Copy

| Do | Don't |
| --- | --- |
| Concrete facts: § 566 BGB, 2 working days, 5 weeks to notary | "Unlock", "seamless", "empower", "journey", "revolutionise", "elevate" |
| Short sentences in the owner's own words | Em-dash-heavy, rule-of-three AI rhythm in every paragraph |
| Formal "u" in Dutch, used consistently | Mixing "je" and "u", or machine-translated Dutch left unchecked |
| Be honest about the price trade-off: fast and certain, not the highest price | "We pay the highest price!", "500+ happy clients" |
| Believable case examples with city, units, weeks | 5-star reviews from "John D.", lorem ipsum, placeholder text |
| Explain what happens to tenants | Talk about tenants as a problem to remove |

## Code

| Do | Don't |
| --- | --- |
| Every string in `messages/en.json` and `nl.json` | Hard-coded text in components |
| Server components by default, `'use client'` only where needed | Marking every file as a client component |
| One `zod` schema shared by client and server | Validation only in the browser |
| Secrets in Vercel env vars, `.env.example` in repo | Committing `.env.local` or the Supabase service key |
| `next/image`, `next/font`, semantic HTML, labelled inputs | Raw `<img>`, font files from "free download" sites, div soup |
| Small, readable components with clear names | 800-line page files, leftover AI comments like "// Updated code here" |
| Delete Next.js boilerplate (default README, `vercel.svg`, `next.svg`) | Leaving starter files in the repo |

## Process

| Do | Don't |
| --- | --- |
| Deploy in hour 1, then on every push | Deploy for the first time in the last hour |
| Small commits: `feat: add multi-step lead form` | One giant commit or messages like "update", "fix", "asdf" |
| Build mobile-first, check 360 px after every section | Design desktop only and squeeze it at the end |
| Finish the form early; it's the site's only job | Polish animations before the form works |
| Review every AI output and rewrite what sounds generic | Paste AI output without reading it |
| Sleep 3 hours | Work 24 hours straight and ship tired mistakes |

## Submission

| Do | Don't |
| --- | --- |
| Reply in the same email thread at least 1 hour early | Send a new email or cut it to the last minute |
| Attach logo SVG + favicon, list hex codes and font names | Send only links and expect them to dig |
| Freeze the repo after sending | Push commits after the deadline (timestamps are visible) |
| Write a README that explains decisions and AI use honestly | Claim no AI was used, or leave the default README |
