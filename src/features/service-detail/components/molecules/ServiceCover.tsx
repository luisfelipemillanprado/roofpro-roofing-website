import { Media } from "@/common/media/components/Media";
import type { ServiceCoverProps } from "@/features/service-detail/types";

/* mosaic cover: the service photo, with about's badge and contact card in about's spots until lg */
export const ServiceCover = ({ image, imageAlt, badge, contact }: ServiceCoverProps) => (
  /* min-w-0: a photo stretched taller keeps its column width instead of widening to stay square */
  <div className="relative min-w-0">
    {/* about's photo sizes: square, 4:3 on tablet; from lg it fills the row the panel beside it sets */}
    <div className="relative aspect-square w-full overflow-hidden rounded-media border border-line-gold shadow-float sm:aspect-4/3 lg:aspect-auto lg:h-full">
      <Media
        src={image}
        alt={imageAlt}
        shape="fill"
        sizes="(min-width: 64rem) min(66vw, 52.8125rem), 100vw"
      />
    </div>
    {/* from lg both move out to the mosaic's last corner */}
    <div className="absolute top-7 -right-3 lg:hidden">{badge}</div>
    <div className="absolute bottom-0 left-6 translate-y-1/2 lg:hidden">{contact}</div>
  </div>
);
