import { ArrowLink } from "@/common/call-to-action/components/ArrowLink";
import { StockStatus } from "@/common/stock-status/components/StockStatus";
import { Media } from "@/common/media/components/Media";
import { ProductRating } from "@/common/product-rating/components/ProductRating";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import { Title } from "@/common/title/components/Title";
import type { ProductCardProps } from "@/common/product-card/types";

export const ProductCard = ({
  title,
  cardTitle,
  brand,
  image,
  priceLabel,
  unit,
  rating,
  ratingLabel,
  availability,
  availabilityLabel,
  viewLabel,
  href,
}: ProductCardProps) => (
  /* the body takes the spare height a taller neighbour leaves */
  <article className="group grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-card border border-line bg-surface-panel shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
    <Media
      src={image}
      alt={title}
      shape="wide"
      /* the list grid: 1 column, 2 from sm, 3 from lg inside the 1280px container */
      sizes="(max-width: 39.9375rem) 100vw, (max-width: 63.9375rem) 50vw, (max-width: 79.9375rem) 33vw, 25.625rem"
    />

    <div className="grid grid-cols-[1fr_auto] items-center gap-4 px-5.5 py-4.5">
      {/* from the top, so cards side by side keep their lines level; two lines kept for the name where some need them */}
      <div className="grid min-w-0 gap-2 self-start">
        {/* the title's own size and leading, so 2lh is two of its lines */}
        <div className="text-card leading-heading lg:max-[70rem]:min-h-[2lh]">
          <Title as="h3" size="card" weight="bold" text={cardTitle} />
        </div>
        {/* flex to wrap: each stays whole, and the stock drops under the brand when both do not fit */}
        <div className="flex flex-wrap items-center gap-x-3 *:whitespace-nowrap">
          <Text as="span" size="caption" tone="muted" text={brand} />
          <StockStatus availability={availability} label={availabilityLabel} size="caption" />
        </div>
        <ProductRating rating={rating} label={ratingLabel} size="caption" />
        {/* flex to wrap: a unit too long for the line drops whole under the price */}
        <div className="flex flex-wrap items-end gap-x-1.5">
          <TextNumber size="price" text={priceLabel} />
          <span className="mb-0.5 whitespace-nowrap">
            <Text as="span" size="caption" tone="muted" text={`/ ${unit}`} />
          </span>
        </div>
      </div>

      <ArrowLink href={href} label={viewLabel} pulse />
    </div>
  </article>
);
