import { Media } from "@/common/media/components/Media";
import { Eyebrow } from "@/common/eyebrow/components/Eyebrow";
import { Title } from "@/common/title/components/Title";
import { Text } from "@/common/text/components/Text";
import type { ServiceCoverProps } from "@/features/service-detail/types";

/* bento cover: the service photo with its heading on the bottom scrim */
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
        <div className="pointer-events-none absolute inset-0 overlay-cover-bottom" />
      </div>
      {/* both in about's spots */}
      <div className="absolute top-7 -right-3">{badge}</div>
      <div className="absolute bottom-0 left-6 translate-y-1/2">{contact}</div>
    </div>
    {/* w-fit: the title drives the width, the description fills it; the bottom padding clears the contact card, which stays clickable */}
    <div className="pointer-events-none relative col-start-1 grid w-fit gap-4 pt-16 *:pointer-events-auto sm:row-start-1 sm:self-end sm:p-7 sm:pb-17 xl:p-9 xl:pb-18">
      <div className="theme-dark max-sm:hidden">
        <Eyebrow text={eyebrow} />
      </div>
      {/* mobile: a zero height row lifted onto the photo, so the title still sizes the copy that reads below */}
      <div className="theme-dark max-sm:relative max-sm:bottom-33 max-sm:left-5 max-sm:grid max-sm:h-0 max-sm:content-end">
        <Title size="cover" text={title} accent={accent} />
      </div>
      <div className="w-0 min-w-full max-sm:hidden">
        <Text size="lead" tone="white" text={description} />
      </div>
      <div className="grid w-0 min-w-full gap-4 sm:hidden">
        <div className="whitespace-nowrap">
          <Eyebrow text={eyebrow} />
        </div>
        <Text size="lead" tone="muted" text={description} />
      </div>
    </div>
  </div>
);
