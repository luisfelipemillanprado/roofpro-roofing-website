import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  /* fadeUp for copy blocks, rise for cards */
  motion?: "fadeUp" | "rise";
  /* pace by the content's role; none is the default 0.6s with a 70ms stagger */
  tempo?: "hero" | "walk" | "immersive" | "alive" | "gravity" | "crescendo" | "resolution";
  /* position in its group, multiplied by the tempo's stagger */
  order?: number;
  /* a grid that fills its slot, so the child stretches like the grid item it replaces */
  fill?: boolean;
}
