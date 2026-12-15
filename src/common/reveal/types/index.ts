import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  /* fadeUp for cards and blocks, fromRight slides in from the right */
  motion?: "fadeUp" | "fromRight";
  /* the hero plays from the first paint instead of waiting for the observer */
  hero?: boolean;
  /* position in its group, times the 70ms stagger */
  order?: number;
  /* a grid that fills its slot, so the child stretches like the grid item it replaces */
  fill?: boolean;
  /* shows the content as is, with no entrance */
  skip?: boolean;
}
