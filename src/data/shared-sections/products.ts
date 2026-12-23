import { socialMarksData } from "@/data/shared-sections/social-marks";

/* Products section: heading + CTA; cards from the shop catalog */
export const productsData = {
  heading: {
    eyebrow: "eyebrow",
    titleLead: "titleLead",
    titleAccent: "titleAccent",
    description: "description",
  },
  /* section CTA: i18n key (text) + href (destination) */
  ctaHref: { key: "action.viewAll", href: "/shop" },
  /* badge: Trustpilot, where shoppers rate a store; the top rating among the featured picks below, label by key */
  badge: { mark: socialMarksData.trustpilot, score: 4.8, key: "badge" },
  /* teaser picks by slug: shingles lead, then a spread, since the catalog is ordered in blocks */
  featured: [
    "timberline-hdz-pewter-gray",
    "steeldash-snap-lock-slate-gray",
    "dupont-tyvek-120",
    "broan-634",
    "oatey-11871",
    "titebond-61001",
  ],
} as const;
