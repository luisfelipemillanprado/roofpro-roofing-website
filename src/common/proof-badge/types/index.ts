import type { ReactNode } from "react";

export interface ProofBadgeProps {
  value: string; /* the figure: a score or a count */
  caption: string; /* what the figure counts */
  stars?: number; /* only for a real rating: fills the stars up to it */
  children: ReactNode; /* the mark on the left: a logo or an icon */
}
