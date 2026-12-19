import { company } from "@/data/site";
import { socialMarksData } from "@/data/shared-sections/social-marks";

/* Services section: ordered items (image), text by key */
export const servicesData = {
  heading: {
    eyebrow: "eyebrow",
    titleLead: "titleLead",
    titleRise: "titleRise",
    titleAccent: "titleAccent",
    description: "description",
  },
  /* badge: the Facebook score, where clients recommend a business; label by key */
  badge: { mark: socialMarksData.facebook, score: company.facebookScore, key: "badge" },
  /* CTA per variant: i18n key (text) + href (destination) */
  ctaHref: {
    viewAll: { key: "action.viewAll", href: "/services" },
    contact: { key: "action.contact", href: "#contact" },
  },
  /* slug = detail route id (/services/[slug]); first six lead, shown by the home limit */
  /* productCategory: the shop category its detail page shows */
  items: [
    {
      key: "repair",
      slug: "roof-repair",
      image: "/images/services/roof-repair.webp",
      productCategory: "shingles",
    },
    {
      key: "replacement",
      slug: "roof-replacement",
      image: "/images/services/roof-replacement.webp",
      productCategory: "shingles",
    },
    {
      key: "storm",
      slug: "storm-damage-repair",
      image: "/images/services/storm-damage-repair.webp",
      productCategory: "underlayment",
    },
    {
      key: "inspections",
      slug: "roof-inspections",
      image: "/images/services/roof-inspections.webp",
      productCategory: "tools",
    },
    {
      key: "gutters",
      slug: "gutters",
      image: "/images/services/gutters.webp",
      productCategory: "flashing",
    },
    {
      key: "commercial",
      slug: "commercial-roofing",
      image: "/images/services/commercial-roofing.webp",
      productCategory: "supplies",
    },
    {
      key: "residential",
      slug: "residential-roofing",
      image: "/images/services/residential-roofing.webp",
      productCategory: "shingles",
    },
    {
      key: "metal",
      slug: "metal",
      image: "/images/services/metal.webp",
      productCategory: "metal",
    },
    {
      key: "tile",
      slug: "tile-roofing",
      image: "/images/services/tile-roofing.webp",
      productCategory: "underlayment",
    },
    {
      key: "flat",
      slug: "flat-roofing",
      image: "/images/services/flat-roofing.webp",
      productCategory: "supplies",
    },
    {
      key: "skylights",
      slug: "skylight-installation",
      image: "/images/services/skylight-installation.webp",
      productCategory: "accessories",
    },
    {
      key: "solar",
      slug: "solar-roofing",
      image: "/images/services/solar-roofing.webp",
      productCategory: "accessories",
    },
  ],
} as const;
