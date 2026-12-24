import clsx from "clsx";
import type { TextProps, TextSize, TextTone, TextTracking, TextWeight } from "@/common/text/types";

const sizes: Record<TextSize, string> = {
  tile: "text-lg leading-relaxed" /* 18px — the service detail years tile labels, shown from lg only */,
  subhead:
    "text-subhead leading-relaxed" /* FAQ questions, shop tab labels, shop sort label, product spec values and assurance titles */,
  intro:
    "text-intro leading-relaxed" /* hero, section and 404 descriptions: a step over the body on desktop */,
  lead: "text-lead leading-relaxed" /* footer tagline, shop tabs, legal page prose, hero banner pitch */,
  body: "text-body leading-relaxed" /* card body, buttons, navbar, footer, hero rating, contact phone, shop tab prose, product price unit, stock, rating and about pills */,
  caption:
    "text-caption leading-relaxed" /* marquee, stat and rating badge captions, contact/years labels, shop card meta (brand, stock, rating, unit), icon highlights, shop category chips, assurance descriptions, hero availability badge, navbar locale code */,
  eyebrow: "text-eyebrow leading-relaxed" /* section eyebrows */,
  label: "text-label leading-relaxed" /* hero material labels */,
};

const tones: Record<TextTone, string> = {
  default: "text-foreground" /* navy/white per theme — phone, mobile menu, shop sort label and options */,
  muted: "text-foreground-muted" /* slate/stone — descriptions (most common) */,
  white: "text-white" /* badges over dark imagery (hero, marquee), the chosen product tab */,
  primary: "text-primary" /* accent labels — icon card highlights */,
  accent: "text-heading-accent" /* section eyebrows — darker gold in light */,
};

const weights: Record<TextWeight, string> = {
  medium: "font-medium" /* navbar links */,
  semibold: "font-semibold" /* buttons, badges, emphasized copy */,
  bold: "font-bold" /* titles, eyebrows and short emphasis labels */,
};

const trackings: Record<TextTracking, string> = {
  wide: "tracking-wide" /* eyebrows and badges */,
  subtle:
    "tracking-subtle" /* short labels, e.g. the locale code, availability badge, contact card, years badge */,
};

export const Text = ({
  as: Tag = "p",
  size = "body",
  tone = "default",
  weight,
  tracking,
  truncate = false,
  balanced = false,
  text,
}: TextProps) => (
  <Tag
    className={clsx(
      sizes[size],
      tones[tone],
      weight && weights[weight],
      tracking && trackings[tracking],
      truncate && "truncate",
      balanced && "text-balance",
    )}
  >
    {text}
  </Tag>
);
