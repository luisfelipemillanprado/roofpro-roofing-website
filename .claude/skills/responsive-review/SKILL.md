---
name: responsive-review
description: Use when Roofpro pages need on-screen review in the browser - responsive layout across viewports, phones, tablets and desktops, EN/ES locales, or visual confirmation after UI changes.
---

# Responsive Review

Browser-based visual review using the Chrome DevTools MCP (navigation, emulation,
screenshots, scripted measurement). It is a development-time tool, never a project
dependency.

## Setup

- Review against the dev server on `http://localhost:3000` (`pnpm dev` if not running).
- The site is EN at `/` and ES at `/es`, in **one light theme**; the dark pieces (navbar,
  hero, contact panel, footer, viewer) pin their roles with `.theme-dark`.
- **Locale by address only:** `/` always opens in English (`localeDetection` is off), so load
  `/es` for Spanish; neither the browser's language nor the cookie changes it.
- Open your own tab and close it when finished; never reuse the user's tabs.
- **Default settings only:** review at the default OS scale and 100% browser zoom; a case that
  only shows under manual zoom is out of scope, never raise it.

## Review matrix

Cover every combination relevant to the change, in **both locales** (Spanish runs longer):

| Device           | Viewport          | Why                                                       |
| ---------------- | ----------------- | --------------------------------------------------------- |
| Small phone      | 320×640, 360×800  | narrowest columns: truncation and wrapping                |
| Phone            | 390×844           | the common phone width                                    |
| Tablet portrait  | 768×1024          | `md`: two-column layouts start                            |
| Tablet landscape | 1024×768, touch   | `lg` without `desk:` (no fine pointer): 16px root         |
| Small desktop    | 1024 to 1279 wide | `lg` to `xl`: where side-by-side bands get cramped        |
| Desktop          | 1280×800          | `xl`                                                      |
| Windows at 125%  | 1536×757 @1.25    | `desk-scaled:`: the root follows the window, about 14.3px |
| Large desktop    | 1920×945          | the design's reference size                               |
| User's laptop    | 1920×993          | `desk-full:` at 100%: root 16px, the full desktop sizes   |

Tablets must be emulated **with touch** (`mobile,touch` in the viewport string): `desk:`
needs a mouse, so a desktop-width check alone misses their larger text.

## How to measure many pages at once

The CSP sends `frame-ancestors 'none'`, so a page cannot be framed by URL. Instead fetch its
HTML from a same-origin tab, strip the `<script>` tags, and load it with `srcdoc` into an
`<iframe>` of the exact width; then measure inside it.

- Hide the iframe's scrollbar (`html{scrollbar-width:none}`), or it takes 10px phones
  don't have and every width reads 10px short.
- Force `[data-reveal]{opacity:1}`; with no script the reveals never fire.
- Media queries inside the iframe follow its width, but `hover`/`pointer` follow the tab,
  so emulate touch on the tab for tablet checks.
- Interactive states (shop category chips, dialogs, the map) need the live page instead.

## What to check

- **Layout:** no horizontal overflow; grid columns align; the mobile single column stays
  content-width; spacing consistent between sections.
- **Balance:** a two-column band must not leave one side far taller than the other (the
  1024–1279 range is where this shows); a grid of cards should not leave a lone card in its
  last row without a reason.
- **Truncation:** list every `…` (`text-overflow: ellipsis`) and every label that drops to
  a second line; Spanish first.
- **Dark pieces:** `.theme-dark` subtrees keep their roles; a border on one sits outside the
  pin (see `MEMORY.md`).
- **Images:** the blur placeholder appears, then the real `.webp` loads; `object-cover`
  photos are not distorted.
- **Animation:** no flicker on animated pages — especially anything reintroducing
  `backdrop-blur` on in-page content (forbidden by the styling rule).

## Reporting

Report findings per page as viewport × locale, with a screenshot per issue and the affected
component slice (`src/<tier>/<slice>/`). Before proposing a fix, preview it in the browser
with a temporary style and show the user; change code only once they choose. Fixes follow the
styling and components rules; rerun the matrix on the touched pages after fixing.
