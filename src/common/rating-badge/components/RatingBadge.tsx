import { SocialMark } from "@/common/social-mark/components/SocialMark";
import { Stars } from "@/common/stars/components/Stars";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { RatingBadgeProps } from "@/common/rating-badge/types";

/* badge beside a section CTA: network logo + score with stars, or the account + the section's caption; raised like a card */
export const RatingBadge = ({ mark, score, handle, caption }: RatingBadgeProps) => (
  <div className="grid grid-flow-col items-center justify-start gap-3 rounded-badge border border-line bg-surface-panel px-4 py-3 shadow-raise">
    <SocialMark mark={mark} />
    <div className="grid gap-0.5">
      <div className="grid grid-flow-col items-center justify-start gap-2.5">
        {handle && <TextNumber size="base" text={handle} />}
        {score && (
          <>
            <TextNumber size="base" text={`${score}`} />
            <Stars rating={score} />
          </>
        )}
      </div>
      <Text size="caption" tone="muted" weight="semibold" text={caption} />
    </div>
  </div>
);
