import type { SectionWrapperTone } from "@/common/section-wrapper/types";

export interface ProductsProps {
  tone?: SectionWrapperTone /* section surface; keeps page section alternation correct */;
  limit?: number;
}
