import clsx from "clsx";
import { IconBadge } from "@/common/icon-badge/components/IconBadge";
import { Reveal } from "@/common/reveal/components/Reveal";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { StatListProps } from "@/common/stat-list/types";

/* stats: centered two-column grid (four stats: three up, one centered below on sm), one column from md, two from lg */
export const StatList = ({ stats }: StatListProps) => (
  <div
    className={clsx(
      "grid grid-cols-2 gap-x-3 gap-y-8 sm:w-fit sm:gap-x-6 md:grid-cols-1 lg:grid-cols-[auto_auto] lg:gap-y-9",
      stats.length === 4
        ? "sm:max-md:grid-cols-[repeat(3,minmax(0,auto))] [&>*:first-child]:col-span-2 sm:[&>*:first-child]:col-span-1 [&>*:last-child]:hidden sm:[&>*:last-child]:grid sm:max-md:[&>*:last-child]:col-span-3 sm:max-md:[&>*:last-child]:justify-self-center"
        : "[&>*:first-child]:col-span-2 sm:max-md:[&>*:first-child]:justify-center md:[&>*:first-child]:col-span-1 lg:[&>*:last-child]:col-span-2",
    )}
  >
    {/* the reveal is the grid item now, so the first/last-child placement rules land on it */}
    {stats.map(({ key, icon, value, label }, index) => (
      <Reveal key={key} tempo="gravity" order={index} fill>
        <div className="grid grid-cols-[auto_auto] items-center justify-center gap-3 sm:justify-start">
          <IconBadge icon={icon} size="stat" tone="panel" />
          <div className="grid min-w-0">
            <TextNumber as="p" size="stat" text={value} />
            {/* exception: label kept truncating in the narrow mobile columns, by choice */}
            <Text size="caption" tone="muted" text={label} truncate />
          </div>
        </div>
      </Reveal>
    ))}
  </div>
);
