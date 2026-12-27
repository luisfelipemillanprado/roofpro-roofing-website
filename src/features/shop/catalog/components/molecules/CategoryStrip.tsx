import clsx from "clsx";
import { Media } from "@/common/media/components/Media";
import { Text } from "@/common/text/components/Text";
import type { CategoryStripProps } from "@/features/shop/catalog/types";

/* category chips: a focused chip is brought into view by the browser, so there are no arrows */
export const CategoryStrip = ({ categories, active, onSelect }: CategoryStripProps) => (
  /* mandatory snap: a phone fits 2.7 chips, so a free swipe left one cut in half */
  /* the row never stretches a chip: a wrapped label would push a short one's text off its photo */
  /* safe center: were the row ever to overflow, a plain center would hide its first chip */
  /* a sideways swipe scrolls the strip natively; an up or down one stays with lenis */
  <div
    data-lenis-prevent-horizontal
    className="grid snap-x snap-mandatory scrollbar-none grid-flow-col items-start justify-start gap-2.5 overflow-x-auto sm:gap-4 lg:justify-center-safe xl:gap-6 2xl:gap-8"
  >
    {categories.map(({ key, label, image }) => (
      <button
        key={key}
        type="button"
        aria-pressed={key === active}
        onClick={() => onSelect(key)}
        /* wide enough for the longest label on one line: a wrapped one makes the whole strip taller */
        className="group grid w-29 snap-start grid-cols-[minmax(0,1fr)] justify-items-center gap-3"
      >
        <span
          className={clsx(
            "size-18.5 overflow-hidden rounded-full border-2 shadow-raise transition-colors sm:size-19.5 lg:size-20.5",
            key === active ? "border-primary" : "border-line group-hover:border-primary",
          )}
        >
          {/* decorative: the chip's own label carries the meaning */}
          <Media
            src={image}
            alt=""
            shape="thumb"
            sizes="(max-width: 40rem) 4.375rem, (max-width: 64rem) 4.625rem, 4.875rem"
          />
        </span>
        <Text
          as="span"
          size="caption"
          weight="semibold"
          tone={key === active ? "default" : "muted"}
          text={label}
        />
      </button>
    ))}
  </div>
);
