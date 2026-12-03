import { shopProductsData } from "@/data/features/shop/products";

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
  /* rating badge: score, the shop catalog's size with a + suffix, then its label by key */
  badge: { score: 4.7, key: "badge", count: `${shopProductsData.items.length}+` },
  /* teaser picks by slug: shingles lead, then a spread, since the catalog is ordered in blocks */
  featured: [
    "timberline-hdz-pewter-gray",
    "steeldash-snap-lock-slate-gray",
    "dupont-tyvek-120",
    "broan-634",
    "oatey-11872",
    "titebond-61001",
  ],
} as const;
