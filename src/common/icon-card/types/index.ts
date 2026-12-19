import type { IconBadgeKey } from "@/common/icon-badge/types";

export interface IconCardProps {
  icon: IconBadgeKey;
  title: string;
  description: string;
  highlights?: { label: string; accent: string };
  wideAtLg?: boolean /* icon beside the text 1024–1279, where the pitch cards run half the page wide */;
}

/* resolved per-card item for the list */
interface IconCardItem extends Pick<IconCardProps, "icon" | "title" | "description" | "highlights"> {
  key: string;
}

export interface IconCardListProps {
  cards: IconCardItem[];
  wideAtLg?: IconCardProps["wideAtLg"];
}
