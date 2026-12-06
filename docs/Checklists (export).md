# Checklists

Tick these off in order; the pre-submit QA list starts 2–3 hours before the deadline, no matter what is left to build.

## Before you start (hour 0)

- [ ] Note the exact time the brief email arrived; deadline = that time + 24 h, send by deadline − 1 h
- [ ] Fonts settled: Schibsted Grotesk + Hanken Grotesk via `next/font/google` (free, OFL), so the repo can be public
- [ ] Decide the company story (Düsseldorf, buys from Dutch-speaking and international owners)
- [ ] Create GitHub repo, Vercel project, Supabase project (leads table + RLS), Resend account
- [ ] Scaffold: Next.js + TypeScript + Tailwind v4 + CVA/cn() + Radix + next-intl + motion + Lineicons
- [ ] Semantic colour tokens and fonts in `app/globals.css`; `cn()` in `lib/utils.ts`
- [ ] First deploy live on HTTPS with a placeholder page in `/nl` and `/en`

## During the build

- [ ] `/brand` folder complete: logo variants, favicon set, `colors.md`, `fonts.md`
- [ ] Every component uses semantic tokens only; no raw hex, no default library look
- [ ] All copy in both translation files, nothing hard-coded
- [ ] Language switch keeps the same page; `<html lang>` changes
- [ ] Header, footer, homepage sections built mobile-first
- [ ] Lead form: 4 steps, zod validation, translated errors, loading state
- [ ] Server action saves to Supabase and sends Resend alert
- [ ] Spam protection: Turnstile or honeypot + rate limit
- [ ] Thank-you page, Privacy, Impressum, 404 in both languages
- [ ] Inner pages: How it works, What we buy, About us, FAQ, Request an offer
- [ ] Photos optimised through `next/image`, credits noted
- [ ] Metadata per page and locale, hreflang, `sitemap.ts`, `robots.ts`
- [ ] JSON-LD: Organization + FAQPage
- [ ] OG image with logo and headline
- [ ] Small, meaningful commits throughout

## Pre-submit QA (start at hour 20)

- [ ] Lighthouse mobile: Performance, Accessibility, Best Practices, SEO all 90+
- [ ] Form submitted in Dutch and in English; both rows appear in Supabase and both emails arrive
- [ ] Form errors show in the right language; going back keeps entered data
- [ ] Every nav and footer link works in both languages
- [ ] Tested at 360, 390, 768, 1024, 1440 px; no horizontal scroll anywhere
- [ ] Every page checked in light and dark mode (system setting); logo, photos and form readable in both
- [ ] Tested on a real phone over mobile data
- [ ] Mobile menu opens, closes, traps focus; whole form usable by keyboard
- [ ] Favicon shows in the browser tab; OG preview looks right when the link is pasted in a chat
- [ ] No console errors; no lorem ipsum; no leftover boilerplate files
- [ ] Dutch copy proofread a second time
- [ ] `.env.local` not in the repo; `.env.example` present
- [ ] Repo public (or shared with Marstark)

## README

- [ ] Live link and a screenshot at the top
- [ ] Stack and why each piece was chosen
- [ ] Brand: logo preview, hex codes with roles, font names and licence
- [ ] Pages and the reasoning, including the German company / Dutch site decision
- [ ] How AI was used and how generic output was avoided
- [ ] How to run locally, env variables needed
- [ ] Photo credits
- [ ] What you would build next with more time (valuation calculator, GTM/GA4, CRM sync, WhatsApp)

## Submission email

- [ ] Reply to Tamzid Molla's brief email, in the same thread
- [ ] Line 1: live HTTPS link
- [ ] Line 2: Git repository link
- [ ] Attach `logo.svg`, `logo-mark.svg`, `favicon.svg`, `favicon.ico`
- [ ] Colour hex codes and font names in the body
- [ ] 4–6 lines total, plain and professional
- [ ] Sent at least 1 hour before the deadline

Email draft:

```
Hi Tamzid,

Here is my Huurbaken build for the 24-hour challenge.

Live site: https://...
Repository: https://github.com/...

Brand: logo files attached (SVG + favicon), also in /brand in the repo.
Colours: Huur green #0A6B50, Mint #E8F3EE, Ink #121A17, Slate #3D4743, Beacon amber #F2B33D, White #FFFFFF.
Fonts: Schibsted Grotesk (headings) and Hanken Grotesk (body), both open source, with a system-ui fallback.

The README explains the structure, stack and how I used AI.

Best,
[Your name]
```

## After submitting

- [ ] No more commits or deploys to the submitted version
- [ ] Keep Vercel, Supabase and Resend projects active (don't let free tiers pause)
- [ ] Write down every design and tech decision with its reason, for the interview
- [ ] Be ready to walk through the code and the form flow live
- [ ] Prepare an honest description of your AI workflow and where you rewrote AI output
- [ ] List 3 things you would improve, to show self-review
