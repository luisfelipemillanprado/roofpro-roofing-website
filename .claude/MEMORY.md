# Roofpro — Project Memory

Project decisions, historical context, and pending work. Conventions live in
`.claude/rules/`; workflows in `.claude/skills/`.

## Current Project State

- The visual e2e suite covers the **light theme only**: `src/app/[locale]/layout.tsx` sets
  `defaultTheme: "light"` with `enableSystem: false`, so Playwright's `colorScheme` reaches
  the form controls but never the app. Dark-theme changes need a browser pass.
- The contact `EmailForm` posts to `src/app/api/contact/route.ts` (Node.js runtime), which
  sends via Amazon SES and is bot-hardened (honeypot, time-trap, origin check, in-memory
  rate limit). It needs `AWS_REGION`/`SES_FROM`/`CONTACT_TO` plus AWS credentials in every
  environment (SES is configured on AWS; production runs on a VPS, not Vercel); without
  them the API answers 502, never a fake success.

## Placeholder client data (needs real values before launch)

- Contact data is the real company's (designbuilderroofs.com) under the Roofpro brand: the
  phone and WhatsApp (both (305) 206-9717), address, hours and the footer license
  `CCC1332783` are real; the email `info@roofpro.com` and the four `roofpro` social handles
  are the brand's names and may not exist yet.
- Kept by decision even where the real company differs: `/areas` keeps its six sample
  offices and `yearsExperience` stays 25. See the README "Customizing for the Client"
  section for where to edit.
- `company.siteUrl` is the Vercel domain `https://roofpro-roofing-website.vercel.app` for
  now; it feeds `metadataBase`, so a custom domain only changes that one value.

## Pending work

- 30 of the 71 shop products still show other products' photos in their gallery. Wire a
  folder's own `-2` to `-5` as soon as it holds five shots, as the other 41 already do.
- `next.config.ts` holds no redirects: the seven renamed paths (`/gallery` and six shop
  slugs) were dropped before the site was published, since a stale redirect shadows a
  future route of the same name (redirects are matched before the filesystem). **The site
  is live now, so every slug or route rename needs its own 308 in `next.config.ts`**, one
  entry per locale (`/x` and `/es/x`), because the App Router does not localize redirects.
- Known accessibility gaps live in the `accessibility-review` skill's "Known gaps to check"
  section (the source of truth) — MobileMenu focus on open, focus-visible rings, nav
  `aria-current`, skip-to-content link. Don't restate the detail here; update the skill.

## Important Decisions

- **Edges are a five-token system**, picked by what sits on each side of the line, never by
  opacity. `--line` is the surface separator (white 9% dark, **the brand gold at 30%** in
  light — a tint, so a card edge reads as an edge). `--line-neutral` is the untinted twin,
  for anywhere the gold would read as a highlight (about stats row, shop spec strip, the
  About pills). The three static ones never switch theme and live on imagery or a dark
  fill: `--color-line-glass` (10%, wide translucent panels), `--color-line-chip` (20%,
  chips and raised pieces), `--color-line-control` (30%, interactive controls).
- **A gold icon on a grey chip has a valley, not a slope.** The gold sits at lightness
  0.78, so darkening a chip from near-white walks _toward_ it and the icon loses contrast
  as the chip gains presence, bottoming out around `#b4b4b9`. Past that the icon reads
  lighter than the chip and recovers. Chips live on the far side now (`--color-pewter`
  `#5c6063` for the pill's check, `--color-ash` `#828689` for the card chips).
- **Radius is six roles and no raw values.** `card`/`media` 20px (off-scale), `badge`/
  `panel`/`control` 16px, `pill` 12px. `src/` holds no bare `rounded-xl`/`lg`/`md`; the last
  one (the mobile menu trigger) was folded into `control` on 2026-11-19. Pick the role by
  what the thing _is_, not by the value that happens to match: a short label pill reads far
  rounder than a card at the same radius, so `pill` exists for pieces under ~40px tall.
- **A border on a `.theme-dark` subtree belongs outside the pin.** `.theme-dark` redefines
  `--line`, so a bordered element that pins it gets the dark line in _both_ themes. Put the
  border on the wrapper and pin `theme-dark` on the content (see `Contact.tsx`).
- An opaque `background-color` hides a translucent border: `background-clip` defaults to
  `border-box`, so the element's own fill composites under its border instead of the
  backdrop. This is why the `Contact` panel's border was invisible until `bg-contrast` went.
- **The page scrolls through `useSmoothScroll`, not the browser.** A fast native fling on phones
  and tablets outran the paint and showed blank bands. Lenis fixed it by moving the page from
  the main thread; its own hook replaced it on 2026-12-17, with the same wheel, a fling that
  leaves at the finger's own speed up to a ceiling (`FLING_MAX_SPEED`) and pinch zoom free. Do not go back to native touch scrolling.
- `PageHeader` is the shared hero band used across routes.
- Detail routes use fixed slugs from `src/data/` with `generateStaticParams` and
  `dynamicParams = false`.

## Resolved Historical Notes

- The previous Pitch i18n exception is obsolete. Pitch chip values were moved to
  `src/data`; only genuinely translatable content remains in i18n.
- **Section backdrops no longer vanish on an offline theme switch** (fixed 2026-12-09).
  Each theme has its own mask file and only the active theme's download, so an offline
  switch used to drop the art until the next switch. `usePreloadOtherThemeBackdrops`
  (`utils/hooks/theme/`, called by `ThemeToggle`) warms the other theme's masks of the
  visible backdrops after load, when idle, on every route, and skips under Save-Data. It
  uses `new Image()` with `crossOrigin = "anonymous"`: CSS fetches masks in CORS mode, so a
  plain preload is never reused, and `<link rel="preload" crossorigin>` logs an
  unused-preload warning per file. Cost: ~146 KiB more on Home for light visitors, ~115 KiB
  for dark ones, ~300 B per mask on later pages.
