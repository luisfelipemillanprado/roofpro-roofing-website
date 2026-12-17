import { Media } from "@/common/media/components/Media";
import { Eyebrow } from "@/common/eyebrow/components/Eyebrow";
import { Title } from "@/common/title/components/Title";
import { Text } from "@/common/text/components/Text";
import type { ServiceCoverProps } from "@/features/service-detail/types";

/* bento cover: the service photo with its heading, on the bottom scrim from sm and below the photo on mobile */
export const ServiceCover = ({
  image,
  imageAlt,
  eyebrow,
  title,
  accent,
  description,
  badge,
  contact,
}: ServiceCoverProps) => (
  /* min-w-0: a photo stretched taller keeps its column width instead of widening to stay square */
  <div className="grid min-w-0 grid-cols-1">
    <div className="relative col-start-1 row-start-1 min-w-0 xl:h-full">
      {/* about's photo sizes: square, 4:3 on tablet, square again from lg; from xl it stretches when the panels run taller */}
      <div className="relative aspect-square w-full overflow-hidden rounded-media border border-line-gold shadow-float sm:aspect-4/3 lg:aspect-square xl:h-full">
        <Media src={image} alt={imageAlt} shape="fill" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="pointer-events-none absolute inset-0 overlay-cover-bottom max-sm:hidden" />
      </div>
      {/* both in about's spots */}
      <div className="absolute top-7 -right-3">{badge}</div>
      <div className="absolute bottom-0 left-6 translate-y-1/2">{contact}</div>
    </div>
    {/* mobile: below the photo, the eyebrow centered on its title as in every heading; from sm on its scrim, the bottom padding clearing the contact card, which stays clickable */}
    {/* w-fit: the title drives the width and the description fills it */}
    <div className="pointer-events-none relative col-start-1 grid w-fit justify-items-center gap-5.25 pt-20 *:pointer-events-auto sm:row-start-1 sm:justify-items-start sm:gap-4 sm:self-end sm:p-7 sm:pb-17 sm:theme-dark xl:p-9 xl:pb-18">
      <Eyebrow size="coverLabel" text={eyebrow} />
      <Title size="cover" text={title} accent={accent} />
      <div className="w-0 min-w-full sm:hidden">
        <Text size="cover" tone="muted" text={description} />
      </div>
      <div className="w-0 min-w-full max-sm:hidden">
        <Text size="cover" tone="white" text={description} />
      </div>
    </div>
  </div>
);
