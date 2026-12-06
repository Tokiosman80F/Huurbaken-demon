// Static desktop prototype of the Huurbaken site: plain HTML + Tailwind (CDN), no interaction.
// Copy comes from messages/en.json so the prototype never drifts from the real site.
// usage: node prototype/build.mjs   -> writes prototype/*.html (open index.html in a browser)
import { readFileSync, writeFileSync } from "node:fs";
import { sceneLabels, scenes, sceneSvg } from "./hero-scenes.mjs";

const root = new URL("../", import.meta.url);
const m = JSON.parse(readFileSync(new URL("messages/en.json", root), "utf8"));
const iconSrc = readFileSync(new URL("node_modules/@lineiconshq/free-icons/dist/index.js", root), "utf8");

// ---------- helpers ----------
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// Each star is a core dot; with glow > 0 it gets a soft halo (second shadow, same spot, blurred).
const starField = (n, glow = 0) =>
  Array.from({ length: n }, () => {
    const x = Math.round(rand() * 1600), y = Math.round(rand() * 900), a = (0.45 + rand() * 0.55).toFixed(2);
    const core = `${x}px ${y}px 0 0 rgb(237 243 240 / ${a})`;
    return glow ? `${core}, ${x}px ${y}px ${glow * 4}px ${glow}px rgb(170 240 210 / 0.75)` : core;
  }).join(", ");
const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const tel = (p) => `tel:${p.replace(/\s/g, "")}`;
const img = (name) => `../public/images/${name}.webp`;
const sanne = m.ContactPerson;
const phone = m.Footer.contact.phone;

// Real Lineicons (outlined) pulled from the installed package.
const icon = (name, cls = "size-6") => {
  const hit = iconSrc.match(new RegExp(`name:"${name}",svg:'([^']+)'`));
  if (!hit) throw new Error(`icon not found: ${name}`);
  const body = hit[1].replaceAll("{color}", "currentColor").replaceAll("{strokeWidth}", "1.5").replaceAll("//>", "/>");
  return `<svg viewBox="0 0 24 24" fill="none" class="${cls} shrink-0" aria-hidden="true">${body}</svg>`;
};

const container = (inner, cls = "") => `<div class="mx-auto w-full max-w-[1248px] px-6 ${cls}">${inner}</div>`;
const section = (inner, { tone = "", cls = "", id = "" } = {}) =>
  `<section ${id ? `id="${id}"` : ""} class="py-[120px] ${tone === "muted" ? "bg-muted" : ""} ${cls}">${container(inner)}</section>`;
const eyebrow = (s) => `<p class="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">${s}</p>`;
const h2 = (s, cls = "") => `<h2 class="font-heading text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-heading ${cls}">${s}</h2>`;
const intro = (s, cls = "") => `<p class="mt-5 max-w-[640px] text-[20px] leading-[1.55] ${cls}">${s}</p>`;
const header = (eb, title, body) => `<div class="max-w-[720px]">${eb ? eyebrow(eb) : ""}${h2(title)}${body ? intro(body) : ""}</div>`;
const arrowLink = (href, s) =>
  `<a href="${href}" class="inline-flex items-center gap-2 font-medium text-primary hover:underline underline-offset-4">${s}${icon("ArrowRightOutlined", "size-5")}</a>`;
const btn = (href, s, cls = "") =>
  `<a href="${href}" class="inline-flex h-14 items-center justify-center gap-2 rounded-control bg-brand-grad px-7 text-[17px] font-medium text-white ${cls}">${s}</a>`;
// Dark ink button: for green or busy backgrounds, so it never blends in with the brand green.
const btnDark = (href, s, cls = "") =>
  `<a href="${href}" class="group inline-flex h-14 items-center gap-4 rounded-full bg-heading py-2 pr-2 pl-7 text-[17px] font-medium text-background hover:opacity-90 ${cls}">${s}<span class="flex size-10 items-center justify-center rounded-full bg-background text-heading transition-transform group-hover:translate-x-0.5">${icon("ArrowRightOutlined", "size-5")}</span></a>`;
const btnSecondary = (href, s, cls = "") =>
  `<a href="${href}" class="inline-flex h-14 items-center justify-center gap-2 rounded-control border border-border bg-background px-7 text-[17px] font-medium text-heading hover:bg-muted ${cls}">${s}</a>`;
const avatar = (initials, cls = "size-14 text-[20px]") =>
  `<span class="flex ${cls} shrink-0 items-center justify-center rounded-full bg-primary font-heading font-semibold text-white">${initials}</span>`;
const note = (s, cls = "") => `<p class="text-sm font-medium text-muted-foreground ${cls}">${s}</p>`;
// Prototype-only annotation, visibly not part of the design.
const annotation = (s) =>
  `<p class="mb-6 inline-flex rounded-full border border-dashed border-muted-foreground/50 px-4 py-1.5 text-sm text-muted-foreground">Prototype · ${s}</p>`;

// ---------- shared parts ----------
const nav = [
  ["how-it-works.html", m.Header.nav.howItWorks],
  ["what-we-buy.html", m.Header.nav.whatWeBuy],
  ["about-us.html", m.Header.nav.about],
  ["faq.html", m.Header.nav.faq],
];

const siteHeader = (active) => `
<header class="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
  ${container(`
  <div class="flex h-[72px] items-center gap-10">
    <a href="index.html" aria-label="${m.Header.homeLabel}"><picture><source media="(prefers-color-scheme: dark)" srcset="../brand/logo-light.svg"><img src="../brand/logo.svg" alt="Huurbaken" class="h-6 w-auto"></picture></a>
    <nav aria-label="${m.Header.navLabel}">
      <ul class="flex items-center gap-7 font-medium text-heading">
        ${nav.map(([href, s]) => `<li><a href="${href}" class="${href === active ? "text-primary" : "hover:text-primary"}">${s}</a></li>`).join("")}
      </ul>
    </nav>
    <div class="ml-auto flex items-center gap-5">
      <a href="${tel(phone)}" class="flex items-center gap-2 font-medium tabular-nums text-heading hover:text-primary">${icon("Telephone1Outlined", "size-5 text-primary")}${phone}</a>
      ${langSwitch()}
      <a href="request-an-offer.html" class="inline-flex h-11 items-center rounded-full bg-brand-grad px-6 font-medium text-white">${m.Header.cta}</a>
    </div>
  </div>`)}
</header>`;

function langSwitch() {
  return `<div class="flex items-center text-[15px] uppercase" aria-label="${m.LanguageSwitch.label}">
    <span class="px-1.5 text-muted-foreground hover:text-primary" title="${m.LanguageSwitch.nl}">nl</span>
    <span class="text-border">/</span>
    <span class="px-1.5 font-semibold text-heading" title="${m.LanguageSwitch.en}">en</span>
  </div>`;
}

const f = m.Footer;
const footerCol = (title, links) => `
  <div>
    <p class="mb-5 font-heading text-[15px] font-semibold text-heading">${title}</p>
    <ul class="grid gap-3 text-[15px]">${links.map(([href, s]) => `<li><a href="${href}" class="hover:text-primary">${s}</a></li>`).join("")}</ul>
  </div>`;

