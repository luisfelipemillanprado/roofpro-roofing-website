import { LiveDot } from "@/common/animations/components/LiveDot";
import { Text } from "@/common/text/components/Text";
import type { AvailabilityBadgeProps } from "@/shared-sections/page-header/types";

/* availability badge: live dot + service label */
export const AvailabilityBadge = ({ label }: AvailabilityBadgeProps) => (
  <div className="inline-grid max-w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-2 rounded-badge border border-line-chip bg-glass-faint px-4 py-2">
    <LiveDot color="malachite" />
    <Text size="caption" tone="white" weight="semibold" tracking="subtle" truncate text={label} />
  </div>
);
