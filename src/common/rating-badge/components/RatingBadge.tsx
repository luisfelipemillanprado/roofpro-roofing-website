import { SocialMark } from "@/common/social-mark/components/SocialMark";
import { Stars } from "@/common/stars/components/Stars";
import { Text } from "@/common/text/components/Text";
import { TextNumber } from "@/common/text/components/TextNumber";
import type { RatingBadgeProps } from "@/common/rating-badge/types";

/* badge beside a section CTA: network logo + score with stars, or the account + the section's caption; a link to the network's profile, raised like a card */
export const RatingBadge = ({ mark, score, handle, caption }: RatingBadgeProps) => (
  <a
    href={mark.href}
    target="_blank"
    rel="noopener noreferrer"
    className="grid grid-flow-col items-center justify-start gap-3 rounded-badge border border-line bg-surface-panel px-4 py-3 shadow-raise transition-all duration-300 hover:-translate-y-0.5 hover:shadow-float focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
  >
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
  </a>
);
