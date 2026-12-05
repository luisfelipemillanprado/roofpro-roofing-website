/* section and footer backdrops: the mask each pattern paints, per theme (a dark twin is smoothed, grained, softer) */
export const backdropsData = {
  octagonal: { light: "/images/backdrops/octagonal.webp", dark: "/images/backdrops/octagonal-dark.webp" },
  interlocking: {
    light: "/images/backdrops/interlocking.webp",
    dark: "/images/backdrops/interlocking-dark.webp",
  },
  shingles: { light: "/images/backdrops/shingles.webp", dark: "/images/backdrops/shingles-dark.webp" },
  pantiles: { light: "/images/backdrops/pantiles.webp", dark: "/images/backdrops/pantiles-dark.webp" },
  roof: { light: "/images/backdrops/roof.webp", dark: "/images/backdrops/roof.webp" },
} as const;
