import Image from "next/image";
import { blurs, photoBlurs } from "@/data/blurs";
import type { MediaKind, MediaProps, MediaShape } from "@/common/media/types";

/* full-bleed width + per-shape size; fill lets the parent own the box */
const shapes: Record<MediaShape, string> = {
  /* product cards: 1 col → sm 2 cols → xl 3 cols */
  wide: "h-[clamp(14rem,calc(3.7rem_+_43.8vw),16rem)] md:h-[clamp(16rem,calc(13rem_+_6.3vw),17rem)] lg:h-[clamp(17rem,calc(13rem_+_6.3vw),18rem)]",
  /* service detail image: full container width */
  feature:
    "h-[clamp(24rem,calc(3.5rem_+_87vw),28rem)] md:h-[clamp(42rem,calc(-5rem_+_97vw),46rem)] lg:h-[clamp(28rem,calc(-20rem_+_75vw),40rem)]",
  /* viewer image: square framed slide, sized by the viewer's track; gold frame in both themes */
  showcase: "aspect-square rounded-media border border-line-gold shadow-md",
  /* square thumbnail: category chips, gallery thumbs (parent sets the width) */
  thumb: "aspect-square",
  /* parent sizes the box */
  fill: "h-full",
};

/* per kind: fit and blur; only photos zoom under a hovered group */
const kinds: Record<MediaKind, { fit: string; blur: string }> = {
  photo: { fit: "object-cover transition-transform duration-500 group-hover:scale-105", blur: blurs.image },
  avatar: { fit: "object-cover", blur: blurs.avatar },
  mark: { fit: "object-contain", blur: blurs.mark },
  logo: { fit: "object-contain", blur: blurs.logo },
};

/* a span, so it is valid inside buttons; block, so it takes the shape's height */
export const Media = ({ src, alt, sizes, shape, kind = "photo", eager }: MediaProps) => (
  <span className={`relative block w-full overflow-hidden ${shapes[shape]}`}>
    <Image
      src={src}
      alt={alt}
      fill
      loading={eager ? "eager" : undefined}
      fetchPriority={eager}
      placeholder="blur"
      /* the photo's own blur when it has one, else its kind's flat tone */
      blurDataURL={photoBlurs[src] ?? kinds[kind].blur}
      sizes={sizes}
      className={kinds[kind].fit}
    />
  </span>
);
