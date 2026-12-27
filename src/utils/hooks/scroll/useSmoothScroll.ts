"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/* Lenis at its factory values drives the wheel, the trackpad and the finger; reduced motion stays native */
export const useSmoothScroll = () => {
  useEffect(() => {
    /* Firefox keeps its own scroll: Lenis's non-passive listeners held it back (Firefox on iOS says FxiOS, a WebKit) */
    if (navigator.userAgent.includes("Firefox/")) return;

    /* its own frame loop, a pause while a dialog or the menu locks the page, and the finger handed to it */
    const lenis = new Lenis({ autoRaf: true, autoToggle: true, syncTouch: true });
    return () => lenis.destroy();
  }, []);
};
