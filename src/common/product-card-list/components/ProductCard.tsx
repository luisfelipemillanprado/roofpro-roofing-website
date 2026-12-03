import { ArrowLink } from "@/common/call-to-actions/components/ArrowLink";
import { AvailabilityDot } from "@/common/availability-dot/components/AvailabilityDot";
import { Media } from "@/common/media/components/Media";
import { ProductRating } from "@/common/product-rating/components/ProductRating";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import { Title } from "@/common/title/components/Title";
import type { ProductCardProps } from "@/common/product-card-list/types";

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
  <article className="group grid h-full overflow-hidden rounded-card border border-line bg-surface-panel shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
    <Media
      src={image}
      alt={title}
      shape="wide"
      /* the list grid: 1 column, 2 from sm, 3 from xl inside the 1280px container */
      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 410px"
    />

    <div className="grid grid-cols-[1fr_auto] items-center gap-4 px-5.5 py-4.5">
      <div className="grid min-w-0 gap-2">
        <Title as="h3" size="card" weight="bold" truncate text={cardTitle} />
        <div className="grid grid-flow-col items-center justify-start gap-3">
          <Text as="span" size="caption" tone="muted" text={brand} />
          <AvailabilityDot availability={availability} label={availabilityLabel} size="caption" />
        </div>
        <ProductRating rating={rating} label={ratingLabel} size="caption" />
        <div className="grid grid-flow-col items-end justify-start gap-1.5">
          <TextNumber size="price" text={priceLabel} />
          <span className="mb-0.5">
            <Text as="span" size="caption" tone="muted" text={`/ ${unit}`} />
          </span>
        </div>
      </div>

      <ArrowLink href={href} label={viewLabel} pulse />
    </div>
  </article>
);
