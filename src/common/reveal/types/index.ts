import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  /* seconds of delay, to stagger sibling reveals */
  delay?: number;
}
