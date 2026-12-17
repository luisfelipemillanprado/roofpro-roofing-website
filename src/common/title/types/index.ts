export type TitleSize = "display" | "banner" | "section" | "cover" | "feature" | "card" | "panel" | "micro";
export type TitleTone = "default" | "white";
export type TitleWeight = "bold" | "extrabold";
export type TitleAccentTone = "primary" | "faint";
/* bands where the rise word ends line 1; flow: no forced break */
export type TitleLines = "rise-sm" | "rise-sm-md-xl" | "rise-lg-flow-sm-xl";

export interface TitleProps {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: TitleSize;
  tone?: TitleTone;
  weight?: TitleWeight;
  tracking?: boolean;
  truncate?: boolean;
  text: string;
  accent?: string;
  accentTone?: TitleAccentTone;
  rise?: string; /* gold word that ends line 1 wherever the line plan lifts it */
  lines?: TitleLines; /* fixed line breaks per breakpoint; omit: the accent always on its own line */
  visuallyHidden?: boolean; /* outline only: read by screen readers, never drawn */
}
