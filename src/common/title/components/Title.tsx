import clsx from "clsx";
import type {
  TitleProps,
  TitleSize,
  TitleTone,
  TitleWeight,
  TitleAccentTone,
  TitleLines,
} from "@/common/title/types";

const sizes: Record<TitleSize, string> = {
  display:
    "text-display sm:text-display-sm desk:text-display-desk leading-none [&>.block]:mt-[0.06em] desk:[&>.block]:mt-0 desk-full:[&>.block]:mt-[0.06em]" /* hero h1: fixed from sm, grows on desk, follows short screens; lines a touch apart but on a scaled desktop */,
  banner:
    "text-banner sm:text-section-sm lg:text-banner-lg leading-heading desk-full:text-section-lg" /* CTA banner h2; the section size on desk-full */,
  section: "text-section sm:text-section-sm lg:text-section-lg leading-heading" /* section headings */,
  feature: "text-feature leading-heading" /* service detail included panel, legal page section headings */,
  card: "text-card leading-heading" /* service, product, project and icon card titles */,
  panel: "text-subhead leading-heading" /* block headings inside the shop tabs */,
  micro: "text-body leading-heading" /* footer columns */,
};

const tones: Record<TitleTone, string> = {
  default: "text-foreground" /* theme-aware: white in dark, neutral black in light */,
  white: "text-white" /* forced white off theme-dark — titles over images */,
};

const weights: Record<TitleWeight, string> = {
  bold: "font-bold" /* cards and micro titles */,
  extrabold: "font-extrabold" /* hero, page, section headings */,
};

const accentTones: Record<TitleAccentTone, string> = {
  primary: "text-heading-accent" /* the common case: the eyebrow's gold, darker in light */,
  faint: "text-white/35" /* hero accent */,
};

/* break after the lead: shown where the title runs as two plain lines */
const leadBreaks: Record<TitleLines, string> = {
  "rise-sm": "sm:max-md:hidden",
  "rise-sm-md-xl": "sm:max-lg:hidden xl:hidden",
  "flow-sm-lg": "sm:max-md:hidden lg:hidden" /* two lines below sm and md–lg, one from lg */,
};

/* break after the rise word: shown where that word ends line 1 */
const riseBreaks: Record<TitleLines, string> = {
  "rise-sm": "hidden sm:max-md:inline",
  "rise-sm-md-xl": "hidden sm:max-lg:inline xl:inline",
  "flow-sm-lg": "hidden",
};

export const Title = ({
  as: Tag = "h2",
  size = "section",
  tone = "default",
  weight = "extrabold",
  tracking = false,
  truncate = false,
  text,
  accent,
  accentTone = "primary",
  rise,
  lines,
  visuallyHidden = false,
}: TitleProps) => (
  <Tag
    className={clsx(
      sizes[size],
      tones[tone],
      weights[weight],
      tracking && "tracking-wide",
      truncate && "truncate",
      visuallyHidden && "sr-only",
    )}
  >
    <span>{text}</span>
    {accent &&
      (lines ? (
        /* the two breaks never show together, so an empty rise leaves plain two lines */
        <>
          {" "}
          <br className={leadBreaks[lines]} />
          {rise && <span className={accentTones[accentTone]}>{rise}</span>}{" "}
          <br className={riseBreaks[lines]} />
          <span className={accentTones[accentTone]}>{accent}</span>
        </>
      ) : (
        <>
          {/* keeps the words apart for screen readers and copy */}{" "}
          <span className={clsx("block", accentTones[accentTone])}>{accent}</span>
        </>
      ))}
  </Tag>
);
