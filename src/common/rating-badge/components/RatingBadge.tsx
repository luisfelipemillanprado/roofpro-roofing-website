import { GoogleMark } from "@/common/google-mark/components/GoogleMark";
import { Stars } from "@/common/stars/components/Stars";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { RatingBadgeProps } from "@/common/rating-badge/types";

/* Google rating badge beside a section CTA: logo + score with stars + the section's caption; raised like a card */
export const RatingBadge = ({ score, logo, caption }: RatingBadgeProps) => (
  <div className="grid grid-flow-col items-center justify-start gap-3 rounded-badge border border-line bg-surface-panel px-4 py-3 shadow-raise">
    <GoogleMark src={logo} />
    <div className="grid gap-0.5">
      <div className="grid grid-flow-col items-center justify-start gap-2.5">
        <TextNumber size="base" text={`${score}`} />
        <Stars rating={score} />
      </div>
      <Text size="caption" tone="muted" weight="semibold" text={caption} />
    </div>
  </div>
);
