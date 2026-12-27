import type { ReactNode } from "react";
import type { SectionWrapperTone } from "@/common/section-wrapper/types";

export interface AboutProps {
  variant: "learnMore" | "contact";
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
}

export interface YearsBadgeProps {
  value: string;
  line1: string;
  line2: string;
  /* large: fills its slot with bigger, centered text (the service detail corner tile) */
  size?: "base" | "large";
}

export interface ContactCardProps {
  label: string;
  phone: string;
  /* tel: link the whole card dials */
  href: string;
}

interface StatItem {
  key: string;
  value: string;
  label: string;
}

export interface StatsRowProps {
  items: StatItem[];
}

interface SellingPointItem {
  key: string;
  label: string;
}

export interface SellingPointsProps {
  items: SellingPointItem[];
}

export interface ProfileSplitProps {
  /* image side: framed media with two floating overlays */
  media: ReactNode;
  badge: ReactNode;
  contact: ReactNode;
  /* copy side */
  heading: ReactNode;
  points: ReactNode;
  stats: ReactNode;
  action: ReactNode;
}