const siteFooter = `
<footer class="border-t border-border bg-muted pb-10">
  <div class="sky relative isolate overflow-hidden py-28 text-center">
    <span aria-hidden="true" class="stars"></span>
    ${container(`
    <h2 class="font-heading text-[72px] font-semibold leading-[1.02] tracking-[-0.03em] text-heading">${f.sky.title}<br><span class="font-medium italic text-primary">${f.sky.accent}</span></h2>
    <p class="mx-auto mt-6 max-w-[560px] text-[18px]">${f.sky.body}</p>
    <div class="mt-10 flex justify-center gap-3">
      <a href="request-an-offer.html" class="inline-flex h-12 items-center rounded-full bg-heading px-7 font-medium text-background hover:opacity-90">${f.sky.primary}</a>
      <a href="${tel(f.contact.phone)}" class="inline-flex h-12 items-center rounded-full border border-heading/25 px-7 font-medium text-heading hover:border-heading/60">${f.sky.secondary}</a>
    </div>`)}
  </div>
  <div class="border-t border-border pt-20"></div>
  ${container(`
  <div class="grid grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr] gap-10">
    <div>
      <picture><source media="(prefers-color-scheme: dark)" srcset="../brand/logo-light.svg"><img src="../brand/logo.svg" alt="Huurbaken" class="h-6 w-auto"></picture>
      <p class="mt-5 max-w-[280px] text-[15px]">${f.tagline}</p>
      <div class="mt-6 -ml-1.5">${langSwitch()}</div>
    </div>
    ${footerCol(f.columns.company, [["how-it-works.html", f.links.howItWorks], ["what-we-buy.html", f.links.whatWeBuy], ["about-us.html", f.links.about]])}
    ${footerCol(f.columns.help, [["faq.html", f.links.faq], ["request-an-offer.html", f.links.requestOffer]])}
    ${footerCol(f.columns.legal, [["impressum.html", f.links.impressum], ["privacy.html", f.links.privacy]])}
    <div>
      <p class="mb-5 font-heading text-[15px] font-semibold text-heading">${f.contact.title}</p>
      <address class="grid gap-1 text-[15px] not-italic">
        <span>${f.contact.street}</span><span>${f.contact.city}</span>
        <a href="${tel(f.contact.phone)}" class="mt-3 font-medium tabular-nums text-heading hover:text-primary">${f.contact.phone}</a>
        <a href="mailto:${f.contact.email}" class="font-medium text-heading hover:text-primary">${f.contact.email}</a>
        <span class="mt-3 text-sm text-muted-foreground">${f.contact.hours}<br>${f.contact.languages}</span>
      </address>
    </div>
  </div>
  <div class="mt-16 flex items-center justify-between gap-10 border-t border-border pt-8 text-sm text-muted-foreground">
    <p>${fill(f.copyright, { year: 2026 })}</p>
    <p class="max-w-[640px] text-right">${f.fictional}</p>
  </div>`)}
</footer>`;

const page = (file, title, body, active = "") => {
  writeFileSync(
    new URL(file, import.meta.url),
    `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1440">
<title>${title}</title>
<link rel="icon" href="../brand/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Schibsted+Grotesk:wght@500;600&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<style type="text/tailwindcss">
  .glass { box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.55), inset 0 -1px 0 rgb(255 255 255 / 0.12); }
  @media (prefers-color-scheme: dark) { .glass { border-color: rgb(255 255 255 / 0.14); box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.16); } }
  /* Dark mode follows the system setting: same tokens, night values (CLAUDE.md). */
  @media (prefers-color-scheme: dark) {
    :root {
      --color-background: #0e1512; --color-foreground: #b8c4be; --color-heading: #edf3f0;
      --color-primary: #4cc79b; --color-primary-hover: #72d6b1; --color-accent: #173027;
      --color-muted: #151e1a; --color-muted-foreground: #8e9b95; --color-border: #27322d;
      --color-destructive: #f0806b; color-scheme: dark;
    }
    .hero-lines { background-image: repeating-linear-gradient(90deg, rgb(237 243 240 / 0.05) 0 1px, transparent 1px 9px) !important; }
  }
  /* Stars: only at night. Two layers, the bigger one twinkles. */
  .stars, .stars::before, .stars::after { position: absolute; top: 0; left: 0; width: 1px; height: 1px; border-radius: 50%; background: transparent; display: none; }
  .stars { box-shadow: ${starField(70)}; }
  .stars::after { content: ""; width: 2px; height: 2px; box-shadow: ${starField(18, 2)}; animation: twinkle 4s ease-in-out infinite alternate; }
  .stars::before { content: ""; width: 4px; height: 4px; box-shadow: ${starField(6, 4)}; animation: twinkle 6s ease-in-out -2s infinite alternate; }
  @keyframes twinkle { from { opacity: 0.35; } to { opacity: 1; } }
  .sky { background: var(--color-muted); }
  @media (prefers-color-scheme: dark) {
    .stars, .stars::before, .stars::after { display: block; }
    .hero-night { background: linear-gradient(180deg, #08130f 0%, #0e1512 70%); }
    .sky { background: linear-gradient(180deg, #08130f 0%, #0d2219 55%, #163a2c 100%); }
  }
  @media (prefers-reduced-motion: reduce) { .stars::before, .stars::after { animation: none; } }
  /* Hero background: fine vertical lines that fade out downwards, drifting slower than the page (parallax). */
  .hero-lines {
    background-image: repeating-linear-gradient(90deg, rgb(18 26 23 / 0.07) 0 1px, transparent 1px 9px);
    mask-image: linear-gradient(180deg, #000 0%, rgb(0 0 0 / 0.6) 45%, transparent 85%);
    animation: hero-parallax linear both;
    animation-timeline: scroll(root);
    animation-range: 0 1000px;
  }
  @keyframes hero-parallax { to { transform: translateY(380px); } }
  @media (prefers-reduced-motion: reduce) { .hero-lines { animation: none; } }
  /* Brand gradient: three greens, top to bottom (tiles, buttons, closing CTA). */
  .bg-brand-grad { background-image: linear-gradient(180deg, #12886A 0%, #0A6B50 55%, #064534 100%); }
  a.bg-brand-grad:hover { filter: brightness(1.08); }
  @theme {
    --color-background: #ffffff;
    --color-foreground: #3d4743;
    --color-heading: #121a17;
    --color-primary: #0a6b50;
    --color-primary-hover: #08563f;
    --color-accent: #e8f3ee;
    --color-muted: #f5f7f6;
    --color-muted-foreground: #646c68;
    --color-highlight: #f2b33d;
    --color-destructive: #b3412e;
    --color-border: #e3e8e5;
    --font-heading: "Schibsted Grotesk", system-ui, sans-serif;
    --font-sans: "Hanken Grotesk", system-ui, sans-serif;
    --radius-control: 12px;
    --radius-card: 20px;
  }
  body { background: var(--color-background); color: var(--color-foreground); font-family: var(--font-sans); font-size: 17px; line-height: 1.6; -webkit-font-smoothing: antialiased; }
  .hero-scene { opacity: 0; transform-origin: 50% 95%; animation: hb-scene 18s infinite; }
  .hero-scene:nth-child(2), .hero-label:nth-child(2), .hero-label:nth-child(2) .hero-progress { animation-delay: 6s; }
  .hero-scene:nth-child(3), .hero-label:nth-child(3), .hero-label:nth-child(3) .hero-progress { animation-delay: 12s; }
  @keyframes hb-scene { 0% { opacity: 0; transform: scale(1); } 3% { opacity: 1; } 33.3% { opacity: 1; } 36.3% { opacity: 0; transform: scale(1.025); } 100% { opacity: 0; } }
  .hero-label { color: var(--color-muted-foreground); animation: hb-label 18s infinite; }
  @keyframes hb-label { 0%, 33.2% { color: var(--color-heading); } 33.3%, 100% { color: var(--color-muted-foreground); } }
  .hero-progress { transform: scaleX(0); transform-origin: left; animation: hb-progress 18s linear infinite; }
  @keyframes hb-progress { 0% { transform: scaleX(0); } 33.3% { transform: scaleX(1); } 33.31%, 100% { transform: scaleX(0); } }
  @media (prefers-reduced-motion: reduce) {
    .hero-scene, .hero-label, .hero-progress { animation: none; }
    .hero-scene:first-child { opacity: 1; }
    .hero-label:first-child { color: var(--color-heading); }
  }
  /* How it works: 4 steps x 5 s */
  .hiw-visual { opacity: 0; transform: translateY(12px); animation: hiw-visual 20s infinite; }
  .hiw-desc { grid-template-rows: 0fr; opacity: 0; animation: hiw-desc 20s infinite; }
  .hiw-progress { transform: scaleX(0); transform-origin: left; animation: hiw-progress 20s linear infinite; }
  .hiw-visual:nth-child(2), .hiw-step:nth-child(2) .hiw-desc, .hiw-step:nth-child(2) .hiw-progress { animation-delay: 5s; }
  .hiw-visual:nth-child(3), .hiw-step:nth-child(3) .hiw-desc, .hiw-step:nth-child(3) .hiw-progress { animation-delay: 10s; }
  .hiw-visual:nth-child(4), .hiw-step:nth-child(4) .hiw-desc, .hiw-step:nth-child(4) .hiw-progress { animation-delay: 15s; }
  @keyframes hiw-visual { 0% { opacity: 0; transform: translateY(12px); } 3%, 22% { opacity: 1; transform: none; } 25%, 100% { opacity: 0; transform: translateY(-8px); } }
  @keyframes hiw-desc { 0% { grid-template-rows: 0fr; opacity: 0; } 3%, 22% { grid-template-rows: 1fr; opacity: 1; } 25%, 100% { grid-template-rows: 0fr; opacity: 0; } }
  @keyframes hiw-progress { 0% { transform: scaleX(0); } 25% { transform: scaleX(1); } 25.01%, 100% { transform: scaleX(0); } }
  @media (prefers-reduced-motion: reduce) {
    .hiw-visual, .hiw-desc, .hiw-progress { animation: none; }
    .hiw-visual:first-child { opacity: 1; transform: none; }
    .hiw-desc { grid-template-rows: 1fr; opacity: 1; }
  }
</style>
</head>
<body>
${siteHeader(active)}
<main>
${body}
</main>
${siteFooter}
</body>
</html>
`,
  );
  console.log("wrote", file);
};

