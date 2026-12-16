import type { SectionWrapperTone } from "@/common/section-wrapper/types";
import type { shopProductsData } from "@/data/features/shop/products";

type ProductCategory = (typeof shopProductsData.items)[number]["category"];

export interface ProductsProps {
  tone?: SectionWrapperTone /* section surface; keeps page section alternation correct */;
  limit?: number;
  category?: ProductCategory /* a service's own shelf instead of the featured picks */;
}
