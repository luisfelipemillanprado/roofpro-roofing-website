/* Locale-independent company facts, ordered by render top to bottom */
export const company = {
  /* metadata: canonical base url for every canonical, hreflang and og:url */
  siteUrl: "https://roofpro-roofing-website.vercel.app",
  /* navbar: brand badge, name, contact phone */
  logo: "/images/logo/logo.webp",
  name: "Roofpro",
  phone: "(305) 206-9717",
  /* hero: availability badge city + social-proof customers count */
  city: "MIAMI, FL" /* hand-cased uppercase for the badge */,
  customersServed: 1500,
  /* marquee: years-in-business figure */
  yearsExperience: 25,
  /* about: stat figures (satisfaction also on the services pitch) */
  projectsCompleted: 1500,
  homesProtected: 1000,
  satisfaction: 98,
  /* why-choose: certified roofers stat figure */
  certifiedRoofers: 40,
  /* pitch stats + testimonials badge: Google rating score and review count */
  googleScore: 4.9,
  googleReviews: 820,
  /* services badge: sample score until the Facebook page exists */
  facebookScore: 4.9,
  /* projects and results badges: the account instagramHref opens */
  instagramHandle: "@roofpro",
  /* areas: branch name and street address, by the key the section's photo and pin share */
  /* no-break spaces keep a multi-word street or city whole when a narrow tile wraps the address */
  offices: {
    northMiami: { name: "North Miami", address: "1250 NE 125th St, North\u00a0Miami, FL 33161" },
    downtownMiami: { name: "Downtown Miami", address: "100 NE 1st Ave, Miami, FL 33132" },
    coralGables: {
      name: "Coral Gables",
      address: "1200\u00a0Ponce\u00a0de\u00a0Leon\u00a0Blvd, Coral\u00a0Gables, FL 33134",
    },
    miamiBeach: { name: "Miami Beach", address: "1688 Alton Rd, Miami\u00a0Beach, FL 33139" },
    hialeah: { name: "Hialeah", address: "1350 W 49th St, Hialeah, FL 33012" },
    westchester: { name: "Westchester", address: "8900 SW 38th St, Miami, FL 33165" },
  },
  /* legal: the jurisdiction the terms name and the courts that hear a dispute */
  state: "Florida",
  county: "Miami-Dade",
  /* footer brand: the roofpro profiles, reserved names until the accounts exist */
  facebookHref: "https://www.facebook.com/roofpro",
  xHref: "https://x.com/roofpro",
  instagramHref: "https://www.instagram.com/roofpro/",
  youtubeHref: "https://www.youtube.com/@roofpro",
  /* section badges: the Google Maps search and the Trustpilot page, samples until the listings exist */
  googleHref: "https://www.google.com/maps/search/?api=1&query=Roofpro+Miami+FL",
  trustpilotHref: "https://www.trustpilot.com/review/roofpro.com",
  /* footer contact: address (the Downtown Miami office in /areas, in parts for structured data) + phone + email + license */
  address: { street: "100 NE 1st Ave", city: "Miami", region: "FL", postalCode: "33132", country: "US" },
  phoneHref: "tel:+13052069717",
  email: "info@roofpro.com",
  emailHref: "mailto:info@roofpro.com",
  license: "CCC1332783" /* florida roofing contractor */,
  /* footer hours: 24h opening and closing times, formatted per locale; null means closed */
  weekdayHours: { open: "07:00", close: "16:00" },
  saturdayHours: null,
  sundayHours: null,
  /* footer credits: the builder the credit names and the site it links to */
  builderName: "Remiux LLC",
  builderHref: "https://remiux.com",
  /* floating contact: whatsapp deep link */
  whatsappHref: "https://wa.me/13052069717",
  /* contact lead email: the business's own zone, whatever zone the server runs in */
  timeZone: "America/New_York",
} as const;
