import { Button } from "@/common/call-to-action/components/Button";
import type { HeroActionsProps } from "@/shared-sections/page-header/types";

/* hero band CTA pair: primary + ghost; stacked md–xl, where the showcase narrows the column */
export const HeroActions = ({
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: HeroActionsProps) => (
  <div className="grid justify-items-start gap-5 sm:grid-flow-col sm:items-center sm:justify-start md:max-xl:grid-flow-row">
    <Button href={primaryHref} variant="primary" pulse>
      {primaryLabel}
    </Button>
    <Button href={secondaryHref} variant="ghost">
      {secondaryLabel}
    </Button>
  </div>
);
