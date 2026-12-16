/* the artwork a section (or the footer) paints behind its content */
export type BackdropPattern = "interlocking" | "shingles" | "pantiles" | "roof";

export interface BackdropProps {
  pattern: BackdropPattern;
}
