import type { ReactNode } from "react";

export type SectionWrapperTone = "base" | "muted";

/* alternate: shingles or interlocking by position (page css); pantiles: the contact's own */
type SectionWrapperBackdrop = "alternate" | "pantiles";

export interface SectionWrapperProps {
  children: ReactNode;
  tone?: SectionWrapperTone;
  id?: string;
  backdrop?: SectionWrapperBackdrop /* texture behind the content; the page shows it on every other section */;
}
