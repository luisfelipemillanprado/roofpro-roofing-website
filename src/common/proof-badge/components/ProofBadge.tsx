import { Stars } from "@/common/stars/components/Stars";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { ProofBadgeProps } from "@/common/proof-badge/types";

/* social-proof badge beside a section CTA: mark + figure (stars when a rating) + what it counts */
export const ProofBadge = ({ value, caption, stars, children }: ProofBadgeProps) => (
  <div className="grid grid-flow-col items-center justify-start gap-3 rounded-badge border border-line bg-surface-panel px-4 py-3">
    {children}
    <div className="grid gap-0.5">
      <div className="grid grid-flow-col items-center justify-start gap-2.5">
        <TextNumber size="base" text={value} />
        {stars !== undefined && <Stars rating={stars} />}
      </div>
      <Text size="caption" tone="muted" text={caption} />
    </div>
  </div>
);