// ---------- reusable blocks ----------
const reassurance = (dark = false) =>
  `<ul class="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium ${dark ? "text-white/80" : "text-muted-foreground"}">
    ${m.OfferStart.reassurance.split(" · ").map((s) => `<li class="flex items-center gap-2">${icon("CheckOutlined", `size-4 ${dark ? "text-white" : "text-primary"}`)}${s}</li>`).join("")}
  </ul>`;

const offerStart = (dark = false) => `
  <form action="request-an-offer.html" class="flex w-full max-w-[620px] items-stretch rounded-[16px] border border-border bg-background p-2">
    <label class="flex flex-1 flex-col justify-center px-4">
      <span class="text-[13px] font-medium text-muted-foreground">${m.OfferStart.postcodeLabel}</span>
      <input placeholder="${m.OfferStart.postcodePlaceholder}" inputmode="numeric" class="h-8 bg-transparent text-[17px] text-heading outline-none placeholder:text-muted-foreground/70">
    </label>
    <span class="my-2 w-px bg-border"></span>
    <label class="relative flex flex-1 flex-col justify-center px-4">
      <span class="text-[13px] font-medium text-muted-foreground">${m.OfferStart.typeLabel}</span>
      <span class="flex h-8 items-center justify-between text-[17px] text-muted-foreground/90">${m.OfferStart.typePlaceholder}${icon("ChevronDownOutlined", "size-4 text-heading")}</span>
    </label>
    <a href="request-an-offer.html" class="inline-flex items-center gap-2 rounded-control ${dark ? "bg-heading text-background hover:opacity-90" : "bg-brand-grad text-white"} px-6 text-[17px] font-medium">${m.OfferStart.submit}${icon("ArrowRightOutlined", "size-5")}</a>
  </form>`;

const contactCard = (cls = "") => `
  <div class="rounded-card bg-background p-8 ${cls}">
    <div class="flex items-center gap-4">
      ${avatar("SV")}
      <div>
        <p class="font-heading text-[20px] font-medium text-heading">${sanne.name}</p>
        <p class="text-[15px] text-muted-foreground">${sanne.role}</p>
      </div>
    </div>
    <a href="${tel(sanne.phone)}" class="mt-6 flex items-center gap-3 font-medium tabular-nums text-heading hover:text-primary">${icon("Telephone1Outlined", "size-5 text-primary")}${sanne.phone}</a>
    <a href="mailto:${sanne.email}" class="mt-2 flex items-center gap-3 font-medium text-heading hover:text-primary">${icon("Envelope1Outlined", "size-5 text-primary")}${sanne.email}</a>
  </div>`;

const closingCta = () => `
<section class="pb-[120px] pt-0">
  ${container(`
  <div class="grid grid-cols-12 items-center gap-6 rounded-card bg-brand-grad px-16 py-20 text-white">
    <div class="col-span-7">
      <h2 class="font-heading text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">${m.ClosingCta.title}</h2>
      <p class="mt-5 text-[20px] text-white/85">${m.ClosingCta.body}</p>
      <div class="mt-10">${offerStart(true)}</div>
      ${reassurance(true)}
    </div>
    <div class="col-span-4 col-start-9">
      ${contactCard()}
      <p class="mt-4 px-2 text-[15px] text-white/85">${fill(m.ClosingCta.contact, { name: sanne.name, phone: `<a href="${tel(sanne.phone)}" class="font-medium text-white whitespace-nowrap">${sanne.phone}</a>` })}</p>
    </div>
  </div>`)}
</section>`;

// Each question is its own card; the open one shows the answer inside.
const accordion = (keys, openFirst = true) =>
  `<div class="grid gap-2.5">${keys
    .map((k, i) => {
      const it = m.Faq.items[k];
      const open = openFirst && i === 0;
      return `<div class="rounded-[18px] border border-b-2 ${open ? "border-primary/40" : "border-border"} bg-background px-7">
        <div class="flex min-h-[84px] items-center justify-between gap-8 py-5">
          <h3 class="text-[20px] font-medium leading-snug text-heading">${it.q}</h3>
          ${icon(open ? "MinusOutlined" : "PlusOutlined", "size-6 text-primary")}
        </div>
        ${open ? `<p class="-mt-1 max-w-[640px] pb-7">${it.a}</p>` : ""}
      </div>`;
    })
    .join("")}</div>`;

// Last card in the list: your own question, by email.
const askCard = () =>
  `<a href="mailto:${m.Footer.contact.email}?subject=${encodeURIComponent(m.Faq.ask.emailSubject)}" class="mt-2.5 flex min-h-[84px] items-center justify-between gap-8 rounded-[18px] border border-b-2 border-border bg-background px-7 py-5 hover:border-primary/40">
    <span class="text-[20px] font-medium text-muted-foreground">${m.Faq.ask.title}</span>
    ${icon("ArrowRightOutlined", "size-6 text-primary")}
  </a>`;

const situations = [
  ["apartment", "buy-apartment"],
  ["building", "buy-building"],
  ["mixedUse", "buy-mixed-use"],
  ["inherited", "buy-inherited"],
  ["arrears", "buy-arrears"],
  ["renovation", "buy-renovation"],
];
const situationCards = () => {
  const span = { apartment: "col-span-2 row-span-2", building: "col-span-2", mixedUse: "", inherited: "", arrears: "", renovation: "col-span-2" };
  const tile = ([k, file]) => {
    const c = m.WhatWeBuy.cards[k];
    const big = k === "apartment";
    return `<article class="group relative overflow-hidden rounded-card ${span[k]}">
      <img src="${img(file)}" alt="" class="absolute inset-0 size-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-t from-[rgb(18_26_23/0.82)] via-[rgb(18_26_23/0.25)] to-transparent"></div>
      <div class="absolute inset-x-0 bottom-0 p-6 ${big ? "p-8" : ""} text-white">
        <h3 class="font-heading ${big ? "text-[30px]" : "text-[22px]"} font-medium leading-tight">${c.title}</h3>
        <p class="mt-2 ${big ? "max-w-[420px] text-[17px]" : "text-[15px]"} leading-snug text-white/85">${c.body}</p>
      </div>
    </article>`;
  };
  return `<div class="mt-16 grid auto-rows-[260px] grid-cols-4 gap-4">
    ${situations.map(tile).join("")}
    <a href="request-an-offer.html" class="flex flex-col justify-between rounded-card bg-brand-grad p-6 text-white">
      ${icon("Buildings1Outlined", "size-8")}
      <span><span class="block font-heading text-[22px] font-medium leading-tight">${m.Header.cta}</span>
      <span class="mt-3 inline-flex items-center gap-2 text-[15px] text-white/85">${m.WhatWeBuy.more}${icon("ArrowRightOutlined", "size-4")}</span></span>
    </a>
  </div>`;
};

