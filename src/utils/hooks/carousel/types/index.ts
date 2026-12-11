import type { EmblaRootNodeRefType } from "embla-carousel-react";

/* all a carousel view needs; logic lives in the hook */
export interface Carousel {
  emblaRef: EmblaRootNodeRefType;
  selectedIndex: number;
  goToPrev: () => void;
  goToNext: () => void;
}
