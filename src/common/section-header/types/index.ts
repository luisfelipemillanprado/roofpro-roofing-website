import type { ReactNode } from "react";

/* header: with a CTA; pitch: with stats; profile/product: beside media from lg; banner: contact panel */
export type SectionHeadingLayout = "header" | "pitch" | "profile" | "product" | "banner";

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent: string;
  rise?: string; /* gold word before the accent, ending line 1 where the layout lifts it */
  description: string;
  layout: SectionHeadingLayout;
}

export interface SectionHeaderProps extends Pick<
  SectionHeadingProps,
  "eyebrow" | "title" | "accent" | "rise" | "description"
> {
  children: ReactNode; /* the call to action beside the heading */
  badge?: ReactNode; /* social proof paired with the CTA */
}
