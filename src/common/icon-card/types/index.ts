import type { IconBadgeKey } from "@/common/icon-badge/types";

export interface IconCardProps {
  icon: IconBadgeKey;
  title: string;
  description: string;
  highlights?: { label: string; accent: string };
}

/* resolved per-card item for the list */
interface IconCardItem extends Pick<IconCardProps, "icon" | "title" | "description" | "highlights"> {
  key: string;
}

export interface IconCardListProps {
  cards: IconCardItem[];
  stackAtLg?: boolean /* one card per row 1024–1279, where a side column leaves two too narrow */;
}
