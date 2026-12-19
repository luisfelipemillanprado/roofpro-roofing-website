import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import type { SectionHeaderProps } from "@/common/section-header/types";

/* centered heading with its call to action: stacked, side by side from md until lg; below sm the column hugs the title */
export const SectionHeader = ({
  eyebrow,
  title,
  accent,
  rise,
  description,
  badge,
  children,
}: SectionHeaderProps) => (
  <div className="grid justify-items-center gap-6 max-sm:w-fit max-sm:justify-self-start md:max-lg:mr-5 md:max-lg:grid-cols-[1fr_auto] md:max-lg:items-center md:max-lg:justify-items-stretch md:max-lg:gap-x-6">
    <SectionHeading
      layout="header"
      eyebrow={eyebrow}
      title={title}
      accent={accent}
      rise={rise}
      description={description}
    />
    <div className="mt-2 md:max-lg:mt-0">
      {badge ? (
        /* badge above the CTA below sm; CTA first from sm, in a row or stacked beside the heading md–lg */
        <div className="grid justify-items-center gap-9 max-sm:*:last:order-first sm:grid-flow-col sm:items-center sm:justify-center md:max-lg:grid-flow-row md:max-lg:justify-items-start">
          {children}
          {badge}
        </div>
      ) : (
        children
      )}
    </div>
  </div>
);
