# Brand identity

Huurbaken should feel clear, open and trustworthy in the spirit of Opendoor's site: a white canvas, dark ink text and one saturated brand colour, Huur green, for every action. The full system (colours, type, components) lives in the Design reference tab.

## Name and idea

*Huur* means rent and *baken* means beacon or landmark in Dutch. The brand idea is **a fixed point for rental property**: something steady an owner can steer by when selling feels complicated. Use it for the logo, not as a slogan.

## Logo

Logo concepts, best first:

1. **Beacon roof**: a simple gable roof whose peak extends upward into a short vertical line, like a marker post. Works at 16 px as a favicon
2. **H-building**: the letter H drawn as two building blocks joined by a floor line, with window rhythm in the uprights
3. **Wordmark only**: "huurbaken" in lowercase, with the k carrying a small beacon notch

Logo rules:

- Draw the mark on a 24 × 24 grid with stroke or fill that holds up at 16 px
- Wordmark in Schibsted Grotesk 600 (outlined to paths in the SVG), lowercase or title case, tracking tightened by about −2%
- Export `logo.svg` (mark + wordmark), `logo-mark.svg`, `logo-light.svg` (for dark backgrounds), `favicon.svg`, `favicon.ico`, `apple-icon.png` (180 × 180)
- Run every SVG through SVGOMG; use `currentColor` where possible so the logo can recolour
- No gradients, no 3D, no house-with-a-key cliché

## Colour palette

| Role | Name | Hex |
| --- | --- | --- |
| Brand / action | Huur green | `#0A6B50` |
| Action hover | Deep green | `#08563F` |
| Brand tint | Mint panel | `#E8F3EE` |
| Canvas | White | `#FFFFFF` |
| Soft surface | Fog | `#F5F7F6` |
| Headlines | Ink | `#121A17` |
| Body text | Slate | `#3D4743` |
| Muted | Stone | `#646C68` |
| Line | Mist | `#E3E8E5` |
| Highlight | Beacon amber | `#F2B33D` |
| Error | Brick | `#B3412E` |

This is the list for `/brand/colors.md` and the submission email. Opendoor's own blue (`#1941DD`) is deliberately not used. Stone was darkened from `#6B7570` to `#646C68` so captions pass WCAG AA on Fog and Mint too.

### Dark mode

The site follows the visitor's system setting. The same roles get night values: a green-tinted dark, never pure black. Huur green is lightened so it reads as text, and buttons carry dark text on it. Every text pair passes WCAG AA (4.5:1).

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | White `#FFFFFF` | Night `#0E1512` |
| Body text | Slate `#3D4743` | `#B8C4BE` |
| Headlines | Ink `#121A17` | `#EDF3F0` |
| Brand / action | Huur green `#0A6B50` | Lit green `#4CC79B` |
| Action hover | Deep green `#08563F` | `#72D6B1` |
| Text on action | White `#FFFFFF` | `#0B1A14` |
| Brand tint | Mint `#E8F3EE` | Deep mint `#173027` |
| Soft surface | Fog `#F5F7F6` | Night fog `#151E1A` |
| Muted | Stone `#646C68` | `#8E9B95` |
| Line | Mist `#E3E8E5` | `#27322D` |
| Highlight | Beacon amber `#F2B33D` | unchanged, ink text |
| Error | Brick `#B3412E` | `#F0806B` |

## Typography

Two free grotesques, both SIL Open Font License, loaded with `next/font/google` (`display: swap`, size-adjusted fallback):

- **Schibsted Grotesk** for headings and big numbers, weights 500 and 600
- **Hanken Grotesk** for body, UI and form text, weights 400, 500 and 600

Stack: `var(--font-hanken), system-ui, -apple-system, "Segoe UI", "Helvetica Neue", sans-serif`; headings use `var(--font-schibsted)` with the same fallbacks.

| Style | Font | Size desktop / mobile | Weight | Line height |
| --- | --- | --- | --- | --- |
| Display (hero) | Schibsted | 64 / 40 px | 600 | 1.05 |
| H2 (section) | Schibsted | 44 / 30 px | 600 | 1.1 |
| H3 (card title) | Schibsted | 22 / 20 px | 500 | 1.3 |
| Body large (lead) | Hanken | 20 / 18 px | 400 | 1.55 |
| Body | Hanken | 17 / 17 px | 400 | 1.6 |
| Small / caption | Hanken | 14 px | 500 | 1.4 |
| Figures (prices, timelines) | Schibsted | 56 / 40 px for big numbers | 600, tabular numbers | 1.1 |

Type rules: body never below 17 px (older audience), headings with tight tracking (−1% to −2%), max line length about 68 characters, sentence case everywhere, no ALL CAPS paragraphs.

## Look and feel

- **Spacing**: 8 px grid; sections 120 px apart on desktop, 72 px on mobile; content max 1200 px
- **Radius**: 12 px on inputs and buttons, 20 px on cards and photos
- **Surfaces**: white and Fog sections alternate; Mint panels for highlights; 1 px Mist lines; no shadows except the sticky header
- **Photography**: real European brick apartment buildings, stairwells, street facades, people at home in warm natural light. No American suburbs, no AI-generated faces
- **Motion**: 300 ms fade-ups, growing timeline bars, sliding form steps; nothing bouncing
- **Icons**: Lineicons outlined only, 20–24 px, Ink or Huur green

## Component theme

Components follow the shadcn pattern: Tailwind classes on semantic CSS variables, so the palette lives in one place (`app/globals.css`).

- Roles, not colours: `primary` (Huur green), `accent` (Mint), `muted` (Fog), `highlight` (Beacon amber), `heading` (Ink), `foreground` (Slate), `muted-foreground` (Stone), `border` (Mist), `destructive` (Brick)
- Radius tokens: `rounded-control` (12 px) and `rounded-card` (20 px)
- Variants with `class-variance-authority`; merge classes with `cn()`
- Interactive parts (Accordion, Dialog, Checkbox, RadioGroup, Select) wrap unstyled Radix primitives; check each on White, on Fog and on the Mint panel

## /brand folder contents

```
brand/
├─ logo.svg            # mark + wordmark, Huur green
├─ logo-mark.svg       # mark only
├─ logo-light.svg      # white, for green or photo backgrounds
├─ favicon.svg
├─ favicon.ico
├─ apple-icon.png
├─ colors.md           # the palette table above, with roles
├─ fonts.md            # family, weights used, source, licence
└─ README.md           # logo concept in 3 sentences, clear-space and minimum-size rules
```
