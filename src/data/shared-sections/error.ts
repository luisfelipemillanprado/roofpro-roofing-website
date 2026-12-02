import { pageHeaderData } from "@/data/shared-sections/page-header";

/* error pages: the page header background, a retry and the way back home; text by key */
export const errorData = {
  image: pageHeaderData.images.default,
  heading: { titleLead: "titleLead", titleAccent: "titleAccent", description: "description" },
  /* real button: retries the failed segment, no href */
  cta: { key: "action.retry" },
  /* page CTA: i18n key (text) + href (destination) */
  ctaHref: { key: "action.home", href: "/" },
} as const;
