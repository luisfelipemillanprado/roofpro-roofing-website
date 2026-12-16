---
paths:
  - "src/**/*.tsx"
  - "src/app/globals.css"
---

# Styling & Tailwind v4

- Style with the **generated utilities** (`bg-surface-base`, `bg-surface-panel`,
  `text-foreground`, `border-line`, `bg-primary`, `rounded-card`), **not** arbitrary
  `bg-[var(--…)]`. Spacing too: prefer a generated scale unit (`h-104`, not `h-[26rem]`;
  conversion `rem ÷ 0.25 = unit`); reach for `[…]` only when the value is off-scale.
- **Every length is `rem`** (classes, arbitrary values, `globals.css`), mixed with
  `vw`/`svh`/`%` where it must flex. `px` only for 1px hairlines and APIs that demand
  pixels: IntersectionObserver `rootMargin`, `next/image` `sizes`, MapLibre padding, the
  OG image. A comment may quote the px equivalent (`/* 20px — stats */`).
- **The root font size is fluid on large screens:** 16px up to 1280, growing to 17.28px from
  1792 (the look of a 108% zoom), so everything in `rem` scales with it and `px` does not.
  On desktop (`desk:`, lg width with a mouse) it also follows the height, `1.8625svh`
  (capped at 17.28px from 928px tall), floored at 13px: a short window such as Windows at 125%
  (1536×730) keeps the 1920×945 look instead of overflowing. Proportional, so Ctrl+ never
  shrinks text. A hero length that must keep fitting under the floor adds
  `desk:…-[min(Lrem, L×1.8625svh)]`, or `clamp(min, a·svh − b·rem, Lrem)` with
  `b = a ÷ 1.8625% − L` to squeeze faster; both are no-ops wherever the root is not floored.
  A fixed-px `sizes` whose box is in `rem` follows the same curve
  (`clamp(128px, 102.4px + 2vw, 140.8px)` for an 8rem box) when 10% more would cross an
  image candidate.
- **Shadows and dark-piece fills go by role, never the raw scale:** `shadow-raise` (small pieces,
  navbar, FABs), `shadow-card` (cards, media, panels and their controls), `shadow-float` (menus,
  overlapping badges, hovered cards); translucent white on a dark piece is `bg-glass-faint|soft|medium|strong`
  (5/10/15/20%), never `bg-white/5`. Retune a level in its `@theme` token, not per component.
- **Palette colors are primitives:** every color is `--color-<name>` under `@theme`; theme
  blocks and semantic roles **reference** it with `var(--color-x)` — never hardcode an
  `oklch(…)`/hex literal inline.
- **Prefer CSS grid over flex** (`grid place-items-center`, `grid gap-x`,
  `grid-flow-col` / `grid-cols-[auto_1fr]` for icon+text rows). Use flex only when grid
  genuinely doesn't fit; drop now-inert flex-only utils (`shrink-0`) after converting.
- Converting a horizontal flex row to `grid-flow-col`, add **`justify-start`** (grid's
  `justify-content` defaults to stretch and flings the columns apart). Keep
  `justify-items-start` if the mobile single column must stay content-width.
- **Icon color is self-contained:** put the `text-*` on the icon's own className next to its
  size, never inherit it via `currentColor` from a parent. For hover, use `group` on the
  parent + `group-hover:text-*` (with `transition-colors`) on the icon.
- **Conditional-class spacing gotcha:** `prettier-plugin-tailwindcss` trims spaces inside
  quoted class strings, gluing classes together. Put the join space in the **static**
  template text (before `${`) or in an interpolation; prefer `clsx` for multi-part
  composition.
- **No `backdrop-blur` / `backdrop-filter` on in-page content** — it flickers constantly on
  the animated pages. Use an opaque tint (e.g. `bg-white/10`) instead; layer hints
  (`transform-gpu`, `will-change`) make it worse. (The fixed navbar bar, the open mobile-menu
  overlay and the `Modal` scrim keep theirs — approved exceptions.)
