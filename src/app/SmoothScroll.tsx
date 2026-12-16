"use client";

import { useSmoothScroll } from "@/utils/hooks/scroll/useSmoothScroll";

/* mounts the page's smooth wheel and touch scrolling; renders nothing */
export const SmoothScroll = () => {
  useSmoothScroll();
  return null;
};
