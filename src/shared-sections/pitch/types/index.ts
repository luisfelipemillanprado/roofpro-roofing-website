import type { ReactNode } from "react";
import type { SectionWrapperTone } from "@/common/section-wrapper/types";

/* i18n group + data bundle to render */
type PitchVariant = "why-choose" | "process" | "values";

export interface PitchProps {
  variant: PitchVariant;
  tone?: SectionWrapperTone /* section surface; keeps page section alternation correct */;
}

export interface PitchWrapperProps {
  heading: ReactNode;
  stats: ReactNode;
  action: ReactNode;
  /* right column content */
  children: ReactNode;
}
