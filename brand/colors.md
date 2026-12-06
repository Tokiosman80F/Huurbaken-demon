# Huurbaken colours

One saturated brand colour for every action, on a white canvas with soft tinted panels. In code these are semantic tokens in `app/globals.css`; components use the role names, never the hex.

## Light (default)

| Role | Name | Hex | Token | Use |
| --- | --- | --- | --- | --- |
| Brand / action | Huur green | `#0A6B50` | `primary` | Buttons, links, active states, logo, key numbers |
| Action hover | Deep green | `#08563F` | `primary-hover` | Button hover and pressed |
| Brand tint | Mint | `#E8F3EE` | `accent` | Highlight panels, selected cards, closing CTA |
| Canvas | White | `#FFFFFF` | `background` | Page background |
| Soft surface | Fog | `#F5F7F6` | `muted` | Alternate sections, inputs |
| Headlines | Ink | `#121A17` | `heading` | Headings |
| Body text | Slate | `#3D4743` | `foreground` | Paragraphs |
| Muted | Stone | `#646C68` | `muted-foreground` | Captions, helper text |
| Line | Mist | `#E3E8E5` | `border` | Borders, dividers |
| Highlight | Beacon amber | `#F2B33D` | `highlight` | One marker only: the Huurbaken bar in the timeline, small badges. Ink text only |
| Error | Brick | `#B3412E` | `destructive` | Form errors |

## Dark (follows the system setting)

| Role | Hex |
| --- | --- |
| Canvas | `#0E1512` |
| Body text | `#B8C4BE` |
| Headlines | `#EDF3F0` |
| Brand / action | `#4CC79B` (hover `#72D6B1`, text on it `#0B1A14`) |
| Brand tint | `#173027` |
| Soft surface | `#151E1A` |
| Muted | `#8E9B95` |
| Line | `#27322D` |
| Highlight | `#F2B33D` (unchanged) |
| Error | `#F0806B` |

## Contrast

Every text and background pair passes WCAG AA (4.5:1) in both modes. White on Huur green is 6.5:1. Stone was darkened from `#6B7570` to `#646C68` so captions also pass on Fog and Mint.

Opendoor's blue (`#1941DD`) is deliberately not used.
