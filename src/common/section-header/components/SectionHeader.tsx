import { Reveal } from "@/common/reveal/components/Reveal";
import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import type { SectionHeaderProps } from "@/common/section-header/types";

/* centered heading with its call to action: stacked, side by side from md until xl; below sm the column hugs the title */
export const SectionHeader = ({
  eyebrow,
  title,
  accent,
  rise,
  description,
  badge,
  children,
}: SectionHeaderProps) => (
  /* stretched in the section grid, so w-fit and start alignment still hold inside */
  <Reveal>
    <div className="grid justify-items-center gap-6 max-sm:w-fit max-sm:justify-self-start md:max-xl:mr-5 md:max-xl:grid-cols-[1fr_auto] md:max-xl:items-center md:max-xl:justify-items-stretch md:max-xl:gap-x-6">
      <SectionHeading
        layout="header"
        eyebrow={eyebrow}
        title={title}
        accent={accent}
        rise={rise}
        description={description}
      />
      <div className="mt-2 md:max-xl:mt-0">
        {badge ? (
          /* badge above the CTA below sm; CTA first from sm, in a row or stacked beside the heading md–xl */
          <div className="grid justify-items-center gap-9 max-sm:*:last:order-first sm:grid-flow-col sm:items-center sm:justify-center md:max-xl:grid-flow-row md:max-xl:justify-items-start">
            {children}
            {badge}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  </Reveal>
);
