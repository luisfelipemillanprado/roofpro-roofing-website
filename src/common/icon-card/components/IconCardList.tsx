import clsx from "clsx";
import { IconCard } from "@/common/icon-card/components/IconCard";
import { Reveal } from "@/common/reveal/components/Reveal";
import type { IconCardListProps } from "@/common/icon-card/types";

/* icon card grid, two columns from sm; cards walk in one after another */
export const IconCardList = ({ cards, stackAtLg = false }: IconCardListProps) => (
  <div
    className={clsx("grid gap-7 sm:grid-cols-2 sm:gap-x-6 lg:gap-6", stackAtLg && "lg:max-xl:grid-cols-1")}
  >
    {cards.map(({ key, icon, title, description, highlights }, index) => (
      <Reveal key={key} motion="rise" tempo="walk" order={index} fill>
        <IconCard icon={icon} title={title} description={description} highlights={highlights} />
      </Reveal>
    ))}
  </div>
);
