import { Media } from "@/common/media/components/Media";
import type { ServiceCoverProps } from "@/features/service-detail/types";

/* bento cover: the service photo with about's badge and contact card in about's spots */
export const ServiceCover = ({ image, imageAlt, badge, contact }: ServiceCoverProps) => (
  /* min-w-0: a photo stretched taller keeps its column width instead of widening to stay square */
  <div className="relative min-w-0">
    {/* about's photo sizes: square, 4:3 on tablet, square again from lg; from xl it stretches when the panels run taller */}
    <div className="relative aspect-square w-full overflow-hidden rounded-media border border-line-gold shadow-float sm:aspect-4/3 lg:aspect-square xl:h-full">
      <Media src={image} alt={imageAlt} shape="fill" sizes="(min-width: 1024px) 50vw, 100vw" />
    </div>
    <div className="absolute top-7 -right-3">{badge}</div>
    <div className="absolute bottom-0 left-6 translate-y-1/2">{contact}</div>
  </div>
);
