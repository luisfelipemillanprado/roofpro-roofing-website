"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/* wheel and trackpad glide to their target instead of jumping (about 60% in 100ms, settled by 0.6s); touch too */
export const useSmoothScroll = () => {
  useEffect(() => {
    /* reduced motion keeps the browser's own scroll, untouched */
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.15,
      /* the finger drives the page 1:1, and the release hands over to Lenis's own inertia */
      syncTouch: true,
      autoRaf: true,
      /* pauses while a dialog or the mobile menu locks the page through the html overflow */
      autoToggle: true,
      /* the sort panel, the viewer and other inner scrollers keep their native wheel and swipe */
      allowNestedScroll: true,
      /* a link to another page drops the glide still in flight */
      stopInertiaOnNavigate: true,
    });
    return () => lenis.destroy();
  }, []);
};
