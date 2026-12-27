import { Media } from "@/common/media/components/Media";
import type { AvatarProps } from "@/common/avatar/types";

/* circular 44px avatar: rating stack (bordered) and testimonial cards */
export const Avatar = ({ src, alt, bordered = false }: AvatarProps) => (
  <span
    className={`size-11 shrink-0 overflow-hidden rounded-full ${bordered ? "border border-primary" : ""}`}
  >
    <Media src={src} alt={alt} shape="fill" kind="avatar" sizes="2.75rem" />
  </span>
);
