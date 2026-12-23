import { Text } from "@/common/text/components/Text";
import type { ProductSpecStripProps } from "@/features/shop/product-detail/types";

/* fact row under the price; same bare panel finish as the about stats row */
export const ProductSpecStrip = ({ rows }: ProductSpecStripProps) => (
  /* columns as wide as their facts; 2x2 while the lg split is narrow (under 1360); rules only once the four share one row */
  <dl className="grid grid-cols-2 gap-y-4 rounded-panel border border-line-neutral py-4 sm:grid-cols-[repeat(4,auto)] sm:divide-x sm:divide-line-neutral lg:py-5.5 lg:max-[85rem]:grid-cols-2 lg:max-[85rem]:divide-x-0">
    {rows.map(({ key, label, value }) => (
      <div key={key} className="grid gap-1.5 px-4 sm:px-3">
        {/* label loud over the value; the quiet line matches the about stat row */}
        <dt>
          <Text as="span" size="subhead" weight="bold" text={label} />
        </dt>
        {/* a reference code never breaks at its hyphen */}
        <dd className={key === "sku" ? "whitespace-nowrap" : undefined}>
          <Text as="span" size="caption" tone="muted" weight="bold" text={value} />
        </dd>
      </div>
    ))}
  </dl>
);
