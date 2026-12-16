import { Inter, Plus_Jakarta_Sans } from "next/font/google";

/* variable fonts, loaded once: shared by the root layout and the global 404 */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/* headings only: not preloaded, so on a slow link Inter and the css arrive first; it swaps in when ready */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  preload: false,
});
