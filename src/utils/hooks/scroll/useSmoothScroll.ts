"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/* the longest touch fling, in screens: Lenis's own inertia has no ceiling and outran the paint */
const FLING_MAX_SCREENS = 2.2;

/* Lenis glides the wheel and trackpad, drags the page with the finger and flings it on release */
export const useSmoothScroll = () => {
  useEffect(() => {
    /* reduced motion keeps the browser's own scroll, untouched */
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* TEST ONLY: ?scroll=lenis | sin-nested | nativo, kept for the session, shown in a corner badge */
    const asked = new URLSearchParams(location.search).get("scroll");
    if (asked) sessionStorage.setItem("scroll-mode", asked);
    const mode = sessionStorage.getItem("scroll-mode") ?? "lenis";
    const badge = document.createElement("div");
    badge.textContent = `scroll: ${mode}`;
    badge.style.cssText =
      "position:fixed;top:0.5rem;left:0.5rem;z-index:2147483647;padding:0.25rem 0.5rem;border-radius:0.5rem;background:#111c;color:#fff;font:0.75rem system-ui;pointer-events:none";
    document.body.append(badge);
    if (mode === "nativo") return () => badge.remove();

    /* a pinch, or the rest of a gesture that began as one, belongs to the browser */
    let pinching = false;

    const lenis: Lenis = new Lenis({
      /* about 60% in 100ms, settled by 0.6s */
      lerp: 0.15,
      /* the finger drives the page 1:1, and the release hands over to Lenis's own inertia */
      syncTouch: true,
      autoRaf: true,
      /* pauses while a dialog or the mobile menu locks the page through the html overflow */
      autoToggle: true,
      /* the side-scrolling strips (tabs, shop categories) keep their native swipe; dialogs and the menu stop lenis */
      allowNestedScroll: mode !== "sin-nested",
      /* a link to another page drops the glide still in flight */
      stopInertiaOnNavigate: true,
      virtualScroll: ({ event }) => {
        if (!("touches" in event)) return true;
        if (event.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.01) pinching = true;
        if (event.type === "touchend" && !event.touches.length) {
          const wasPinching = pinching;
          pinching = false;
          if (wasPinching) return false;
          /* inertia travels velocity ** 1.7 px, so a capped velocity caps the fling */
          const ceiling = (window.innerHeight * FLING_MAX_SCREENS) ** (1 / 1.7);
          lenis.velocity = Math.max(-ceiling, Math.min(lenis.velocity, ceiling));
        }
        return !pinching;
      },
    });

    /* a press or a key (a link, the scrollbar, page down) takes over from the glide in flight */
    const listeners = new AbortController();
    const takeOver = () => lenis.reset();
    window.addEventListener("pointerdown", takeOver, { signal: listeners.signal });
    window.addEventListener("keydown", takeOver, { signal: listeners.signal });

    return () => {
      listeners.abort();
      lenis.destroy();
      badge.remove();
    };
  }, []);
};
