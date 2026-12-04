export type TitleSize = "display" | "banner" | "section" | "feature" | "card" | "panel" | "micro";
export type TitleTone = "default" | "white";
export type TitleWeight = "bold" | "extrabold";
export type TitleAccentTone = "primary" | "faint";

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
  accentInline?:
    | boolean
    | "until-lg"
    | "until-md"; /* true: joins from sm; until-lg: joins only on tablet; until-md: joins sm–md only */
  visuallyHidden?: boolean; /* outline only: read by screen readers, never drawn */
}
