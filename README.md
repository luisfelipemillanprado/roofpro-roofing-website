# Roofpro — Local Roofing Services Website

A marketing website for a roofing company, built on the Next.js 16 App Router. It is a
multi-page, multi-slug experience (Home, Services, Shop, Projects, Areas, About, plus
per-service and per-product detail pages), fully localized (English at
`/`, Spanish at `/es`), light themed, statically prerendered, and responsive.

The coding conventions Claude follows in this repo are documented in
[`CLAUDE.md`](CLAUDE.md).

## Tech Stack

- **Next.js 16** — App Router + Turbopack, React 19, TypeScript, SSG.
- **Tailwind CSS v4** — CSS-first config in [`src/app/globals.css`](src/app/globals.css)
  (`@theme`, `@theme inline`, `@layer base`, `@utility`, `@custom-variant`).
- **next-intl v4** — locale routing (`localePrefix: "as-needed"`), server/client
  translations, message keys type-checked via [`src/global.d.ts`](src/global.d.ts).
- **Lenis** — smooth wheel, trackpad and touch scrolling at its factory values
  (`useSmoothScroll`); reduced motion stays native, and Firefox keeps its own scroll.
- **lucide-react** + **@icons-pack/react-simple-icons** for icons, **next/font**
  (Plus Jakarta Sans + Inter), **next/image** (WebP sources, served as AVIF with a WebP
  fallback), **clsx** for class composition.
- **embla-carousel-react** (carousels), **maplibre-gl** (offices map),
  **@aws-sdk/client-sesv2** (contact form email), **sharp** (share card images).
- **Tooling** — **Knip** (dead code), **dependency-cruiser** (architecture), **ESLint**
  (flat config), **Prettier** (+ `prettier-plugin-tailwindcss`), **Husky** + **lint-staged**,
  **commitlint** (conventional commits).
- **pnpm** (`packageManager: pnpm@10.34.9`) as the package manager; a custom i18n builder
  (`i18n-builder`) runs on `tsx`.

## Architecture

The codebase follows **Feature-Sliced** + **Atomic Design**, organized into role-based
tiers. A slice's **tier folder** (not an inner `organisms/` folder) determines the role:

- `common/` — reusable primitives (atoms + molecules); no domain data.
- `shared-sections/` — organisms reused by **two or more** routes.
- `layout/` — app-shell chrome (navbar, footer, floating-contact).
- `features/<slice>/` — organisms specific to a **single** route, named for the route or the
  section (`shop`, `service-detail`, `results`).
- `utils/` — non-component code that is not data: `utils/hooks/` (every custom hook, filed by
  the slice its imports belong to; `utils/hooks/carousel/` is the self-contained carousel
  engine) and `utils/helpers/` (pure functions).
- `data/` — non-translatable data and metadata (company facts, image paths, icons, keys).
- `i18n/` — internationalization config (routing, request, navigation).
- `seo/` — page metadata and schema.org JSON-LD builders.
- `app/` — Next.js routing and page composition.

### Enforced boundaries

Architectural boundaries are defined and verified by
[`.dependency-cruiser.cjs`](.dependency-cruiser.cjs) and checked with `pnpm arch`
(which cruises `src` and `i18n-builder`). The rules currently enforced are:

- `common/` must not import from `shared-sections/`, `layout/`, `features/`, or `app/`.
- `utils/hooks/carousel/` must not import from any app tier (`common/`,
  `shared-sections/`, `features/`, `layout/`, `app/`, `data/`, `i18n/`, `seo/`).
- `shared-sections/` must not import from `features/` or `app/`.
- `layout/` must not import from `features/` or `app/`.
- A `features/<a>/` slice must not import from another `features/<b>/`.
- `features/` must not import from `app/`.
- `data/` must not import component runtime from any tier; **`type-only`** imports into
  those layers are allowed (e.g. importing a `*Props`/`*Data` type).
- `utils/` must not import component runtime from any tier; same **`type-only`** exception,
  which is what lets a hook take its slice's types.
- No circular dependencies.
- No unresolvable modules.

`.dependency-cruiser.cjs` resolves the `@/*` alias through `tsconfig.json` and follows
type-only imports so the `data/` exception can be judged. When a boundary is in doubt,
that file and `pnpm arch` are the source of truth — do not infer a rule that isn't there.

### Component organization

