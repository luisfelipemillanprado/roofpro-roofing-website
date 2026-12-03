import type { ReactNode } from "react";
import type { ThemeProviderProps } from "next-themes";

export interface ProvidersProps {
  children: ReactNode;
  /* Forwarded to next-themes' ThemeProvider */
  themeProps?: ThemeProviderProps;
}
