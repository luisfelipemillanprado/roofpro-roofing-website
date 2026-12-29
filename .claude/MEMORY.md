# Roofpro — Project Memory

Project decisions, historical context, and pending work. Conventions live in
`.claude/rules/`; workflows in `.claude/skills/`.

## Current Project State

- **One light theme** since 2026-12-16: the theme toggle, `next-themes` and the dark masks
  are gone; the dark pieces (navbar, hero, contact panel, footer, viewer) pin their roles
  with the `theme-dark` utility.
- The visual e2e baselines date from 2026-12-04 and predate the later UI work; the suite
  runs only when the user asks, and its first run will need reviewed `--update-snapshots`.
- The contact `EmailForm` posts to `src/app/api/contact/route.ts` (Node.js runtime), which
  sends via Amazon SES and is bot-hardened (honeypot, time-trap, origin check, in-memory
  rate limit). It needs `AWS_REGION`/`SES_FROM`/`CONTACT_TO` plus AWS credentials in every
  environment (SES is configured on AWS; production runs on a VPS, not Vercel); without
  them the API answers 502, never a fake success.
- **The VPS builds the `Dockerfile`** since 2026-12-29 (the client's call), not Railpack: a
  560 MB standalone image instead of a 2.8 GB auto-detected one, run as `node`, with
  `/api/health`, Swarm `start-first` + rollback and a 1 GB memory cap; the first deploy had
  zero failed requests in 135 one-second checks. The image cache volume had to be
  `chown`ed to 1000:1000 first (it was root's from the Railpack image). To go back, the old
  Dokploy settings (Railpack 0.15.4, command `next start`) are saved in
  `roofpro-web-config-antes-dockerfile-2026-12-29.json` next to the user's Dokploy notes,
  and a Contabo snapshot (`antes-dockerfile-2026-12-27`) holds the whole server as it was.

## Placeholder client data (needs real values before launch)

- Contact data is the real company's (designbuilderroofs.com) under the Roofpro brand: the
  phone and WhatsApp (both (305) 206-9717), hours and the footer license `CCC1332783` are
  real. The footer address (also in the structured data) is the sample Downtown Miami office
  from `/areas` (2026-12-22, the client's call): one line, and when it wraps
  "Miami, FL 33132" moves down as a whole; the email `info@roofpro.com` and the four `roofpro` social handles
  are the brand's names and may not exist yet.
- Kept by decision even where the real company differs: `/areas` keeps its six sample
  offices and `yearsExperience` stays 25. See the README "Customizing for the Client"
  section for where to edit.
- The shop is a client demo: prices are approximate, and a product whose maker publishes no
  warranty carries "Roofpro 1 Year". `company.facebookScore` (4.9) is a sample too.
- `company.siteUrl` is the Vercel domain `https://roofpro-roofing-website.vercel.app` for
  now; it feeds `metadataBase`, so a custom domain only changes that one value.

## Pending work

- **VPS, still to do (2026-12-29 audit):** the Contabo firewall (open only 22/TCP, 80/TCP,
  443/TCP+UDP and ICMP; today 3000, 2377, 7946 and 4789 are reachable, UFW is off);
  SSH hardening (`PasswordAuthentication no`, `X11Forwarding no`, Fail2Ban: about 11,000
  failed logins a day, none possible since every password is locked); CPU/RAM alert
  thresholds (both 0) and pruning about 14 GB of unused Docker images; the Dokploy update
  the panel offers (v0.30.10), after a fresh snapshot. Done the same day: 2FA on Contabo and
  Dokploy, the old key and the `ubuntu` user retired, and auto-deploy through the GitHub App
  `Dokploy-2026-12-29-4xl630` (installed on the prod repo only), so a push to its `main`
  deploys by itself; the deploy key `roofpro-github-deploy` is no longer used.
- **Backups go off the server, never into an S3 on the same VPS** (2026-12-29, the client's
  call). A Garage or MinIO on this VPS shares its disk with Dokploy and the apps, so one disk
  failure, wipe or suspended account takes the backups with them. Follow 3-2-1: a backup
  destination lives on another machine, ideally another provider (AWS S3, Cloudflare R2,
  Backblaze B2). Garage on the VPS stays planned for serving the site's images and videos,
  whose originals live in GitHub. Off-server backups are deferred until a project holds data
  that exists nowhere else (a database, user uploads); here everything but the Dokploy
  settings is in GitHub, and a manual Contabo snapshot guards each risky change. The reusable checklist for the next client VPS lives in the user-level skill
  `~/.claude/skills/deploying-to-vps`.

- 30 of the 71 shop products still show other products' photos in their gallery. Wire a
  folder's own `-2` to `-5` as soon as it holds five shots, as the other 41 already do.
- **The site is live, so every slug or route rename needs its own 308 in `next.config.ts`**,
  one entry per locale (`/x` and `/es/x`), because the App Router does not localize
  redirects. `movedProducts` holds the 18 shop slugs renamed or swapped on 2026-12-18; a
  stale entry shadows a future route of the same name (redirects match before the filesystem).
- The seven products swapped for real US models on 2026-12-18 still show the photos of the
  ones they replaced, until the client's photos arrive.
- Accessibility lives in the `accessibility-review` skill (the source of truth): what to
  check, and what the client chose to keep (gold contrast, no pause button). Don't restate
  the detail here; update the skill.
- Short screens (2026-12-22, the client's call): at 100% the root no longer follows the height,
  so a short PC (1366×768) reads at full size instead of shrinking to 13px. At a 125–175% OS
  scale (Macs excluded) it still does, but never more than 14% under the width size (the client
  compared 15% down to 10% on Windows 125% and picked 14%). The hero follows the height everywhere (fr air, svh-capped h1 and cards). Zooming
  the whole hero was tried and dropped (two text sizes on one page). 320px phones stay as they are (2026-12-21, the client's call):
  the hero's "24/7 … Miami, FL" badge truncates there and the service detail lines wrap.
- No page zoom (2026-12-24, the client's call): the 108% root at 1920 read as a zoomed-in site
  next to peer sites, so the root is 16px on every screen and the full-size desktop
  (`desk-full:`) gets its own sizes: body 16, intro 16.7, eyebrow 13, card titles 20, section and
  contact titles 43→45 (1024→1920), container 1320, section padding 118, buttons 54. The hero
  keeps a fixed 8rem gap to its cards from xl, so its second CTAs were shortened ("See Our …",
  "Ver Los …") to fit the 1280 column; phones and tablets keep their sizes.

- next-intl's `experimental.messages.precompile` (2026-12-25, reviewed and deferred): about 9 KB
  compressed off every page, but it is experimental ("changes are expected") and drops `t.raw`,
  which `ServiceOverview`, `ProductInfo` and `Legal` use for their lists. Revisit once it is
  stable and supports structured messages, or after those lists move to one key per string.

## Important Decisions

- **Edges are a five-token system**, picked by what sits on each side of the line, never by
  opacity. `--line` is the surface separator (white 9% dark, **the brand gold at 30%** in
  light — a tint, so a card edge reads as an edge). `--line-neutral` is the untinted twin,
  for anywhere the gold would read as a highlight (about stats row, shop spec strip, the
  About pills). The three static ones never switch theme and live on imagery or a dark
  fill: `--color-line-glass` (10%, wide translucent panels), `--color-line-chip` (20%,
  chips and raised pieces), `--color-line-control` (30%, interactive controls).
- **A gold icon on a grey chip has a valley, not a slope.** The gold sits at lightness
  0.76, so darkening a chip from near-white walks _toward_ it and the icon loses contrast
  as the chip gains presence, bottoming out around `#b4b4b9`. Past that the icon reads
  lighter than the chip and recovers. Chips live on the far side now (`--color-pewter`
  `#5c6063` for both the pill's check and the card chips).
- **The site always opens in English** (2026-12-19, the client's call): `localeDetection` is off
  in `src/i18n/routing.ts`, so Spanish is only for whoever presses the switch or opens `/es`.
- **Two golds, two steps each** (2026-12-19; the section CTAs' own `--color-amber-gold` left on
  2026-12-27, every gold button is `--color-amber` now, its phone step 10% more chroma): `--color-amber`
  (primary) and `--color-amber-umber` (titles and eyebrows) share one hue family, the second a step
  darker. Phones and tablets get their own values, because a vivid AMOLED screen
  stretches sRGB towards P3: about 15% more chroma, two degrees towards orange. The base value is
  the desktop one converted to P3 coordinates, so it lands back on it, then tuned 5% by eye on a
  real phone (primary down, the title gold up). The desktop buttons later took a little more chroma
  on their own (8% and 5%), so compare on each screen, not by value. Tried and dropped: the
  desktop values everywhere (garish on the phone) and a lighter, more orange pair (dull). The
  title gold sits well below the buttons (3.2:1 on white): nearer to them, thin letters wash out.
- **Each section badge speaks for one network**: Facebook on services, Trustpilot on products
  (since 2026-12-23, so home and /services no longer show Facebook twice), Instagram (the
  account, no score) on projects and results, Google on testimonials. One network everywhere,
  or captions that all count reviews, were tried and dropped. The Trustpilot mark is a white
  star on a green rounded square, filled like the other logos. Each badge links to its
  network's profile in a new tab (`href` on `socialMarksData`); the Google and Trustpilot
  addresses in `company` are samples until the client's listings exist.
- **The pulse rings grow by `scale`, not `box-shadow`** (2026-12-27, the client's call): Firefox
  rounds a box-shadow spread to whole pixels (3, 3.25 and 3.5px draw the same) and repaints it
  on the main thread, so its rings stepped and froze while Lenis scrolled. Each ring is now a
  fill behind the control, scaled 0.5rem past each edge (`1 + 1rem ÷ 100cqw`, read from an
  `@container-size` wrapper), which runs on the compositor; Chrome shows no difference. Firefox
  still steps it a little. `will-change` was not adopted.
- **A mask texture keeps its tones**: a low alpha quality cut `shingles.webp` to 11 tones,
  which showed as vertical stripes. `shingles.webp` now dithers 17 tones with a fine grain;
  `pantiles.webp` was smoothed and kept at 256 tones with near lossless alpha (44 KB), which
  showed fewer contours than grain over 16 tones.
- **Radius is six roles and no raw values.** `card`/`media` 20px (off-scale), `badge`/
  `panel`/`control` 16px, `pill` 12px. `src/` holds no bare `rounded-xl`/`2xl`/`lg`/`md`; the last
  one (the desktop nav links' `2xl`) was folded into `control` on 2026-12-25. Pick the role by
  what the thing _is_, not by the value that happens to match: a short label pill reads far
  rounder than a card at the same radius, so `pill` exists for pieces under ~40px tall.
- **A border on a `.theme-dark` subtree belongs outside the pin.** `.theme-dark` redefines
  `--line`, so a bordered element that pins it gets the dark line on a light page too. Put the
  border on the wrapper and pin `theme-dark` on the content (see `Contact.tsx`).
- An opaque `background-color` hides a translucent border: `background-clip` defaults to
  `border-box`, so the element's own fill composites under its border instead of the
  backdrop. This is why the `Contact` panel's border was invisible until `bg-contrast` went.
- **Lenis at its factory values, and none in Firefox** (2026-12-27, the client's call):
  `useSmoothScroll` passes only `autoRaf`, `autoToggle` (the dialog and menu lock),
  `syncTouch` (Lenis drives the finger too) and `allowNestedScroll` (without it Lenis took the
  swipes meant for the shop categories and the tabs); every value (lerp, syncTouchLerp, inertia) is
  Lenis's own, and its `respectReducedMotion` covers reduced motion. Firefox (`Firefox/` in the user agent; Firefox on iOS is WebKit) gets no Lenis:
  Lenis registers its wheel and touch listeners as non-passive even with `syncTouch` off, so
  Firefox waited on the main thread before every gesture and its scroll stopped, jerked or
  slowed on phone and desktop. On a test preview (?scroll=lenis | sin-nested | nativo) the
  client found native clearly best there. Dropped from the 2026-12-23 setup: the fling ceiling
  (`FLING_MAX_SCREENS`), the pinch guard and the press/key reset; if a fast fling outruns the
  paint again, or a pinch fights the page, those were the fixes.
- `PageHeader` is the shared hero band used across routes.
- Detail routes use fixed slugs from `src/data/` with `generateStaticParams` and
  `dynamicParams = false`.

## Resolved Historical Notes

- The previous Pitch i18n exception is obsolete. Pitch chip values were moved to
  `src/data`; only genuinely translatable content remains in i18n.
- The offline theme-switch fix for the backdrops (`usePreloadOtherThemeBackdrops`,
  2026-12-09) left with the dark theme on 2026-12-16: one theme means one mask per pattern.
  The lesson stands for any CSS mask preload: masks are fetched in CORS mode, so warm them
  with `new Image()` and `crossOrigin = "anonymous"`, not a plain `<link rel="preload">`.
- `results`, `service-areas` and `showreel` moved from `shared-sections/` to `features/` on
  2026-12-18, once each was down to one route; data, i18n and HTML output are unchanged.