const pageHero = (title, lead, extra = "") => `
<section class="pt-24 pb-20">
  ${container(`
  <div class="max-w-[820px]">
    <h1 class="font-heading text-[64px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${title}</h1>
    <p class="mt-6 max-w-[680px] text-[20px] leading-[1.55]">${lead}</p>
  </div>${extra}`)}
</section>`;

// ---------- homepage ----------
const reassuranceChips = () =>
  `<ul class="mt-4 flex flex-wrap justify-center gap-2">
    ${m.OfferStart.reassurance.split(" · ").map((t) => `<li class="flex items-center gap-2 rounded-full border border-border bg-background/75 px-4 py-2 text-sm font-medium text-heading backdrop-blur-sm">${icon("CheckOutlined", "size-4 text-primary")}${t}</li>`).join("")}
  </ul>`;

// Centred hero; below it three cutaway scenes crossfade like a short looping video.
const hero = `
<section class="hero-night relative isolate overflow-hidden pt-12 pb-[96px]">
  <span aria-hidden="true" class="stars -z-10"></span>
  <div aria-hidden="true" class="hero-lines pointer-events-none absolute inset-x-0 -top-[120px] -z-10 h-[1100px]"></div>
  ${container(`
  <div class="mx-auto max-w-[880px] text-center">
    <h1 class="font-heading text-[64px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${m.Hero.title}</h1>
    <p class="mx-auto mt-5 max-w-[640px] text-[20px] leading-[1.55]">${m.Hero.lead}</p>
    <div class="mt-8 flex justify-center">${offerStart()}</div>
    ${reassuranceChips()}
  </div>
  <figure class="mt-4">
    <div class="relative aspect-[1200/480] w-full" role="img" aria-label="${m.Hero.imageAlt}">
      ${scenes.map((sc) => sceneSvg(sc, `class="hero-scene absolute inset-0 h-full w-full" aria-hidden="true" focusable="false"`)).join("")}
    </div>
    <figcaption class="mt-4 flex justify-center gap-10">
      ${sceneLabels.map((k) => `<span class="hero-label flex flex-col items-center gap-3 text-sm font-medium"><span class="relative block h-[3px] w-24 overflow-hidden rounded-full bg-border"><span class="hero-progress absolute inset-0 rounded-full bg-primary"></span></span>${m.PropertyTypes[k]}</span>`).join("")}
    </figcaption>
  </figure>`)}
</section>`;

// Owner stories: a wide video card first, then photo cards; the row runs off the right edge like a slider.
const pr = m.Proof;
const storyMedia = { q2: "buy-arrears", q3: "hero-building", q4: "buy-inherited" };
const storyCard = (key, q) => {
  const wide = key === "q1";
  const media = wide
    ? `<div class="relative h-[330px] overflow-hidden rounded-card bg-heading">
        <video class="size-full object-cover" src="../public/videos/owner-notary.mp4" poster="../public/videos/owner-notary.webp" autoplay muted loop playsinline aria-hidden="true"></video>
        <p class="absolute bottom-4 left-4 rounded-control bg-heading/70 px-4 py-2 text-[15px] font-medium text-white backdrop-blur">${pr.videoCaption}</p>
      </div>`
    : `<img src="${img(storyMedia[key])}" alt="" class="h-[330px] w-full rounded-card object-cover">`;
  return `<figure class="flex shrink-0 flex-col ${wide ? "w-[588px]" : "w-[290px]"}">
    ${media}
    <blockquote class="mt-5 flex-1 text-[17px] leading-[1.5] text-heading">“${q.text}”</blockquote>
    <figcaption class="mt-6 border-t border-border pt-5">
      <p class="font-medium text-heading">${q.name}</p>
      <p class="text-muted-foreground">${q.place}</p>
    </figcaption>
  </figure>`;
};
const arrowBtn = (label, name, disabled) =>
  `<span role="button" aria-label="${label}" ${disabled ? 'aria-disabled="true"' : ""} class="flex size-12 items-center justify-center rounded-control ${disabled ? "bg-border/40 text-muted-foreground/60" : "bg-border/70 text-heading hover:bg-border"}">${icon(name, "size-5")}</span>`;

const proof = `
<section class="overflow-x-hidden bg-muted py-[120px]">
  ${container(`
  <div class="flex items-end justify-between gap-10">
    <h2 class="max-w-[640px] font-heading text-[52px] font-semibold leading-[1.05] tracking-[-0.025em] text-heading">${pr.title}</h2>
    <div class="flex gap-2">${arrowBtn(pr.previous, "ArrowLeftOutlined", true)}${arrowBtn(pr.next, "ArrowRightOutlined", false)}</div>
  </div>
  <div class="mt-14 mr-[calc(50%-50vw)] flex gap-7">
    ${Object.entries(pr.quotes).map(([k, q]) => storyCard(k, q)).join("")}
  </div>
  ${note(pr.note, "mt-8")}`)}
</section>`;

// How it works: photo card with glass "app" cards that change per step; the steps on the right
// open one at a time with a progress line, like an autoplaying walkthrough (CSS only).
const sv = m.Steps.visual;
const stepIcons = ["FilePencilOutlined", "EuroOutlined", "Home2Outlined", "StampOutlined"];
// Apple-style glass: low-opacity tint of the page colour (so text works in light and dark),
// heavy blur + saturation, a thin bright edge and a soft top highlight.
const glass = "glass rounded-[18px] border border-white/45 bg-background/45 backdrop-blur-2xl backdrop-saturate-[1.8]";
const checkRow = (t) => `<li class="flex items-center gap-3"><span class="flex size-[18px] items-center justify-center rounded-[5px] bg-primary text-white">${icon("CheckOutlined", "size-3")}</span>${t}</li>`;
const stepVisuals = [
  `<div class="${glass} flex items-center gap-3 px-5 py-4 text-heading">${icon("MapMarker1Outlined", "size-5 text-primary")}${sv.s1.place}</div>
   <ul class="${glass} mt-3 grid gap-3 px-5 py-5 text-[15px] text-heading">${Object.values(sv.s1.items).map(checkRow).join("")}</ul>`,
  `<div class="${glass} px-6 py-6"><p class="text-sm font-semibold text-primary">${sv.s2.label}</p>
   <p class="mt-1 font-heading text-[48px] font-semibold leading-none tracking-[-0.02em] text-heading">${sv.s2.value}</p>
   <p class="mt-3 text-[15px]">${sv.s2.note}</p></div>`,
  `<div class="${glass} flex items-center gap-4 px-5 py-5"><span class="flex size-12 items-center justify-center rounded-control bg-accent text-primary">${icon("CalendarDaysOutlined")}</span>
   <div><p class="font-medium text-heading">${sv.s3.title}</p><p class="text-[15px]">${sv.s3.date}</p></div></div>
   <div class="${glass} mt-3 flex items-center gap-3 px-5 py-4">${avatar("JB", "size-9 text-[14px]")}<p class="text-[15px] text-heading">${sv.s3.person}</p></div>`,
  `<div class="${glass} px-6 py-6"><div class="flex items-center gap-3">${icon("StampOutlined", "size-6 text-primary")}<p class="font-medium text-heading">${sv.s4.title}</p></div>
   <p class="mt-2 font-heading text-[22px] font-medium text-heading">${sv.s4.date}</p>
   <p class="mt-3 flex items-center gap-2 text-[15px]">${icon("CheckOutlined", "size-4 text-primary")}${sv.s4.draft}</p></div>`,
];
const steps = `
<section class="py-[120px]">
  ${container(`
  <div class="grid grid-cols-12 items-start gap-6">
    <div class="relative col-span-6 h-[600px] overflow-hidden rounded-[28px] border border-border">
      <img src="${img("buy-building")}" alt="" class="size-full object-cover">
      <div class="absolute inset-x-8 bottom-8">
        ${stepVisuals.map((v) => `<div class="hiw-visual absolute inset-x-0 bottom-0">${v}</div>`).join("")}
      </div>
    </div>
    <div class="col-span-5 col-start-8 pt-12">
      <h2 class="max-w-[440px] font-heading text-[52px] font-semibold leading-[1.05] tracking-[-0.025em] text-heading">${m.Steps.title}</h2>
      <ol class="mt-10 grid gap-6">
        ${Object.values(m.Steps.items)
          .map(
            (st, i) => `<li class="hiw-step grid grid-cols-[36px_1fr] gap-x-4">
            <span class="flex size-9 items-center justify-center rounded-[10px] bg-border/70 text-heading">${icon(stepIcons[i], "size-[18px]")}</span>
            <div class="relative border-b border-border pt-1 pb-6">
              <h3 class="text-[20px] font-medium leading-snug text-heading">${st.title}</h3>
              <div class="hiw-desc grid"><div class="min-h-0 overflow-hidden"><p class="pt-2 text-[16px] leading-[1.5] text-muted-foreground">${st.body}</p></div></div>
              <span class="hiw-progress absolute -bottom-px left-0 h-[2px] w-full bg-primary"></span>
            </div>
          </li>`,
          )
          .join("")}
      </ol>
      <div class="mt-8">${arrowLink("how-it-works.html", m.Steps.more)}</div>
    </div>
  </div>`)}
</section>`;

