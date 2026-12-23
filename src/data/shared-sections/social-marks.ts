import { company } from "@/data/site";

/* network logos and the profile each badge opens: the section badges pick one each, the testimonial cards carry Google's */
export const socialMarksData = {
  google: { name: "Google", logo: "/images/google/google.webp", href: company.googleHref },
  facebook: { name: "Facebook", logo: "/images/social/facebook.webp", href: company.facebookHref },
  instagram: { name: "Instagram", logo: "/images/social/instagram.webp", href: company.instagramHref },
  trustpilot: { name: "Trustpilot", logo: "/images/social/trustpilot.webp", href: company.trustpilotHref },
} as const;
