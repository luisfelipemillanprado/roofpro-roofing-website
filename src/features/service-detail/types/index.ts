import type { ReactNode } from "react";
import type { servicesData } from "@/data/shared-sections/services";
import type { SectionWrapperTone } from "@/common/section-wrapper/types";

/* every service slug key */
type ServiceDetailKey = (typeof servicesData.items)[number]["key"];

/* service overview: a bento of the cover photo and three lists for one service */
export interface ServiceOverviewProps {
  serviceKey: ServiceDetailKey;
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
}

export interface ServiceCoverProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  badge: ReactNode; /* overhangs the photo's top right corner, as in about */
  contact: ReactNode; /* straddles the photo's bottom edge, as in about */
}

export interface ServicePanelProps {
  title: string;
  tone?: "panel" | "muted";
  children: ReactNode;
}

export interface ServicePointsProps {
  items: string[];
  columns?: 1 | 2; /* 2: side by side wherever the panel is wide enough */
}

export interface ServiceStepsProps {
  items: string[];
}