// Time to sale: two columns where each phase is a block sized by its duration (12 px per week).
// Solid = shortest estimate, striped tail = how much longer it can take. Estimate, labelled as such.
const tl = m.Timeline;
const PX = 12;
const weeks = {
  huurbaken: { estimate: [0.4, 0.4], visit: [1, 2], draft: [2, 2], payment: [3, 6] },
  agent: { prepare: [2, 4], market: [9, 26], finance: [3, 6], payment: [4, 8] },
};
const stripes = (c) => `bg-[repeating-linear-gradient(135deg,transparent_0_7px,${c}_7px_8px)]`;
// Fluent Emoji stickers (MIT, credited in docs/photo-credits.md).
const sticker = (name, pos, tilt) => `<span aria-hidden="true" class="absolute ${pos} grid size-10 place-items-center rounded-[10px] border border-b-2 border-border bg-background" style="transform:rotate(${tilt}deg)">
    <img src="../public/stickers/${name}.svg" alt="" class="size-7"></span>`;
const phaseBlock = (text, [min, max], ours, stickers = "") => {
  const [label, dur] = text.split(": ");
  return `<div class="relative rounded-[12px] ${ours ? "bg-accent" : "bg-border/70"}">
    <div class="flex items-start justify-between gap-3 px-4 py-3.5" style="min-height:${Math.max(60, min * PX)}px">
      <span class="text-[15px] font-medium leading-snug ${ours ? "text-primary" : "text-foreground"}">${label}</span>
      <span class="shrink-0 pt-0.5 text-[13px] ${ours ? "text-primary" : "text-muted-foreground"}">${dur}</span>
    </div>
    ${max > min ? `<div class="rounded-b-[12px] ${stripes(ours ? "rgb(10_107_80/0.14)" : "rgb(100_108_104/0.18)")}" style="height:${(max - min) * PX}px"></div>` : ""}
    ${stickers}
  </div>`;
};
const paidCard = (total, stickers) => `<div class="relative rounded-[12px] border border-b-2 border-border bg-background px-4 py-3.5">
    <p class="font-medium text-heading">${tl.paid}</p><p class="text-[13px] text-muted-foreground">${total}</p>${stickers}</div>`;
const column = (side, key, header) => {
  const ours = key === "huurbaken";
  return `<div class="border-l border-border px-3 ${ours ? "" : "border-r"}">
    <div class="flex h-14 items-center px-1">${header}</div>
    <div class="grid gap-2">
      ${Object.entries(side.phases).map(([k, t]) => phaseBlock(t, weeks[key][k], ours, ours && k === "estimate" ? sticker("offer-page", "-top-3 left-32", 6) : "")).join("")}
      ${paidCard(side.total, ours ? sticker("key", "-top-5 right-14", -8) + sticker("euro-banknote", "-top-4 right-3", 7) : sticker("money-bag", "-top-4 right-3", -6))}
    </div>
    ${ours ? `<div class="mt-6 flex items-center gap-3 px-1 text-[13px] text-muted-foreground"><span class="h-px flex-1 bg-border"></span><span class="max-w-[200px] text-center">${side.after}</span><span class="h-px flex-1 bg-border"></span></div>` : ""}
  </div>`;
};
const timeline = `
<section class="overflow-hidden bg-muted py-[120px]">
  ${container(`
  <div class="grid grid-cols-12 gap-6">
    <div class="relative col-span-5 pt-24">
      <p class="font-heading text-[20px] font-medium text-muted-foreground">${tl.eyebrow}</p>
      <h2 class="mt-2 font-heading text-[56px] font-semibold leading-[1.02] tracking-[-0.025em] text-heading">${tl.title}</h2>
      <p class="mt-5 max-w-[420px] text-[17px] text-foreground">${tl.intro}</p>
      ${btnDark("request-an-offer.html", m.OfferStart.submit, "mt-8")}
      <figure class="absolute top-[480px] left-[90px] w-[280px] -rotate-[4deg] rounded-[6px] border border-border bg-background p-3 pb-4">
        <img src="${img("buy-apartment")}" alt="" class="aspect-[4/3] w-full rounded-[3px] object-cover">
        <figcaption class="mt-3 px-1 text-[14px] leading-snug text-heading">${tl.photoCaption}</figcaption>
      </figure>
    </div>
    <div class="col-span-7 grid grid-cols-2">
      ${column(tl.huurbaken, "huurbaken", `<picture><source media="(prefers-color-scheme: dark)" srcset="../brand/logo-light.svg"><img src="../brand/logo.svg" alt="${tl.huurbaken.label}" class="h-6 w-auto"></picture><span class="ml-auto rounded-full bg-highlight px-2.5 py-1 text-[12px] font-semibold text-heading">${tl.huurbaken.total}</span>`)}
      ${column(tl.agent, "agent", `<span class="font-heading text-[20px] font-medium text-muted-foreground">${tl.agent.label}</span>`)}
    </div>
  </div>
  ${note(tl.note, "mt-10 max-w-[760px]")}`)}
</section>`;

const tn = m.Tenants;
const tenants = section(`
  <div class="grid grid-cols-12 gap-4">
    <div class="relative col-span-6 row-span-2 flex flex-col overflow-hidden rounded-card bg-brand-grad p-10 text-white">
      <span aria-hidden="true" class="pointer-events-none absolute -right-4 -bottom-10 font-heading text-[220px] font-semibold leading-none tracking-[-0.04em] text-white/[0.07]">§ 566</span>
      <p class="mb-4 text-sm font-semibold tracking-[0.02em] text-white/75">${tn.eyebrow}</p>
      <h2 class="font-heading text-[44px] font-semibold leading-[1.08] tracking-[-0.02em]">${tn.title}</h2>
      <p class="mt-6 max-w-[480px] text-[19px] leading-[1.55] text-white/85">${tn.lead.replace("Kauf bricht nicht Miete", '<span class="font-medium text-white">Kauf bricht nicht Miete</span>')}</p>
      <p class="mt-auto pt-10 text-sm font-medium text-white/70">${tn.dutchNote}</p>
    </div>
    ${Object.values(tn.points)
      .map(
        (p, i) => `<div class="col-span-3 rounded-card ${i === 0 || i === 3 ? "bg-accent" : "bg-muted"} p-7">
        <span class="flex size-11 items-center justify-center rounded-control bg-background text-primary">${icon(["FilePencilOutlined", "Wallet1Outlined", "Envelope1Outlined", "Home2Outlined"][i])}</span>
        <h3 class="mt-8 font-heading text-[20px] font-medium leading-snug text-heading">${p.title}</h3>
        <p class="mt-2 text-[15px] leading-[1.55]">${p.body}</p>
      </div>`,
      )
      .join("")}
    <div class="col-span-12 flex items-start gap-5 rounded-card border border-border p-7">
      ${icon("Shield2CheckOutlined", "size-7 shrink-0 text-primary")}
      <p class="max-w-[900px] text-heading">${tn.exception}</p>
    </div>
  </div>`);

