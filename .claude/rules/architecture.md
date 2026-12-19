# Architecture & tiers

- Components live in **role-based tiers**; the tier folder (not an inner `organisms/`
  folder) sets the role:
  - `common/` — primitives only (atoms + molecules), no domain data.
  - `shared-sections/` — organisms reused by **two or more** routes.
  - `layout/` — app-shell chrome (navbar, footer, floating-contact).
  - `features/<slice>/` — organisms used by a **single** route; the slice is named for the
    route or for the section (`shop`, `service-detail`, `results`, `service-areas`).
  - `utils/` — non-component code that is not data: `utils/hooks/` for every custom hook,
    `utils/helpers/` for pure functions, each file named for what it holds
    (`helpers/price.ts`).
  - `utils/hooks/` — every custom hook, in a folder that states where it belongs, decided by
    its imports: a hook that imports a slice's types lives in that slice's folder
    (`utils/hooks/<slice>/useX.ts` — `carousel`, `image-viewer`, `shop`); a hook that imports
    nothing but React belongs to no slice and is named for what it does
    (`utils/hooks/transition/`, `utils/hooks/viewport/`). Never file a generic
    hook under whichever slice happened to need it first.
  - `utils/hooks/carousel/` — self-contained carousel engine (hooks + their types), no
    app-tier imports.
  - `data/` — non-translatable data/metadata; `i18n/` — locale config (routing, request,
    navigation); `seo/` — page metadata and JSON-LD builders; `app/` — Next.js routing &
    page composition.
- **Enforced import boundaries.** The source of truth is `.dependency-cruiser.cjs`, verified
  by `pnpm arch` (do not infer a boundary that isn't there):
  - `common/` must not import from `shared-sections/`, `layout/`, `features/`, or `app/`.
  - `utils/hooks/carousel/` must not import from any app tier (`common/`,
    `shared-sections/`, `features/`, `layout/`, `app/`, `data/`, `i18n/`, `seo/`).
  - `shared-sections/` and `layout/` must not import from `features/` or `app/`.
  - a `features/<a>/` slice must not import another `features/<b>/`; `features/` must not
    import `app/`.
  - `data/` must not import component runtime from any tier — **`type-only` imports are the
    only allowed exception** (e.g. importing a `*Props`/`*Data` type).
  - `utils/` must not import component runtime from any tier — same `type-only` exception as
    `data/`, which is what lets a hook take its slice's types without coupling its consumers
    to that tier.
  - no circular dependencies; no unresolvable modules.
- Atomic subfolders (`atoms/`/`molecules/`/`organisms/`) appear **only** when a slice truly
  spans multiple tiers; a single-component slice stays flat at `<slice>/components/X.tsx`.
  Promote an organism from `features/` to `shared-sections/` **only** when a real 2nd route
  consumes it — never create shared abstractions preemptively. Demote it back when a page
  change leaves it with one route; its data (`data/features/`) and i18n (`(features)/`)
  move with it, and the namespace stays, since builder groups are stripped.
- **i18n build:** `messages/{en,es}.json` are **generated and gitignored**, compiled by
  `i18n-builder` from the split sources in `i18n-builder/messages/` (the `(global)`,
  `(shared-sections)`, `(features)` folders are builder groups, stripped from the namespace;
  a namespace too big for one file splits into `(group)` subfolders that merge back into it,
  as `shop/(products|catalog|product-detail)/` mirrors the shop's data files). Never
  hand-edit the generated files — edit the split sources and rebuild. The builder is wired
  into `pnpm dev` (watch) and `pnpm build`; run `pnpm i18n:build` before invoking `tsc`
  directly.
