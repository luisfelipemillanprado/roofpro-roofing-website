import type { SocialMarkData } from "@/common/social-mark/types";

export interface RatingBadgeProps {
  mark: SocialMarkData; /* the network it speaks for */
  score?: number; /* shown and starred */
  handle?: string; /* the account, where the network has no score (Instagram) */
  caption: string; /* the line underneath */
}
