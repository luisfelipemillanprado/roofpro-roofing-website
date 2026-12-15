import { IconPill } from "@/common/icon-pill/components/IconPill";
import { Reveal } from "@/common/reveal/components/Reveal";
import type { SellingPointsProps } from "@/shared-sections/about/types";

/* About selling points: a ragged row of pills, each one as wide as the label it carries */
export const SellingPoints = ({ items }: SellingPointsProps) => (
  /* flex, not grid: whole pills have to wrap at their own width, which auto columns cannot do */
  <ul className="flex flex-wrap gap-6 max-lg:gap-y-7">
    {items.map((item, index) => (
      <li key={item.key}>
        <Reveal motion="fromRight" order={index}>
          <IconPill text={item.label} />
        </Reveal>
      </li>
    ))}
  </ul>
);
