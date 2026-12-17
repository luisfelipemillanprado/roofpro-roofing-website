import clsx from "clsx";
import { Title } from "@/common/title/components/Title";
import type { ServicePanelProps } from "@/features/service-detail/types";

const tones: Record<NonNullable<ServicePanelProps["tone"]>, string> = {
  panel: "bg-surface-panel" /* white */,
  muted: "bg-surface-muted" /* the alternating sections' mist */,
};

/* bento panel: a ruled title over one list */
export const ServicePanel = ({ title, tone = "panel", children }: ServicePanelProps) => (
  <div
    className={clsx(
      "grid grid-rows-[auto_1fr] gap-5 rounded-card border border-line p-6 shadow-card",
      tones[tone],
    )}
  >
    <div className="grid grid-cols-[auto_1fr] items-center gap-3">
      <Title as="h3" size="feature" weight="bold" text={title} />
      <span className="h-px bg-line-neutral" />
    </div>
    {children}
  </div>
);