const whatWeBuy = section(
  `
  <div class="flex items-end justify-between gap-10">
    ${header(m.WhatWeBuy.eyebrow, m.WhatWeBuy.title, m.WhatWeBuy.intro)}
    ${arrowLink("what-we-buy.html", m.WhatWeBuy.more)}
  </div>
  ${situationCards()}`,
  { tone: "muted" },
);

const calc = m.Calculation;
const factorIcons = { rent: "EuroOutlined", location: "MapMarker1Outlined", condition: "Hammer1Outlined", tenancy: "UserMultiple4Outlined" };
const exampleRows = Object.entries(calc.example.rows)
  .map(([k, r]) => {
    if (k === "offer")
      return `<div class="mt-2 flex items-baseline justify-between border-t-2 border-heading pt-5">
        <dt class="font-heading text-[22px] font-semibold text-heading">${r.label}</dt>
        <dd class="font-heading text-[44px] font-semibold leading-none tracking-[-0.02em] text-primary tabular-nums">${r.value}</dd></div>`;
    const strong = k === "reference";
    return `<div class="flex items-baseline justify-between gap-6 border-b border-border py-4 ${strong ? "font-medium text-heading" : ""}">
      <dt>${r.label}</dt><dd class="shrink-0 tabular-nums ${strong ? "" : "text-heading"}">${r.value}</dd></div>`;
  })
  .join("");
const calculation = section(`
  ${header(calc.eyebrow, calc.title, calc.intro)}
  <div class="mt-16 grid grid-cols-12 gap-4">
    <div class="col-span-6 grid grid-cols-2 gap-4">
      ${Object.entries(calc.factors)
        .map(
          ([k, fct]) => `<div class="rounded-card border border-border p-7">
          <span class="flex size-11 items-center justify-center rounded-control bg-accent text-primary">${icon(factorIcons[k], "size-6")}</span>
          <h3 class="mt-6 font-heading text-[22px] font-medium text-heading">${fct.title}</h3>
          <p class="mt-2 text-[15px] leading-[1.55]">${fct.body}</p>
        </div>`,
        )
        .join("")}
    </div>
    <div class="col-span-6 rounded-card bg-muted p-10">
      <p class="text-sm font-semibold text-primary">${calc.example.title}</p>
      <h3 class="mt-2 font-heading text-[22px] font-medium text-heading">${calc.example.subtitle}</h3>
      <dl class="mt-6">${exampleRows}</dl>
      <p class="mt-8 text-[15px]">${calc.example.costs}</p>
      ${note(calc.example.note, "mt-3")}
    </div>
    <blockquote class="col-span-12 rounded-card bg-accent px-10 py-9 font-heading text-[26px] font-medium leading-[1.35] tracking-[-0.01em] text-heading">${calc.promise}</blockquote>
  </div>`);

const squareBtn = (href, label, name) =>
  `<a href="${href}" aria-label="${label}" title="${label}" class="flex size-12 items-center justify-center rounded-control bg-border/70 text-heading hover:bg-border">${icon(name, "size-5")}</a>`;

const faqHome = section(
  `
  <div class="mx-auto grid max-w-[1160px] grid-cols-12 gap-6">
    <div class="col-span-5 pr-10">
      <h2 class="font-heading text-[52px] font-semibold leading-[1.05] tracking-[-0.025em] text-heading">${m.Faq.title}</h2>
      <p class="mt-5 max-w-[420px] text-[16px] leading-[1.5] text-muted-foreground">${m.FaqPage.lead}</p>
      <div class="mt-8 flex items-center gap-3">
        <a href="faq.html" class="inline-flex h-12 items-center rounded-control bg-border/70 px-6 font-medium text-heading hover:bg-border">${m.Faq.more}</a>
        ${squareBtn(tel(phone), `${m.Header.callUs}: ${phone}`, "Telephone1Outlined")}
        ${squareBtn(`mailto:${m.Footer.contact.email}`, m.Footer.contact.email, "Envelope1Outlined")}
      </div>
    </div>
    <div class="col-span-7">
      ${accordion(["tenantBuys", "tax", "cost", "sellPart", "changeMind"], false)}
      ${askCard()}
    </div>
  </div>`,
  { tone: "muted" },
);

page("index.html", m.Metadata.home.title, [hero, proof, steps, timeline, tenants, whatWeBuy, calculation, faqHome, `<div class="pt-[120px]"></div>`, closingCta()].join("\n"));

// ---------- how it works ----------
const hp = m.HowItWorksPage;
const docIcons = { leases: "FilePencilOutlined", landRegister: "Notebook1Outlined", energy: "Leaf1Outlined", serviceCharges: "EuroOutlined", division: "Layers1Outlined", minutes: "Comment1TextOutlined" };
page(
  "how-it-works.html",
  m.Metadata.howItWorks.title,
  [
    pageHero(hp.title, hp.lead),
    `<section class="pb-[120px]">${container(
      `<ol>${Object.values(hp.steps)
        .map(
          (s, i) => `<li class="grid grid-cols-12 gap-6 border-t border-border py-12">
          <span class="col-span-1 font-heading text-[44px] font-semibold leading-none text-primary tabular-nums">${i + 1}</span>
          <div class="col-span-3">
            <h2 class="font-heading text-[28px] font-semibold leading-[1.15] tracking-[-0.01em] text-heading">${s.title}</h2>
            <p class="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-heading">${icon("CalendarDaysOutlined", "size-4 text-primary")}${s.duration}</p>
          </div>
          <div class="col-span-4"><p class="text-sm font-semibold text-muted-foreground">${hp.youDo}</p><p class="mt-2 text-heading">${s.youDo}</p></div>
          <div class="col-span-4"><p class="text-sm font-semibold text-muted-foreground">${hp.weDo}</p><p class="mt-2">${s.weDo}</p></div>
        </li>`,
        )
        .join("")}</ol>`,
    )}</section>`,
    section(
      `<div class="grid grid-cols-12 gap-6">
        <div class="col-span-5">${h2(hp.documents.title)}${intro(hp.documents.intro)}</div>
        <ul class="col-span-6 col-start-7 rounded-card border border-border bg-background px-8">
          ${Object.entries(hp.documents.items)
            .map(([k, s]) => `<li class="flex items-center gap-4 border-b border-border py-5 last:border-0">${icon(docIcons[k], "size-6 text-primary")}<span class="text-heading">${s}</span></li>`)
            .join("")}
        </ul>
      </div>`,
      { tone: "muted" },
    ),
    section(`<div class="grid grid-cols-12 gap-6"><div class="col-span-5">${h2(hp.after.title)}</div><p class="col-span-6 col-start-7 text-[20px] leading-[1.55]">${hp.after.body}</p></div>`),
    closingCta(),
  ].join("\n"),
  "how-it-works.html",
);

// ---------- what we buy ----------
const wp = m.WhatWeBuyPage;
const typeIcons = { apartment: "Key1Outlined", house: "Home2Outlined", apartment_building: "Buildings1Outlined", mixed_use: "Layers1Outlined", commercial: "Briefcase1Outlined" };
page(
  "what-we-buy.html",
  m.Metadata.whatWeBuy.title,
  [
    pageHero(wp.title, wp.lead),
    `<section class="pb-[120px]">${container(`
      ${h2(wp.typesTitle, "text-[30px]")}
      <ul class="mt-10 border-t border-border">
        ${Object.entries(wp.types)
          .map(
            ([k, s]) => `<li class="grid grid-cols-12 items-center gap-6 border-b border-border py-7">
            <div class="col-span-4 flex items-center gap-4"><span class="flex size-12 items-center justify-center rounded-control bg-accent text-primary">${icon(typeIcons[k])}</span><h3 class="font-heading text-[22px] font-medium text-heading">${m.PropertyTypes[k]}</h3></div>
            <p class="col-span-7 col-start-6">${s}</p>
          </li>`,
          )
          .join("")}
      </ul>`)}</section>`,
    section(`${h2(wp.situationsTitle)}${situationCards()}`, { tone: "muted" }),
    section(`<div class="grid grid-cols-12 gap-6">
      <div class="col-span-5">${h2(wp.notTitle)}${intro(wp.notIntro)}</div>
      <ul class="col-span-6 col-start-7 grid gap-4">
        ${Object.values(wp.not)
          .map((s) => `<li class="flex gap-4 rounded-card border border-border p-6">${icon("MinusCircleOutlined", "size-6 text-muted-foreground")}<span class="text-heading">${s}</span></li>`)
          .join("")}
      </ul>
    </div>`),
    closingCta(),
  ].join("\n"),
  "what-we-buy.html",
);

