"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* masks already requested: kept alive until loaded, never asked twice */
const preloaded = new Map<string, HTMLImageElement>();

/* after load, when idle: fetch the other theme's masks of this page's backdrops, so a switch (even offline) finds them */
export const usePreloadOtherThemeBackdrops = (theme: string | undefined) => {
  const pathname = usePathname();

  useEffect(() => {
    /* save-data asked for no extra bytes; not in the dom lib types yet */
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!theme || connection?.saveData) return;
    const other = theme === "light" ? "dark" : "light";
    let cancelled = false;

    const preload = () => {
      if (cancelled) return;
      document.querySelectorAll<HTMLElement>("[data-backdrop-layer]").forEach((layer) => {
        if (getComputedStyle(layer).display === "none") return;
        const url = layer.style.getPropertyValue(`--backdrop-${other}`).match(/url\((.+)\)/)?.[1];
        if (!url || preloaded.has(url)) return;
        const image = new Image();
        image.crossOrigin = "anonymous"; /* css fetches masks in cors mode; only a cors request is reused */
        image.src = url;
        preloaded.set(url, image);
      });
    };
    const schedule = () =>
      "requestIdleCallback" in window ? requestIdleCallback(preload) : setTimeout(preload, 1);

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
    };
  }, [theme, pathname]);
};
