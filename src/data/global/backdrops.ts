/* section and footer backdrops: the mask each pattern paints, per theme (a dark twin is smoothed, grained, softer) */
export const backdropsData = {
  octagonal: {
    light: "/images/backdrops/light/octagonal.webp",
    dark: "/images/backdrops/dark/octagonal.webp",
  },
  interlocking: {
    light: "/images/backdrops/light/interlocking.webp",
    dark: "/images/backdrops/dark/interlocking.webp",
  },
  shingles: { light: "/images/backdrops/light/shingles.webp", dark: "/images/backdrops/dark/shingles.webp" },
  pantiles: { light: "/images/backdrops/light/pantiles.webp", dark: "/images/backdrops/dark/pantiles.webp" },
  /* the footer stays dark in both themes, so one dark file serves both */
  roof: { light: "/images/backdrops/dark/roof.webp", dark: "/images/backdrops/dark/roof.webp" },
} as const;
