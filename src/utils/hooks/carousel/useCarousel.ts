import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Carousel } from "@/utils/hooks/carousel/types";

/* carousel state: a looping track stepped by hand, opening on a given slide */
export const useCarousel = (startSnap: number): Carousel => {
  /* reduced motion keeps the snapping but drops the travel */
  const reducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* centre-aligned so the neighbouring slides peek at both edges */
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    startSnap,
    ...(reducedMotion ? { duration: 0 } : {}),
  });

  /* seeded so the caption matches the opening slide on the first frame */
  const [selectedIndex, setSelectedIndex] = useState(startSnap);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedSnap());
    emblaApi.on("reinit", onSelect).on("select", onSelect);
    return () => {
      emblaApi.off("reinit", onSelect).off("select", onSelect);
    };
  }, [emblaApi]);

  const goToPrev = useCallback(() => emblaApi?.goToPrev(), [emblaApi]);
  const goToNext = useCallback(() => emblaApi?.goToNext(), [emblaApi]);

  return { emblaRef, selectedIndex, goToPrev, goToNext };
};
