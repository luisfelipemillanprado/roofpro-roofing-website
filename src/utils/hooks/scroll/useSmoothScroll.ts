"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/* Lenis at its factory settings glides the wheel and trackpad; touch and reduced motion stay native */
export const useSmoothScroll = () => {
  useEffect(() => {
    /* Firefox keeps its own scroll: Lenis's non-passive listeners held it back (Firefox on iOS says FxiOS, a WebKit) */
    if (navigator.userAgent.includes("Firefox/")) return;

    /* the two it needs to run: its own frame loop, and a pause while a dialog or the menu locks the page */
    const lenis = new Lenis({ autoRaf: true, autoToggle: true });
    return () => lenis.destroy();
  }, []);
};
