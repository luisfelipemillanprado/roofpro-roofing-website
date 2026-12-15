"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useSmoothScroll } from "@/utils/hooks/scroll/useSmoothScroll";
import type { ProvidersProps } from "@/app/types";

/* theme provider (the choice persists in localStorage across locales) and the page's smooth wheel */
export const Providers = ({ children, themeProps }: ProvidersProps) => {
  useSmoothScroll();

  return (
    <NextThemesProvider
      {...themeProps}
      /* next docs InlineScript: runs from the server html, inert when the client renders it */
      scriptProps={{ type: typeof window === "undefined" ? "text/javascript" : "text/plain" }}
    >
      {children}
    </NextThemesProvider>
  );
};