// ---------- about us ----------
const ap = m.AboutPage;
const principleIcons = { writing: "FilePencilOutlined", oneVisit: "Home2Outlined", costs: "Wallet1Outlined", noPressure: "HandShakeOutlined" };
const initials = (n) => n.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("");
page(
  "about-us.html",
  m.Metadata.about.title,
  [
    pageHero(ap.title, ap.lead, `<img src="${img("buy-building")}" alt="" class="mt-16 aspect-[21/8] w-full rounded-card object-cover">`),
    section(`<div class="grid grid-cols-12 gap-6"><div class="col-span-4">${h2(ap.story.title)}</div><div class="col-span-7 col-start-6 grid gap-6 text-[20px] leading-[1.55]"><p>${ap.story.p1}</p><p>${ap.story.p2}</p></div></div>`, { cls: "pt-0" }),
    section(`<div class="grid grid-cols-12 gap-6"><div class="col-span-4">${h2(ap.dutch.title)}</div><p class="col-span-7 col-start-6 text-[20px] leading-[1.55]">${ap.dutch.body}</p></div>`, { tone: "muted" }),
    section(`${h2(ap.principles.title)}
      <div class="mt-14 grid grid-cols-4 gap-6">
        ${Object.entries(ap.principles.items)
          .map(([k, p]) => `<div class="border-t border-border pt-6"><span class="text-primary">${icon(principleIcons[k], "size-8")}</span><h3 class="mt-4 font-heading text-[22px] font-medium text-heading">${p.title}</h3><p class="mt-2">${p.body}</p></div>`)
          .join("")}
      </div>`),
    section(
      `<div class="flex items-end justify-between">${h2(ap.team.title)}${note(ap.team.note)}</div>
      <div class="mt-14 grid grid-cols-3 gap-6">
        ${Object.values(ap.team.members)
          .map(
            (p) => `<article class="rounded-card border border-border bg-background p-8">
            ${avatar(initials(p.name), "size-20 text-[26px]")}
            <h3 class="mt-6 font-heading text-[22px] font-medium text-heading">${p.name}</h3>
            <p class="text-[15px] font-medium text-primary">${p.role}</p>
            <p class="mt-4">${p.body}</p>
          </article>`,
          )
          .join("")}
      </div>`,
      { tone: "muted" },
    ),
    section(`<div class="grid grid-cols-12 gap-6"><div class="col-span-4">${h2(ap.office.title)}</div>
      <div class="col-span-7 col-start-6"><p class="flex gap-3 text-[20px] text-heading">${icon("MapMarker1Outlined", "mt-1 size-6 text-primary")}${ap.office.body}</p>
      <p class="mt-6 flex gap-8 pl-9"><a href="${tel(phone)}" class="font-medium tabular-nums text-heading hover:text-primary">${phone}</a><a href="mailto:${f.contact.email}" class="font-medium text-heading hover:text-primary">${f.contact.email}</a></p></div></div>`),
    closingCta(),
  ].join("\n"),
  "about-us.html",
);

// ---------- FAQ ----------
const groups = {
  process: ["abroad", "documents", "changeMind", "sellPart"],
  price: ["price", "cost", "funds"],
  tenants: ["tenantsLeave", "arrears", "tenantBuys"],
  legal: ["heirs", "tax", "data"],
};
page(
  "faq.html",
  m.Metadata.faq.title,
  [
    pageHero(m.FaqPage.title, m.FaqPage.lead),
    `<section class="pb-[120px]">${container(`<div class="grid grid-cols-12 gap-6">
      <nav class="col-span-3"><ul class="sticky top-28 grid gap-1 border-l border-border">
        ${Object.keys(groups).map((g, i) => `<li><a href="#${g}" class="-ml-px block border-l-2 py-2 pl-5 font-medium ${i === 0 ? "border-primary text-primary" : "border-transparent text-heading hover:text-primary"}">${m.Faq.groups[g]}</a></li>`).join("")}
      </ul></nav>
      <div class="col-span-8 col-start-5 grid gap-16">
        ${Object.entries(groups).map(([g, keys], i) => `<div id="${g}"><h2 class="mb-6 font-heading text-[30px] font-semibold tracking-[-0.01em] text-heading">${m.Faq.groups[g]}</h2>${accordion(keys, i === 0)}</div>`).join("")}
        ${askCard()}
      </div>
    </div>`)}</section>`,
    closingCta(),
  ].join("\n"),
  "faq.html",
);

// ---------- request an offer (all four steps shown, stacked) ----------
const of = m.OfferForm;
const stepKeys = ["type", "location", "situation", "contact"];
const progress = (n) => `
  <div>
    <p class="text-sm font-semibold text-primary">${fill(of.progress, { step: n, total: 4 })}</p>
    <ol class="mt-3 grid grid-cols-4 gap-2">
      ${stepKeys.map((k, i) => `<li><span class="block h-1.5 rounded-full ${i < n ? "bg-primary" : "bg-border"}"></span><span class="mt-2 block text-[13px] font-medium ${i + 1 === n ? "text-heading" : "text-muted-foreground"}">${of.stepNames[k]}</span></li>`).join("")}
    </ol>
  </div>`;
const stepTitle = (t, hint) => `<h2 class="mt-10 font-heading text-[30px] font-semibold tracking-[-0.01em] text-heading">${t}</h2>${hint ? `<p class="mt-2 text-muted-foreground">${hint}</p>` : ""}`;
const field = (label, value, { hint = "", placeholder = "", error = "", cls = "" } = {}) => `
  <label class="grid gap-2 ${cls}">
    <span class="font-medium text-heading">${label}</span>
    <span class="flex h-14 items-center rounded-control border px-4 text-[17px] ${error ? "border-destructive bg-background" : "border-transparent bg-muted"} ${value ? "text-heading" : "text-muted-foreground/80"}">${value || placeholder}</span>
    ${error ? `<span class="flex items-center gap-2 text-[15px] font-medium text-destructive">${icon("QuestionMarkCircleOutlined", "size-4")}${error}</span>` : hint ? `<span class="text-[15px] text-muted-foreground">${hint}</span>` : ""}
  </label>`;
const formButtons = (backDisabled, next, extra = "") => `
  <div class="mt-10 flex items-center justify-between border-t border-border pt-8">
    <span class="inline-flex h-14 items-center gap-2 rounded-control px-5 font-medium ${backDisabled ? "text-muted-foreground/50" : "text-heading"}">${icon("ArrowLeftOutlined", "size-5")}${of.buttons.back}</span>
    <div class="flex items-center gap-4">${extra}<span class="inline-flex h-14 items-center gap-2 rounded-control bg-brand-grad px-7 text-[17px] font-medium text-white">${next}${icon("ArrowRightOutlined", "size-5")}</span></div>
  </div>`;
const card = (inner) => `<div class="rounded-card border border-border bg-background p-10">${inner}</div>`;
const typeOrder = ["apartment", "house", "apartment_building", "mixed_use", "commercial"];

const step1 = card(`${progress(1)}${stepTitle(of.type.title, of.type.hint)}
  <div role="radiogroup" class="mt-8 grid grid-cols-2 gap-3">
    ${typeOrder
      .map((k) => {
        const on = k === "apartment_building";
        return `<div class="flex items-center gap-4 rounded-card border p-5 ${on ? "border-primary bg-accent" : "border-border"}">
          <span class="flex size-12 items-center justify-center rounded-control ${on ? "bg-primary text-white" : "bg-muted text-primary"}">${icon(typeIcons[k])}</span>
          <span class="flex-1 font-medium text-heading">${m.PropertyTypes[k]}</span>
          <span class="flex size-6 items-center justify-center rounded-full border-2 ${on ? "border-primary" : "border-border"}">${on ? '<span class="size-3 rounded-full bg-primary"></span>' : ""}</span>
        </div>`;
      })
      .join("")}
  </div>
  ${formButtons(true, of.buttons.next)}`);

