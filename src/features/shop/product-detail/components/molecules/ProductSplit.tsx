import type { ProductSplitProps } from "@/features/shop/product-detail/types";

/* product split band: gallery left, heading/points/assurances/stats/action right */
export const ProductSplit = ({ media, heading, points, assurances, stats, action }: ProductSplitProps) => (
  /* halves on every desktop, as in about; under xl the gutter narrows to 34px, so a long product name still holds two lines at 1024 */
  <div className="grid items-center gap-13 lg:grid-cols-2 lg:items-start lg:max-xl:gap-x-8.5">
    {/* gallery side: as tall as the copy and never taller (size containment keeps it from pushing the row) */}
    <div className="lg:self-stretch lg:contain-size">{media}</div>
    {/* copy side */}
    <div className="grid gap-7 text-center lg:text-left">
      {heading}
      {points}
      {assurances}
      {/* stats and action take extra top margin beyond the gap for progressive spacing */}
      <div className="mt-2">{stats}</div>
      <div className="mt-2.5">{action}</div>
    </div>
  </div>
);
