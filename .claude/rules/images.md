---
paths:
  - "src/**/*.tsx"
  - "src/data/**/*.ts"
---

# Images

- User-provided images are always **`.webp`** — reference paths with `.webp`, never
  `.jpg`/`.png`.
- **Every image renders through `Media`** (`src/common/media/`), the only file that imports
  `next/image`. It always uses `fill` (never bare `width`/`height`); photos get
  `placeholder="blur"` with a blur from `src/data/blurs.ts` (their own in `photoBlurs`, else
  the flat tone), the small kinds none. The two hero photos are the exception: `heroPreviews`
  holds a 160px copy already blurred, used as is, because the framework's own blur smears the
  scene at full width. A new hero photo needs its own entry there. Callers pass `src`, `alt`, `sizes` and a `shape`;
  `shape="fill"` lets the parent's sized box own the size.
- **`kind` sets the fit and the blur:** `photo` (default: `object-cover`, zooms under a
  hovered `group`, blurred while it loads), `avatar` (cover), `mark` and `logo`
  (`object-contain`); avatars, marks and logos are too small for a blur to show, so they
  load bare. Pick it by what the picture is.
- **`eager` only where lazy loading fails or hurts:** `"high"` for the hero (the largest
  paint), `"low"` for the brand marquee (a clipped track moved by transform never
  intersects). Everything else stays lazy.
- Not `Media`, by nature: the OG image's `<img>` (rendered by `next/og`), `<video>` (its
  poster is a `Media`), the CSS-mask backdrops and the metadata icons.
