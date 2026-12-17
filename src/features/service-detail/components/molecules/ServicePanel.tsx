import { Title } from "@/common/title/components/Title";
import type { ServicePanelProps } from "@/features/service-detail/types";

/* bento panel: a ruled title over one list */
export const ServicePanel = ({ title, children }: ServicePanelProps) => (
  <div className="grid grid-rows-[auto_1fr] gap-5 rounded-card border border-line bg-surface-panel p-6 shadow-card">
    <div className="grid grid-cols-[auto_1fr] items-center gap-3">
      <Title as="h3" size="feature" weight="bold" text={title} />
      <span className="h-px bg-line-neutral" />
    </div>
    {children}
  </div>
);
