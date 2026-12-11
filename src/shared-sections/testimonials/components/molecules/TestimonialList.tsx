import clsx from "clsx";
import { Reveal } from "@/common/reveal/components/Reveal";
import { TestimonialCard } from "@/shared-sections/testimonials/components/molecules/TestimonialCard";
import type { TestimonialListProps } from "@/shared-sections/testimonials/types";

/* render loop: cards → TestimonialCard grid */
export const TestimonialList = ({ cards, logo }: TestimonialListProps) => (
  <div
    className={clsx(
      "grid gap-7 sm:grid-cols-2 sm:gap-x-6 lg:gap-6 xl:grid-cols-3",
      /* per-page group (6): last card hidden on mobile, shown from sm up */
      cards.length === 6 && "[&>*:last-child]:hidden sm:[&>*:last-child]:grid",
    )}
  >
    {/* the reveal is the grid item now, so the last-child rule hides it; staggered per row of three */}
    {cards.map(({ key, ...card }, index) => (
      <Reveal key={key} motion="rise" tempo="alive" order={index % 3} fill>
        <TestimonialCard {...card} logo={logo} />
      </Reveal>
    ))}
  </div>
);
