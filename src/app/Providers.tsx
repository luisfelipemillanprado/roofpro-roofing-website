"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ProvidersProps } from "@/app/types";

/* theme provider; the choice persists in localStorage across locales */
export const Providers = ({ children, themeProps }: ProvidersProps) => {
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
