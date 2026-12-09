import { company } from "@/data/site";

/* Pitch section: per-variant bundles (icons/hrefs/stat values), text by full key */
export const pitchData = {
  "why-choose": {
    stats: [
      { key: "why-choose.stats.years", icon: "calendar", value: `${company.yearsExperience}+` },
      { key: "why-choose.stats.projects", icon: "hammer", value: `${company.projectsCompleted}+` },
      { key: "why-choose.stats.roofers", icon: "hardhat", value: `${company.certifiedRoofers}+` },
      /* 4th stat: fills the 2x2 on desktop, hidden on mobile */
      { key: "why-choose.stats.rating", icon: "star", value: `${company.googleScore}` },
    ],
    /* section CTA: i18n key (text) + href (destination) */
    ctaHref: { key: "why-choose.action.viewDetails", href: "/about" },
    items: [
      { key: "why-choose.items.emergency", icon: "phone" },
      { key: "why-choose.items.materials", icon: "layers" },
      { key: "why-choose.items.pricing", icon: "dollar" },
      { key: "why-choose.items.licensed", icon: "shield" },
    ],
  },
  process: {
    stats: [
      { key: "process.stats.inspection", icon: "banknote", value: "$0" },
      { key: "process.stats.scheduling", icon: "clockRotate", value: "48h" },
      { key: "process.stats.warranty", icon: "badgeCheck", value: "10+" },
      /* 4th stat: fills the 2x2 on desktop, hidden on mobile */
      { key: "process.stats.completion", icon: "check", value: "98%" },
    ],
    /* section CTA: i18n key (text) + href (destination) */
    ctaHref: { key: "process.action.contact", href: "#contact" },
    items: [
      { key: "process.items.inspection", icon: "notebookPen" },
      { key: "process.items.quote", icon: "listTodo" },
      { key: "process.items.installation", icon: "hammer" },
      { key: "process.items.warranty", icon: "headset" },
    ],
  },
  values: {
    stats: [
      { key: "values.stats.years", icon: "calendar", value: `${company.yearsExperience}+` },
      { key: "values.stats.bbb", icon: "award", value: "A+" },
      { key: "values.stats.reviews", icon: "users", value: `${company.googleReviews}+` },
      /* 4th stat: fills the 2x2 on desktop, hidden on mobile */
      { key: "values.stats.referrals", icon: "thumbsUp", value: "90%" },
    ],
    /* section CTA: i18n key (text) + href (destination) */
    ctaHref: { key: "values.action.contact", href: "#contact" },
    items: [
      { key: "values.items.quality", icon: "gem" },
      { key: "values.items.safety", icon: "hardhat" },
      { key: "values.items.integrity", icon: "handshake" },
      { key: "values.items.community", icon: "mapPinHouse" },
    ],
  },
} as const;
