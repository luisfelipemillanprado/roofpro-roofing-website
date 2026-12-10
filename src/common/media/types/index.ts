export type MediaShape = "wide" | "feature" | "showcase" | "thumb" | "fill";

/* what the picture is: sets its fit, its blur and whether it zooms */
export type MediaKind = "photo" | "avatar" | "mark" | "logo";

export interface MediaProps {
  src: string;
  alt: string;
  sizes: string;
  shape: MediaShape;
  kind?: MediaKind;
  /* fetched at once instead of lazily, at this priority */
  eager?: "high" | "low";
}
