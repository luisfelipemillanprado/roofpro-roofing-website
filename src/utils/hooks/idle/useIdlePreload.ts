"use client";

import { useEffect } from "react";

/* warms a lazy chunk once the browser is idle, so its first open is as quick as before */
export const useIdlePreload = (load: () => Promise<unknown>) => {
  useEffect(() => {
    /* Safari has no requestIdleCallback: a short wait stands in for it */
    if (!("requestIdleCallback" in window)) {
      const timer = setTimeout(load, 2000);
      return () => clearTimeout(timer);
    }
    const handle = requestIdleCallback(() => void load());
    return () => cancelIdleCallback(handle);
  }, [load]);
};