- Do **not** create `atoms/`/`molecules/`/`organisms/` subfolders by default. They appear
  only when a slice genuinely spans multiple tiers; a single-component slice stays flat at
  `<slice>/components/X.tsx`.
- Promote a component from `features/` to `shared-sections/` only when a **real** second
  route consumes it. Do not create shared abstractions preemptively.

```
i18n-builder/
  index.ts                       # builder: compiles split sources → messages/{en,es}.json
  messages/
    (global)/                    # navbar, footer, floating-contact, contact-email,
                                 #   metadata (per-route page metadata)
    (shared-sections)/           # about, contact, error, faq, legal, marquee, not-found,
                                 #   page-header, pitch, products, projects, services,
                                 #   testimonials
    (features)/                  # results, service-areas, service-detail, showreel, shop
      shop/                      # split to mirror src/data/features/shop/:
        (products)/              #   items, units, availability, warranty, specs
        (catalog)/               #   categories, sort, search
        (product-detail)/        #   detail
messages/{en,es}.json            # GENERATED (gitignored) — never edit by hand
Dockerfile                       # VPS image: Next.js standalone server, Node 26 slim, run as node
.dockerignore                    # keeps modules, build output, git, tooling and .env out of the image

src/
  app/
    global-not-found.tsx         # 404 for unmatched urls (experimental.globalNotFound)
    global-error.tsx             # root error boundary: its own html, fonts and copy
    apple-icon.png               # iOS home-screen icon (180px, the logo on #1a2126)
    SmoothScroll.tsx             # mounts the page's smooth scroll
    globals.css                  # design tokens + base layer + custom utilities
    styles/fonts.ts              # font definitions, shared by the root layout and the global 404
    styles/og-fonts/             # Jakarta + Inter as ttf (and their OFL) for the share card
    api/contact/route.ts         # contact form endpoint: SES email, bot hardening, rate limit
    api/health/route.ts          # liveness for the container health check: no cache, no outside calls
    robots.ts                    # robots.txt: all but /api/, points at the sitemap
    sitemap.ts                   # localized sitemap from the nav, legal, service and product data
    [locale]/
      layout.tsx                 # root layout: <html lang>, fonts, viewport, metadata, shell
      not-found.tsx              # localized 404 inside the shell
      error.tsx                  # page error boundary: retry + way home, shell kept
      opengraph-image.tsx        # per-locale share card (1200x630 jpeg), bypassed by the proxy
      [...rest]/page.tsx         # unknown paths in a locale → notFound(), 404 title
      page.tsx                   # Home                → /            (and /es)
      services/page.tsx          # Services            → /services
      services/[slug]/page.tsx   # Service detail      → /services/:slug   (SSG)
      shop/page.tsx              # Shop catalog        → /shop
      shop/[slug]/page.tsx       # Product detail      → /shop/:slug       (SSG)
      projects/page.tsx          # Project gallery     → /projects
      areas/page.tsx             # Service areas       → /areas
      about/page.tsx             # About               → /about
      privacy|terms|accessibility/page.tsx  # Legal  → /privacy, /terms, /accessibility
  common/<slice>/components/            # primitives (Button, ActionButton, Media, …)
  shared-sections/<slice>/components/   # organisms reused by ≥2 routes (services, pitch, …)
  layout/<slice>/components/            # app-shell chrome (navbar, footer, floating-contact)
  features/<slice>/components/          # one-route organisms (shop, service-detail, results, …)
  utils/
    hooks/<slice>/useX.ts        # every custom hook, filed by the slice its imports belong to
    hooks/carousel/              # self-contained carousel engine: hooks + types
    helpers/<file>.ts            # pure functions (price formatting, nav aria-current)
  data/
    site.ts                      # company facts (company)
    blurs.ts                     # blur placeholders, read by Media (the only next/image user)
    global/layout.ts             # navbar / footer / floating-contact shell data
    global/backdrops.ts          # backdrop masks: section textures tiled at a fixed scale, the footer roof
    shared-sections/<section>.ts # per-section metadata (icons, image paths, keys)
    features/<section>.ts        # one-route sections: service detail, results, service areas, showreel
    features/shop/<file>.ts      # shop catalog + product-detail data
  i18n/
    routing.ts                   # locales, defaultLocale, localePrefix: "as-needed"
    request.ts                   # getRequestConfig (loads the generated messages)
    navigation.ts                # locale-aware Link / usePathname / useRouter
  seo/
    metadata.ts                  # locale-aware page metadata helpers
    structured-data.ts           # schema.org JSON-LD: the business, the site, products, breadcrumbs
  types/assets.d.ts              # side-effect css imports
  proxy.ts                       # Next.js 16 middleware (next-intl routing)
  global.d.ts                    # augments next-intl with the generated en.json shape
```

