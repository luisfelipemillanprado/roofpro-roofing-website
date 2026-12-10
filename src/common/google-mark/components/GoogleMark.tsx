import { Media } from "@/common/media/components/Media";
import type { GoogleMarkProps } from "@/common/google-mark/types";

/* Google logo for the rating badge and card footer */
export const GoogleMark = ({ src }: GoogleMarkProps) => (
  <span className="size-6.5">
    <Media src={src} alt="Google" shape="fill" kind="mark" sizes="26px" />
  </span>
);
