import clsx from "clsx";
import { ProductCard } from "@/common/product-card/components/ProductCard";
import { Reveal } from "@/common/reveal/components/Reveal";
import type { ProductCardListProps } from "@/common/product-card/types";

/* product card grid: two columns from sm, three from lg */
export const ProductCardList = ({
  cards,
  viewLabel,
  trimLastOnMobile = false,
  instant = false,
}: ProductCardListProps) => (
  <div
    className={clsx(
      "grid gap-7 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-6",
      /* teaser (6): last card hidden on mobile, shown from sm up */
      trimLastOnMobile && "[&>*:last-child]:hidden sm:[&>*:last-child]:grid",
    )}
  >
    {/* the reveal is the grid item now, so the last-child rule hides it; staggered per row of three */}
    {cards.map(({ slug, ...card }, index) => (
      <Reveal key={slug} order={index % 3} fill skip={instant}>
        <ProductCard {...card} viewLabel={viewLabel} />
      </Reveal>
    ))}
  </div>
);
