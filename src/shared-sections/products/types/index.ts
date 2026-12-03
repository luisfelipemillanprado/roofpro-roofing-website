import type { BackdropPattern } from "@/common/backdrop/types";
import type { SectionWrapperTone } from "@/common/section-wrapper/types";

export interface ProductsProps {
  tone?: SectionWrapperTone /* section surface; keeps page section alternation correct */;
  limit?: number;
  backdrop?: BackdropPattern /* section art; a page sets it to keep its backdrop order */;
}