## Content model & i18n

Non-translatable data lives in `src/data/`; translatable copy lives in `i18n-builder/`.
The two are linked by **semantic keys**, never by array index.

- `key` and `slug` are data identity — they belong to `src/data/`.
- **i18n holds only translatable text.** Numbers, prices, hrefs/URLs, paths, icons, images
  and other non-translatable metadata never live in i18n; they stay in `src/data/`.
- Components resolve copy with ``t(`${item.key}.title`)``.
- `t.raw(...)` is reserved for translation entries that are genuinely structured (arrays /
  nested objects consumed as data), not for plain strings.
- ICU placeholders are passed as arguments: `t("key", { name, years })`. Company facts the
  copy names (the brand name included) come from `src/data/site.ts` this way.
- [`src/global.d.ts`](src/global.d.ts) augments next-intl with the generated `en.json`
  shape, so message keys are type-checked at build time.

### The i18n build pipeline

```
i18n-builder/messages/  →  i18n-builder/index.ts  →  messages/{en,es}.json  →  next-intl
```

- **Sources** are the split JSON under `i18n-builder/messages/`, one file per locale
  (`en.json`, `es.json`) inside each namespace folder — these are what you edit.
- [`i18n-builder/index.ts`](i18n-builder/index.ts) collects every `*.json`, **strips folder
  segments wrapped in parentheses** (`(global)`, `(shared-sections)`, `(features)` are
  organizational groups and do **not** appear in the namespace), nests the remaining
  segments, deep-merges per locale, and writes `messages/<locale>.json`. So
  `(shared-sections)/services/en.json` → namespace `services`;
  `(features)/shop/en.json` → namespace `shop`.
- A namespace that outgrows one file splits into **parenthesized subfolders**, which merge
  back into the same namespace: `shop/(products)/en.json` mirrors
  `src/data/features/shop/products.ts` and still yields `shop.items.…`.
- `messages/en.json` and `messages/es.json` are **generated and gitignored** (also in
  `.prettierignore`). **Do not edit them by hand** — edit the split sources and rebuild.
- Rebuild with `pnpm i18n:build` (one-shot) or `pnpm dev` (watch mode). The builder is
  wired ahead of `next build`, and next-intl loads the generated file for the active locale
  via [`src/i18n/request.ts`](src/i18n/request.ts), which reads that locale from the
  `[locale]` root param (`next/root-params`), so pages need no `setRequestLocale`.
- **Only the `navbar` and `error` messages reach the browser:** the root layout hands
  `NextIntlClientProvider` those two namespaces, since the account and language buttons and the
  error page are the only client components that translate. `global-error.tsx` has no layout,
  so it imports the `error` sources itself. The shop catalog wraps its browser in its own
  provider carrying only `shop.search.results`, the result count it announces. Server
  components read every namespace; a new client component that translates must receive its
  messages the same way.
- **To add a locale:** add the `<locale>.json` sources under `i18n-builder/messages/`
  (mirroring the existing folder structure) and register the locale in
  [`src/i18n/routing.ts`](src/i18n/routing.ts).

## Routes & pages

Every page renders a fixed **Navbar** and **Footer**; the floating quick-contact
(WhatsApp + call) is mounted once in the locale layout. Shared sections adapt via props
(`variant`, `limit`, `tone`) rather than duplication; `PageHeader` is the hero band on
every route, and `Pitch` renders three variants (`why-choose`, `process`, `values`).

- **Home (`/`):** PageHeader → Marquee → About → Services → Why Choose Us (Pitch) →
  Projects → Testimonials → Products → Contact.
- **Services (`/services`):** PageHeader → Marquee → Services → Process (Pitch) →
  Testimonials → FAQ → Showreel → Products → Contact.
