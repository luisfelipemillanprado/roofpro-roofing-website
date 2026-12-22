import clsx from "clsx";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { YearsBadgeProps } from "@/shared-sections/about/types";

/* About experience badge: years number + two label lines; large fills a tile and centers them */
export const YearsBadge = ({ value, line1, line2, size = "base" }: YearsBadgeProps) => {
  const large = size === "large";
  const label = large ? "tile" : "caption";

  return (
    <div
      className={clsx(
        "grid rounded-badge bg-primary p-3 theme-dark shadow-float sm:p-4",
        large && "content-center",
      )}
    >
      <div className={clsx("grid text-center", large ? "gap-2" : "gap-1")}>
        <TextNumber as="p" size={large ? "banner" : "display"} text={value} />
        {/* label lines grouped so the number↔label gap tunes apart from the line↔line gap */}
        <div className="grid gap-1.25">
          <Text as="p" size={label} tone="default" weight="bold" tracking="subtle" text={line1} />
          <Text as="p" size={label} tone="default" weight="bold" tracking="subtle" text={line2} />
        </div>
      </div>
    </div>
  );
};
