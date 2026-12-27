---
name: accessibility-review
description: Use when auditing Roofpro components or pages for accessibility - keyboard operability, focus behavior, ARIA correctness, screen-reader semantics, or before shipping new interactive UI (dialogs, menus, forms, custom controls).
---

# Accessibility Review

Audit a component or page against the project's a11y conventions
(`.claude/rules/accessibility.md`) and the known gaps below. Report findings; fix only
when asked. The conventions in the rule are the baseline — this skill verifies them and
covers what the rule cannot make unconditional (things current code does not yet do
consistently).

## Workflow

1. **Scope** — list the components in the target (tier + slice), and which are interactive
   (`"use client"`, buttons, links, inputs, dialogs).
2. **Static pass** — read the source and check each item in the checklist below.
3. **Runtime pass** — with `pnpm dev` running, use the browser MCP tooling (see the
   `responsive-review` skill for setup) to verify keyboard and focus behavior that source
   review cannot confirm.
4. **Report** per component: issue, severity, the convention or gap it violates, and the
   file/line. Group by severity (blocker / serious / minor).

## Static checklist

- **Semantics:** correct landmark/element (`article` for cards, `nav`, `section`, `figure`)
  and heading level via `Title as` (one `h1`, no skipped levels).
- **Labels:** every icon-only control has an i18n `aria-label`; decorative graphics are
  `aria-hidden`; form inputs have a `<label htmlFor>`/`id` pair.
- **State:** toggles expose `aria-expanded`/`aria-pressed`; `aria-controls` points to a real
  `id`.
- **Reduced motion:** any new animation is in the `prefers-reduced-motion` block in
  `globals.css`, and JS autoplay guards on `matchMedia`.

## Known gaps to check explicitly

These are not yet consistent in the codebase — always verify them on interactive UI:

- **Focus visibility:** flag any `focus:outline-none` that has no visible replacement
  (a swap of only a border color). Keyboard focus must be clearly
  visible; a color-only border change on a dark surface is weak. `EmailForm` is the reference
  fix — a `focus-visible:outline-2 outline-offset-2` ring.
- **Dialog keyboard completeness:** `Modal` (behind the image and carousel viewers) is the
  reference: focus moves to its close button, the page behind goes `inert`, `Escape` closes
  it and focus returns to the opener. The one `Tab` step through the browser chrome is a
  permanent won't-fix; don't flag it. `MobileMenu` is a
  disclosure (trigger with `aria-expanded`/`aria-controls`, no dialog role): focus moves to
  the first link on open, `Escape` closes it and returns focus to the trigger, and focus
  leaving the panel closes it unless it lands on the trigger (that tap must toggle, not
  close and reopen). Before shipping menu changes, test both keyboard and a tap on the X.
- **Overlay close targets:** backdrop close handlers are `div` + `onClick`; confirm a
  keyboard path to close exists (`Escape` or a focusable button).
- **`aria-current`:** `DesktopNav` and `MobileMenu` mark the active link through
  `navCurrent` (`src/utils/helpers/nav.ts`, fed next-intl's `usePathname`): `"page"` on the
  link's own page, `"true"` on a page below it (Shop on a product page). Any new navigation
  must use it.
- **Skip link:** the navbar's first tab stop is a skip link to `#main` (the layout's
  `<main id="main">`); keep it first and keep that `id`.

## Runtime checks (browser MCP)

- Tab through the page: focus order is logical, every interactive element is reachable and
  shows a visible focus indicator.
- Open each dialog/menu with the keyboard, confirm `Escape` closes it and focus returns to
  the trigger.
- Confirm color contrast of text and focus indicators meets WCAG AA, on the light page and
  on the dark pieces (Chrome DevTools MCP).

## Kept by decision — do not flag again

The client reviewed these and chose to keep them (2026-12-17):

- White text on the gold buttons, and the small gold words (eyebrows, card labels) on white
  cards, below AA by design.
- No pause button for the marquees, the floating-contact motion or the pulse rings; reduced
  motion already stops them.
- The navbar account button stays.
- The hero's "1500+ Satisfied Customers" line truncating on the narrowest phones.
- The WhatsApp button overlapping the hero shop banner at 1024×768.
- The hero's "24/7 … Miami, FL" badge truncating at 320, 360 and 375 wide.
- The gold contact eyebrow below AA on phones and tablets (2026-12-27).
