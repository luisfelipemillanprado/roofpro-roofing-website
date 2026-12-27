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
  `vw`/`svh`/`%` where it must flex. `px` only where an API refuses anything else:
  IntersectionObserver `rootMargin`, MapLibre padding, the OG image. Hand-written hairlines are
  `0.0625rem` (Tailwind's own `border`, `w-px` and `h-px` stay: a rem line blurs on a scaled
  desktop), and `next/image` `sizes` is `rem` too (it reads the browser's 16px, not the page root). A comment may quote the px equivalent (`/* 20px — stats */`).
- **The root font size is 16px on every screen, never a page zoom:** large screens get their
  sizes from tokens, not from a growing root (a 108% root at 1920 read as a zoomed-in site next
  to peer sites). The full-size desktop (`desk-full:`, desk at a 100% OS scale, Macs at 2x
  included) reads a step over the tablets: `--text-body` 16px (paragraphs, menu, buttons),
  `--text-intro` 16.7px (hero, section and 404 descriptions; `lead` stays for the rest), `--text-eyebrow` 13px (fixed per device: 12.4 phones, 12.7 tablets, 12 on Windows 125%, where it follows the scaled root), caption 14px (13.6 on phones), block titles 20px (19.5 on phones),
  `--text-card` 20px (18.5 on phones, 19.2 on tablets), `--text-section-lg` 43px at 1024 growing to 45px at 1920 (section and contact
  titles, never under a tablet's), `--text-banner-lg` 45→47px (the years tile figure),
  the `Container` 1320px (`max-w-330`) and section padding 118px (`py-29.5`) — the client's
  picks; phones and tablets keep their own sizes. On desktop at a 125–175% OS scale
  (`desk-scaled:`, `1.2–1.8dppx`; Macs are 2x and stay out) the root follows the height, `1.8625svh`, floored
  14% under the old width size (the client's pick on Windows 125%, 1536×757: 14.31px), and the
  `desk-full` picks stay out so that screen keeps its scaled look. The hero follows the height everywhere, so navbar, hero and marquee fit one
  desktop screen: its air above and below is `fr` space that gives way down to 1rem, and its
  h1 caps at `desk:…-[min(Lrem, L×1.8625svh)]`. On `desk-full` from `xl` the copy sits a
  fixed 8rem (`gap-x-32`) from the cards and takes the rest of the row, so the 1320 container
  never pushes them apart (about 115px to the eye on every width). The copy column's gaps are even from each
  baseline with the copy a touch further from the title (1920: 37·45·38·38, phones 36·40·36·36,
  tablets 37·41·37·37), and the h1's two lines sit 0.06em apart; a scaled desktop keeps its own. The h1
  holds 73px from `sm` on tablets (`--text-display-sm`) and only grows on desk
  (`--text-display-lg`, 73px at 1024 up to 83.3px from ~1780), so no screen outgrows a larger one;
  the tablet cards are 94% of their first size with the overlap shrunk alike. On desk each card
  size is the smaller of two rules: 3.25× the width-driven title for the middle card (sides and
  overlap in proportion), so it weighs the same next to the title on every screen, and on short
  screens the height (`L×2.118svh` tall, `L×2.277svh` wide and overlap), so it keeps a squarer
  shape near the copy instead of turning flat or drifting away (middle card 256×271 at 1920 and
  235×231 on Windows 100% 1366×645); the hero does not grow.
- **Shadows and dark-piece fills go by role, never the raw scale:** `shadow-raise` (small pieces,
  navbar, FABs), `shadow-card` (cards, media, panels and their controls), `shadow-float` (menus,
  overlapping badges, hovered cards); translucent white on a dark piece is `bg-glass-faint|soft|medium|strong`
  (5/10/15/20%), never `bg-white/5`. Retune a level in its `@theme` token, not per component.
- **Section backdrops are tinted by color alpha, never layer opacity:** each pattern's alpha in
  `Backdrop` is set so its mask ink × alpha matches the interlocking reference (7%), so every
  pattern reads with the same presence; retune it there when an artwork changes.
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
