import { Media } from "@/common/media/components/Media";
import type { SocialMarkProps } from "@/common/social-mark/types";

/* network logo (Google, Facebook, Instagram, Trustpilot) for the rating badge and the testimonial card footer */
export const SocialMark = ({ mark }: SocialMarkProps) => (
  <span className="size-6.5">
    <Media src={mark.logo} alt={mark.name} shape="fill" kind="mark" sizes="1.625rem" />
  </span>
);
