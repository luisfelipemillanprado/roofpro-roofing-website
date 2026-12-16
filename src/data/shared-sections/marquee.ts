import { company } from "@/data/site";

/* Marquee section: ordered badges (semantic icon key); text by key */
export const marqueeData = {
  yearsExperience: company.yearsExperience,
  /* the loop steps one copy, so the other 3 must span the screen: 3 × 1384px (en) covers 4K */
  trackCopies: 4,
  items: [
    { key: "stormReady", icon: "storm" },
    { key: "licensed", icon: "shield" },
    { key: "years", icon: "award" },
    { key: "builtStrong", icon: "strong" },
    { key: "fullService", icon: "wrench" },
  ],
} as const;