- **Service detail (`/services/[slug]`):** PageHeader (the `/services` hero) → Marquee →
  ServiceOverview (header, photo, included, what to expect, ideal for) → Projects (the service's six closest
  jobs) → FAQ → Products (the service's shop category) → Contact.
- **Shop (`/shop`):** PageHeader → Marquee → ShopCatalog (search / category / sort) →
  Brands → Contact.
- **Product detail (`/shop/[slug]`):** PageHeader → Marquee → ProductOverview → ProductInfo
  (description / specifications / features) → Results → Products → Contact.
- **Projects (`/projects`):** PageHeader → Marquee → Projects → Testimonials → FAQ →
  Products → Contact.
- **Areas (`/areas`):** PageHeader → Marquee → ServiceAreas → Products → Contact.
- **About (`/about`):** PageHeader → Marquee → About → Values (Pitch) → Projects →
  Testimonials → FAQ → Products → Contact.
- **Legal (`/privacy`, `/terms`, `/accessibility`):** PageHeader → Marquee → Legal →
  Products → Contact.
- **404:** inside a locale, `[locale]/not-found.tsx`: PageHeader (back home + services) →
  Marquee → Products → Brands → Contact. URLs the proxy leaves without a locale (e.g.
  `/file.html`) get `global-not-found.tsx`: the hero alone, in the default locale.

The dynamic routes — `services/[slug]` and `shop/[slug]` — enumerate a **fixed** set of
valid slugs from `src/data/` via `generateStaticParams` and set `dynamicParams = false`, so
any unknown slug 404s. There is no free-form slug generation.

> A localized 404 reached through `notFound()` arrives as an empty server shell drawn in the
> browser: an open Next.js bug ([#99287](https://github.com/vercel/next.js/issues/99287)).

## Theming

Theming is CSS-first in [`src/app/globals.css`](src/app/globals.css):

- Brand colors are **primitives** declared as `--color-<name>` under `@theme`; the default
  Tailwind palette is reset (`--color-*: initial`), so only the project's colors exist.
- Runtime semantic roles (`--surface-base`, `--surface-panel`, `--surface-muted`,
  `--foreground`, `--foreground-muted`, `--line`) reference those primitives; `@theme inline`
  aliases them to generated color utilities (`bg-surface-panel`, `text-foreground`,
  `text-foreground-muted`, `border-line`, `bg-primary`…).
- **One theme, light** — the roles are defined light on `:root`; `.theme-dark` pins the
  dark roles on a subtree that sits on a dark surface or a photo (navbar, hero, contact
  panel, footer, viewer). `desk:` (lg width with a mouse), `desk-full:` (desk at a 100%
  OS scale) and `desk-scaled:` (desk at 125–175%) are defined with `@custom-variant`. The root font size is 16px everywhere; at a
  125–175% OS scale it also follows the viewport height so short desktop windows keep the
  1920×945 look, and `desk-full:` carries the larger desktop reading sizes.
- The layering scale is `--z-index-*` under `@theme`, used as `z-behind`, `z-dropdown`,
  `z-overlay` and `z-modal`.
- The type scale is `@theme` too: fluid `--text-*` sizes, `--leading-heading` and
  `--tracking-wide` / `--tracking-subtle`, read by `Title`, `Text` and `TextNumber`
  (`text-body`, `leading-heading`, `tracking-wide`…).
- Base resets live in `@layer base`, component classes in `@layer components`, and custom
  utilities (e.g. hero overlays) are declared with `@utility`.

Style components with the existing semantic utilities/tokens; do not hand-roll
`bg-[var(--…)]` / `text-[var(--…)]` when a matching utility already exists.

## Accessibility

The UI follows a consistent set of accessibility conventions (the enforced list lives in
[`.claude/rules/accessibility.md`](.claude/rules/accessibility.md)):

- **Semantic landmarks** throughout — `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`,
  `<article>` for cards, and `<figure>`/`<blockquote>` for testimonials and the viewer.
- **Heading hierarchy** via the `Title` component's `as` prop: one `h1` per page, `h2` for
  section headings, `h3` for card and panel titles (size is a separate prop).
- **Icon-only controls** carry an i18n `aria-label`; purely decorative icons are
  `aria-hidden`.
- **Reduced motion** is honored in both CSS (the `prefers-reduced-motion` block in
  `globals.css`) and JS (carousel autoplay guards on `matchMedia`).
- **`<html lang>`** tracks the active locale, and forms label inputs via `htmlFor`/`id`.

- **Keyboard and focus:** a skip link to `#main` is the first tab stop, navigation marks the
  current page with `aria-current`, controls show a `focus-visible` ring, and dialogs move
  focus in, make the page behind `inert` and close on `Escape`.

What to check on new UI, and what the client chose to keep, lives in the
`accessibility-review` skill.

## Getting Started

Requires Node.js 26 (`engines` in `package.json` pins `26.x`, which the deploy builders also
read to pick their Node version) and pnpm. Node 25+ no longer bundles corepack, so run
`npm install -g corepack && corepack enable pnpm` once; it picks up the pinned `pnpm@10.34.9`.
Manage dependencies with **pnpm**, not npm or yarn.

```bash
pnpm install
pnpm dev      # i18n builder (watch) + next dev → http://localhost:3000
```

`messages/{en,es}.json` are generated and gitignored; `pnpm dev` and `pnpm build` run the
i18n builder first, so a clean clone works without a separate build step.

### Scripts

| Command             | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `pnpm dev`          | i18n builder (watch) + Next dev server, concurrently      |
| `pnpm build`        | Compile messages, then production build                   |
| `pnpm start`        | Serve the production build                                |
| `pnpm i18n:build`   | Compile `messages/{en,es}.json` from the split sources    |
| `pnpm lint`         | ESLint (flat config)                                      |
| `pnpm format`       | Format the repo with Prettier                             |
| `pnpm format:check` | Check formatting without writing                          |
| `pnpm knip`         | Report unused files, dependencies and exports             |
| `pnpm arch`         | Enforce architecture boundaries + no cycles (dep-cruiser) |
| `pnpm check`        | Run `knip` and `dependency-cruiser` together              |

## Quality gates

- **`pnpm knip`** flags unused files, dependencies and exports. Entry points (Next.js
  pages, `src/proxy.ts`, `src/i18n/request.ts`, the `i18n-builder`) are auto-detected;
  [`knip.json`](knip.json) adds a single ignore, `.claude/**` (Claude Code tooling).
- **`pnpm arch`** ([`.dependency-cruiser.cjs`](.dependency-cruiser.cjs)) validates the tier
  boundaries listed above plus no-circular and no-unresolvable, resolving `@/*` through
  `tsconfig.json`.
- **`pnpm check`** runs Knip and dependency-cruiser together.
- **`pnpm exec playwright test`** runs full-page visual regression
  ([`playwright.config.ts`](playwright.config.ts), specs in `e2e/`): 10 routes × EN/ES ×
  desktop/mobile against a production build on port 3100, with baselines in
  `e2e/__screenshots__/`. Update intentional changes with `--update-snapshots`.
- **`pnpm lint`** uses the ESLint flat config
  ([`eslint.config.mjs`](eslint.config.mjs)) from the Next.js docs:
  `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, with
  `eslint-config-prettier` after them.
- **`pnpm format` / `format:check`** run Prettier, configured by
  [`.prettierrc.mjs`](.prettierrc.mjs) (printWidth 110, double quotes, semicolons, trailing
  commas) with `prettier-plugin-tailwindcss` sorting class lists against
  `src/app/globals.css`. `.prettierignore` excludes build output, `node_modules`, the
  generated `messages/*.json`, and the lockfile.
- **Git hooks (Husky,** bootstrapped by the `prepare` script**):** `pre-commit` runs
  **lint-staged** (Prettier on `*.{css,json,md}`; Prettier + `eslint --fix` on
  `*.{js,jsx,ts,tsx,mjs,cjs}`); `commit-msg` runs **commitlint**
  (`@commitlint/config-conventional`).

There is no standalone typecheck script; TypeScript is checked as part of `next build`.
If you invoke `tsc` directly, run `pnpm i18n:build` first so the generated `messages/*.json`
(referenced by `src/global.d.ts` and `src/i18n/request.ts`) exist.

## Customizing for the Client

- **Copy / translations:** edit the split JSON in `i18n-builder/messages/`. Adding a locale:
  see [Content model & i18n](#content-model--i18n).
- **Company details:** edit `company` in [`src/data/site.ts`](src/data/site.ts) (name,
  phone, WhatsApp, email, address, hours, offices, figures, social profiles, builder credit,
  lead email time zone). The name reaches every page title and description through
  `{name}`; it is written out in two testimonial quotes and the shop copy (the "Roofpro 1
  Year" warranty and product texts read with `t.raw`, which does not interpolate), so a
  rename edits those by hand.
- **Section content (icons / images / keys):** edit `src/data/shared-sections/*` and
  `src/data/features/*`.
- **Navigation & shell:** edit [`src/data/global/layout.ts`](src/data/global/layout.ts)
  (navbar links, footer columns, floating-contact actions).
- **Brand colors / fonts:** edit the `@theme` block in
  [`src/app/globals.css`](src/app/globals.css) and the fonts in
  [`src/app/styles/fonts.ts`](src/app/styles/fonts.ts).
- **Photography:** drop `.webp` images into `public/images/` and update the paths in
  `src/data/`. Next serves them as WebP, its default output format, so
  [`next.config.ts`](next.config.ts) sets none.

### Open client items

Phone, WhatsApp, address and hours are the company's real ones. Still to settle:

- **Brand accounts in [`src/data/site.ts`](src/data/site.ts):** the four social profiles and
  `info@roofpro.com` are the brand's reserved names and may not exist yet.
- **Domain:** `company.siteUrl` is the current `vercel.app` address; a custom domain changes
  that one value (it feeds `metadataBase`, canonicals, the sitemap and structured data).
- **Contact form email:** the form posts to `src/app/api/contact/route.ts` (Node.js
  runtime) which sends through Amazon SES. Set `AWS_REGION`, `SES_FROM`, `CONTACT_TO` and
  the AWS credentials (see [`.env.example`](.env.example)) and verify an SES identity;
  without them the API answers 502 and the form shows its error message. Hardening:
  honeypot, time-trap, origin check, and an in-memory rate limit (the server runs as one
  process, so one map sees every request).
- **Shop galleries:** some products still borrow other products' photos until their own
  shots arrive (tracked in `.claude/MEMORY.md`).

## Deployment

Production runs on a VPS (Contabo, Dokploy on Docker Swarm, Traefik in front) from a private
repo that holds snapshots of this repo's `main`; the SES and AWS variables live in Dokploy.

- **Image:** Dokploy builds the [`Dockerfile`](Dockerfile) in three stages (dependencies
  from the lockfile, `pnpm build`, then the runner) on Node 26.15.0 slim with pnpm 10.34.9.
  The runner holds the Next.js `standalone` server plus what it does not trace on its own
  (`.next/static`, `public/`, the share card fonts) and runs `node server.js` as the
  unprivileged `node` user on port 3000. `output: "standalone"` in `next.config.ts` feeds
  it; Vercel ignores both.
- **Health and rollouts:** the image's `HEALTHCHECK` and the Swarm health check call
  [`/api/health`](src/app/api/health/route.ts). Updates start the new container first
  (`start-first`) and roll back to the previous one if it never turns healthy, so a deploy
  has no downtime. The service is capped at 1 GB of memory (256 MB reserved).
- **Image cache:** optimized images persist across deploys in the `roofpro-image-cache`
  volume on `/app/.next/cache/images`, owned by uid 1000 (`node`).

Pull requests also get a Vercel preview build, which works as the build check before
merging. The known routes and
every slug enumerated by `generateStaticParams` are statically prerendered for the
supported locales (`en`, `es`).

[`next.config.ts`](next.config.ts) sends security headers on every response: the Next.js
docs' "Without Nonces" Content Security Policy (nonces would end static rendering), plus the
offices map's tile host in `connect-src` and MapLibre's `worker-src 'self'`
(`upgrade-insecure-requests` is left out in development, which serves plain http);
`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and HSTS with
`includeSubDomains; preload`. `X-Powered-By` is off. Changing the map provider
(`styleUrl` in `src/data/features/service-areas.ts`) means updating `connect-src`.

## Development notes

Development is assisted by Claude Code. [`CLAUDE.md`](CLAUDE.md) is the entry point; coding
conventions live in [`.claude/rules/`](.claude/rules/) (architecture, code style,
components, styling, images, data & i18n, copy, accessibility) and repeatable workflows in
[`.claude/skills/`](.claude/skills/) (verifying-changes, updating-copy, responsive-review,
accessibility-review, reviewing-comments, shipping-changes). Browser-facing checks use MCP servers as development-time tooling —
Chrome DevTools for navigation, responsive checks, debugging, inspection and performance,
and Next DevTools for the dev server's own diagnostics. These are not project dependencies.