const step2 = card(`${progress(2)}${stepTitle(of.location.title)}
  <div class="mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
    ${field(of.location.postcode, "47798", { hint: of.location.postcodeHint })}
    ${field(of.location.city, "Krefeld")}
    ${field(of.location.units, "6", { hint: of.location.unitsHint })}
    ${field(of.location.rent, "54000", { hint: of.location.rentHint })}
  </div>
  ${formButtons(false, of.buttons.next)}`);

const checks = ["inherited", "arrears"];
const step3 = card(`${progress(3)}${stepTitle(of.situation.title, of.situation.hint)}
  <div class="mt-8 grid grid-cols-2 gap-3">
    ${Object.entries(of.situation.options)
      .map(([k, s]) => {
        const on = checks.includes(k);
        return `<div class="flex items-center gap-4 rounded-control border px-5 py-4 ${on ? "border-primary bg-accent" : "border-border"}">
          <span class="flex size-6 items-center justify-center rounded-md border-2 ${on ? "border-primary bg-primary text-white" : "border-border"}">${on ? icon("CheckOutlined", "size-4") : ""}</span>
          <span class="font-medium text-heading">${s}</span></div>`;
      })
      .join("")}
  </div>
  ${formButtons(false, of.buttons.next, `<span class="font-medium text-primary">${of.buttons.skip}</span>`)}`);

const c = of.contact;
const step4 = card(`${progress(4)}${stepTitle(c.title)}
  <div class="mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
    ${field(c.name, "Pieter de Graaf")}
    ${field(c.email, "pieter@", { error: of.errors.email })}
    ${field(c.phone, "", { placeholder: "+31 6 12345678", hint: c.phoneHint, cls: "col-span-2 max-w-[calc(50%-12px)]" })}
  </div>
  <fieldset class="mt-8">
    <legend class="font-medium text-heading">${c.contactTime}</legend>
    <div class="mt-3 flex flex-wrap gap-3">
      ${Object.entries(c.contactTimes).map(([k, s]) => `<span class="rounded-full border px-5 py-3 font-medium ${k === "morning" ? "border-primary bg-accent text-heading" : "border-border text-heading"}">${s}</span>`).join("")}
    </div>
  </fieldset>
  <div class="mt-8 flex gap-4 rounded-control bg-muted p-5">
    <span class="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-primary bg-primary text-white">${icon("CheckOutlined", "size-4")}</span>
    <p class="text-[15px] text-heading">${c.consent.replace("<link>", '<a href="privacy.html" class="font-medium text-primary underline underline-offset-4">').replace("</link>", "</a>")}</p>
  </div>
  ${formButtons(false, of.buttons.submit)}`);

const aside = `
  <aside class="col-span-4 grid content-start gap-6">
    <div class="rounded-card bg-accent p-8">
      <h2 class="font-heading text-[22px] font-medium text-heading">${of.aside.title}</h2>
      <div class="mt-5 flex items-center gap-4">${avatar("SV")}<div><p class="font-medium text-heading">${sanne.name}</p><p class="text-sm text-muted-foreground">${m.AboutPage.team.members.sanne.role}</p></div></div>
      <p class="mt-5 text-[15px]">${fill(of.aside.body, { name: sanne.name, phone: `<a href="${tel(sanne.phone)}" class="font-medium text-heading whitespace-nowrap">${sanne.phone}</a>`, email: `<a href="mailto:${sanne.email}" class="font-medium text-heading">${sanne.email}</a>` })}</p>
    </div>
    <ul class="grid gap-3 px-2 text-[15px] font-medium text-heading">
      ${m.OfferStart.reassurance.split(" · ").map((s) => `<li class="flex items-center gap-3">${icon("CheckCircle1Outlined", "size-5 text-primary")}${s}</li>`).join("")}
    </ul>
  </aside>`;

page(
  "request-an-offer.html",
  m.Metadata.requestOffer.title,
  `<section class="bg-muted pt-20 pb-[120px]">${container(`
    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-8">
        <h1 class="font-heading text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${of.title}</h1>
        <p class="mt-5 max-w-[640px] text-[20px]">${of.lead}</p>
        <div class="mt-12">${step1}</div>
      </div>
      ${aside}
    </div>
    <div class="mt-24 grid grid-cols-12 gap-6">
      <div class="col-span-8 grid gap-10">
        <div>${annotation("the next three steps, shown together; on the live site they slide in one at a time. Step 4 shows an error state.")}${step2}</div>
        ${step3}
        ${step4}
      </div>
    </div>`)}</section>`,
);

// ---------- thank you ----------
const ty = m.ThankYou;
page(
  "thank-you.html",
  m.Metadata.thankYou.title,
  `<section class="py-[120px]">${container(`
    <div class="grid grid-cols-12 gap-6">
      <div class="col-span-7">
        <span class="flex size-16 items-center justify-center rounded-full bg-accent text-primary">${icon("CheckCircle1Outlined", "size-8")}</span>
        <h1 class="mt-8 font-heading text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${ty.title}</h1>
        <p class="mt-8 font-heading text-[22px] font-medium text-heading">${ty.lead}</p>
        <ol class="mt-6 grid gap-0 border-t border-border">
          ${Object.values(ty.steps).map((s, i) => `<li class="flex gap-6 border-b border-border py-6"><span class="font-heading text-[22px] font-semibold text-primary tabular-nums">${i + 1}</span><p class="text-[18px] text-heading">${fill(s, { name: sanne.name })}</p></li>`).join("")}
        </ol>
        <div class="mt-10">${btnSecondary("index.html", icon("ArrowLeftOutlined", "size-5") + ty.home)}</div>
      </div>
      <div class="col-span-4 col-start-9 pt-24">${contactCard("border border-border")}</div>
    </div>`)}</section>`,
);

// ---------- privacy ----------
const pv = m.Privacy;
page(
  "privacy.html",
  m.Metadata.privacy.title,
  `<section class="py-24">${container(`
    <div class="max-w-[760px]">
      <h1 class="font-heading text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${pv.title}</h1>
      ${note(pv.updated, "mt-4")}
      <div class="mt-14 grid gap-12">
        ${Object.values(pv.sections).map((s) => `<div><h2 class="font-heading text-[22px] font-medium text-heading">${s.title}</h2><p class="mt-3">${s.body}</p></div>`).join("")}
      </div>
    </div>`)}</section>`,
);

// ---------- impressum ----------
const im = m.Impressum;
page(
  "impressum.html",
  m.Metadata.impressum.title,
  `<section class="py-24">${container(`
    <div class="max-w-[760px]">
      <h1 class="font-heading text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${im.title}</h1>
      ${note(im.intro, "mt-4")}
      <dl class="mt-14 grid gap-3 text-[18px] text-heading">
        <p class="font-heading text-[22px] font-medium">${im.company}</p>
        ${[im.address, im.representedBy, im.register, im.vat, im.contact, im.responsible].map((s) => `<p>${s}</p>`).join("")}
      </dl>
      <p class="mt-12 rounded-card bg-accent p-6 text-heading">${im.fictional}</p>
    </div>`)}</section>`,
);

// ---------- 404 ----------
const nf = m.NotFound;
page(
  "404.html",
  m.Metadata.notFound.title,
  `<section class="py-[160px]">${container(`
    <div class="mx-auto max-w-[640px] text-center">
      <p class="font-heading text-[15px] font-semibold text-primary tabular-nums">404</p>
      <h1 class="mt-4 font-heading text-[56px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading">${nf.title}</h1>
      <p class="mt-5 text-[20px]">${nf.body}</p>
      <div class="mt-10 flex justify-center gap-3">${btn("index.html", nf.home)}${btnSecondary("request-an-offer.html", nf.offer)}</div>
    </div>`)}</section>`,
);
