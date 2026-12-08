import { company } from "@/data/site";

/* About section: video + badge/contact + stats/points; text by key */
export const aboutData = {
  /* video: ambient loop + poster still + its alt key */
  video: {
    src: "/videos/introduction/video.webm",
    poster: "/videos/introduction/poster.webp",
    altKey: "videoAlt",
  },
  /* image: founder portrait shown on /about in place of the video */
  image: { src: "/images/founder/founder.webp", altKey: "imageAlt" },
  /* badge + contact card: values and the tel link from company, label by key */
  years: { key: "experience", value: `${company.yearsExperience}+` },
  call: { key: "callAnytime", number: company.phone, href: company.phoneHref },
  /* company name: ICU arg for videoAlt + description */
  name: company.name,
  heading: {
    eyebrow: "eyebrow",
    titleLead: "titleLead",
    titleRise: "titleRise",
    titleAccent: "titleAccent",
    description: "description",
  },
  /* points per variant: long and short alternate, so every row opens with its widest pill */
  points: {
    learnMore: [{ key: "residentialCommercial" }, { key: "team" }, { key: "roofTypes" }, { key: "support" }],
    contact: [{ key: "ownCrew" }, { key: "noPrep" }, { key: "roofMatch" }, { key: "presence" }],
  },
  stats: [
    { key: "projects", value: `${company.projectsCompleted}+` },
    { key: "homes", value: `${company.homesProtected}+` },
    { key: "satisfaction", value: `${company.satisfaction}%` },
  ],
  ctaHref: {
    learnMore: { key: "action.viewDetails", href: "/about" },
    contact: { key: "action.contact", href: "#contact" },
  },
} as const;
