import type { ReactNode } from "react";
import type { servicesData } from "@/data/shared-sections/services";
import type { SectionWrapperTone } from "@/common/section-wrapper/types";

/* every service slug key */
type ServiceDetailKey = (typeof servicesData.items)[number]["key"];

/* service overview: a mosaic of the cover photo and three lists for one service */
export interface ServiceOverviewProps {
  serviceKey: ServiceDetailKey;
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
}

export interface ServiceCoverProps {
  image: string;
  imageAlt: string;
  badge: ReactNode; /* overhangs the photo's top right corner below lg, as in about */
  contact: ReactNode; /* straddles the photo's bottom edge below lg, as in about */
}

export interface ServicePanelProps {
  title: string;
  children: ReactNode;
}

export interface ServicePointsProps {
  items: string[];
  columns?: 1 | 2; /* 2: side by side from md until lg, where the panel is wide enough */
  numbered?: boolean; /* steps in order: a number in each pill instead of the check */
}
