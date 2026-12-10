import { Media } from "@/common/media/components/Media";
import type { BrandsListProps } from "@/shared-sections/brands/types";

/* one copy of the logo row; LoopTrack repeats it to close the loop */
export const BrandsList = ({ items }: BrandsListProps) => (
  <>
    {items.map(({ key, label, image }) => (
      <span key={key} className="mx-3 h-14 w-32">
        <Media
          src={image}
          alt={label}
          shape="fill"
          kind="mark"
          /* the 8rem box under the fluid root: 128px up to 1280, 140.8px from 1920 */
          sizes="clamp(128px, 102.4px + 2vw, 140.8px)"
          /* eager: a clipped track moved by transform never intersects; low: after the hero photo */
          eager="low"
        />
      </span>
    ))}
  </>
);
