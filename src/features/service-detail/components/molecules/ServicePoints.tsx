import clsx from "clsx";
import { IconPill } from "@/common/icon-pill/components/IconPill";
import type { ServicePointsProps } from "@/features/service-detail/types";

/* the about pills at about's gaps, lined up as a grid: every one as wide as its column */
export const ServicePoints = ({ items, columns = 1 }: ServicePointsProps) => (
  <ul
    className={clsx(
      "grid content-start gap-6 max-lg:gap-y-7",
      columns === 2 && "sm:grid-cols-2 lg:max-xl:grid-cols-1",
    )}
  >
    {items.map((item) => (
      <li key={item} className="grid">
        <IconPill text={item} />
      </li>
    ))}
  </ul>
);
