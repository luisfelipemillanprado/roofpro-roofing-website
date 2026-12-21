import clsx from "clsx";
import { IconPill } from "@/common/icon-pill/components/IconPill";
import type { ServicePointsProps } from "@/features/service-detail/types";

/* the about pills lined up as a grid, every one as wide as its column; closer together while stacked */
export const ServicePoints = ({ items, columns = 1, numbered = false }: ServicePointsProps) => {
  const List = numbered ? "ol" : "ul";

  return (
    <List
      className={clsx(
        "grid content-start gap-x-6 gap-y-4 lg:gap-y-6",
        columns === 2 && "md:max-lg:grid-cols-2",
      )}
    >
      {items.map((item, index) => (
        <li key={item} className="grid">
          <IconPill text={item} step={numbered ? index + 1 : undefined} />
        </li>
      ))}
    </List>
  );
};
