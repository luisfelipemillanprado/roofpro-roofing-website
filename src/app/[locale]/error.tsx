"use client";

import { useEffect } from "react";
import { ErrorView } from "@/shared-sections/error/components/ErrorView";

/* page-level boundary: navbar and footer stay, the failed page gets a retry */
export default function LocaleError({ error, retry }: { error: unknown; retry: () => void }) {
  /* the real cause still reaches the console; the hero replaces the page, so show it from the top */
  useEffect(() => {
    console.error(error);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [error]);

  return <ErrorView retry={retry} />;
}
