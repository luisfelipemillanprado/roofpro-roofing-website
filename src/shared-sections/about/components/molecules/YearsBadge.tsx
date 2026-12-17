import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { YearsBadgeProps } from "@/shared-sections/about/types";

/* About experience badge: years number + two label lines */
export const YearsBadge = ({ value, line1, line2 }: YearsBadgeProps) => (
  <div className="grid rounded-badge bg-primary p-3 theme-dark shadow-float sm:p-4">
    <div className="grid gap-1 text-center">
      <TextNumber as="p" size="display" text={value} />
      {/* label lines grouped so the number↔label gap tunes apart from the line↔line gap */}
      <div className="grid gap-1.25">
        <Text as="p" size="caption" tone="default" weight="bold" tracking="subtle" text={line1} />
        <Text as="p" size="caption" tone="default" weight="bold" tracking="subtle" text={line2} />
      </div>
    </div>
  </div>
);
