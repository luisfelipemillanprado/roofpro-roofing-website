import type { SectionWrapperTone } from "@/common/section-wrapper/types";

export interface ProjectsProps {
  variant: "viewAll" | "contact";
  tone?: SectionWrapperTone; /* section surface; keeps page section alternation correct */
  limit?: number;
  offset?: number; /* skip items so about can show a different six than home */
}
