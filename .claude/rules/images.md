---
paths:
  - "src/**/*.tsx"
  - "src/data/**/*.ts"
---

# Images

- User-provided images are always **`.webp`** — reference paths with `.webp`, never
  `.jpg`/`.png`.
- **Every image renders through `Media`** (`src/common/media/`), the only file that imports
  `next/image`. It always uses `fill` (never bare `width`/`height`) and `placeholder="blur"`
  with a blur from `src/data/blurs.ts`. Callers pass `src`, `alt`, `sizes` and a `shape`;
  `shape="fill"` lets the parent's sized box own the size.
- **`kind` sets the fit and the blur:** `photo` (default: `object-cover`, zooms under a
  hovered `group`), `avatar` (cover), `mark` and `logo` (`object-contain`; `mark` has a
  transparent blur for third-party logos). Pick it by what the picture is.
- **`eager` only where lazy loading fails or hurts:** `"high"` for the hero (the largest
  paint), `"low"` for the brand marquee (a clipped track moved by transform never
  intersects). Everything else stays lazy.
- Not `Media`, by nature: the OG image's `<img>` (rendered by `next/og`), `<video>` (its
  poster is a `Media`), the CSS-mask backdrops and the metadata icons.
