import { FaqCard } from "@/shared-sections/faq/components/molecules/FaqCard";
import { Reveal } from "@/common/reveal/components/Reveal";
import type { FaqListProps } from "@/shared-sections/faq/types";

/* render loop: cards → FaqCard accordion, each question rising in turn */
export const FaqList = ({ cards }: FaqListProps) => (
  <div className="grid gap-7 lg:gap-6">
    {cards.map(({ key, ...card }, index) => (
      <Reveal key={key} order={index}>
        <FaqCard {...card} />
      </Reveal>
    ))}
  </div>
);
