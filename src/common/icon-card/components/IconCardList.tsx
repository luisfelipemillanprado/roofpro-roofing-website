import clsx from "clsx";
import { IconCard } from "@/common/icon-card/components/IconCard";
import type { IconCardListProps } from "@/common/icon-card/types";

/* icon card grid, two columns from sm */
export const IconCardList = ({ cards, stackAtLg = false }: IconCardListProps) => (
  <div
    className={clsx("grid gap-7 sm:grid-cols-2 sm:gap-x-6 lg:gap-6", stackAtLg && "lg:max-xl:grid-cols-1")}
  >
    {cards.map(({ key, icon, title, description, highlights }) => (
      <IconCard key={key} icon={icon} title={title} description={description} highlights={highlights} />
    ))}
  </div>
);
