# Huurbaken fonts

Two open-source grotesques. Both are free for commercial use under the SIL Open Font License 1.1, so they can live in a public repository.

| Use | Family | Weights | Source |
| --- | --- | --- | --- |
| Headings, big numbers, wordmark | Schibsted Grotesk | 500, 600 | [Google Fonts](https://fonts.google.com/specimen/Schibsted+Grotesk) |
| Body, UI, forms | Hanken Grotesk | 400, 500, 600 | [Google Fonts](https://fonts.google.com/specimen/Hanken+Grotesk) |

## Loading

`next/font/google` downloads both at build time and serves them from the site's own domain (no request to Google from the visitor's browser). It also writes a size-adjusted fallback, so text does not jump while the font loads.

Stack: `"Hanken Grotesk", system-ui, -apple-system, "Segoe UI", "Helvetica Neue", sans-serif` (headings start with Schibsted Grotesk).

## Why these two

Schibsted Grotesk was drawn for a Scandinavian news publisher: plain, slightly editorial, serious. That fits a calm buyer for an older audience. Hanken Grotesk stays very readable at 17 to 18 px body size. Both avoid the overused defaults (Inter, Geist, Roboto).

## Wordmark

"huurbaken" in Schibsted Grotesk at weight 600, lowercase, letter-spacing −2%, converted to outlines in the SVGs so the logo never depends on an installed font.
