import type { SectionWrapperTone } from "@/common/section-wrapper/types";

export interface ServicesProps {
  variant: "viewAll" | "contact";
  tone?: SectionWrapperTone /* section surface; keeps page section alternation correct */;
  limit?: number;
}
