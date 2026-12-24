import { Media } from "@/common/media/components/Media";
import { Text } from "@/common/text/components/Text";
import { ArrowLink } from "@/common/call-to-action/components/ArrowLink";
import { LiveDot } from "@/common/animations/components/LiveDot";
import type { HeroMaterialCardProps } from "@/shared-sections/page-header/types";

/* fan placement per card index: size, tilt, overlap and reveal breakpoint (central shows first); tablet cards are 94% of their first size; desk cards scale from the width-driven title (middle card 3.25× its size, sides and overlap in proportion), and on short screens the height takes over (L×2.118svh tall, L×2.277svh wide and overlap) so they keep a squarer shape near the copy */
const positions: Record<number, string> = {
  0: "hidden lg:block h-64 w-60 -rotate-6 mt-6 -mr-13 z-10 desk:h-[min(33.84svh,calc(var(--text-display-lg)*3.0695))] desk:w-[min(34.24svh,calc(var(--text-display-lg)*2.8889))] desk:-mr-[min(4.62svh,calc(var(--text-display-lg)*0.3899))] desk:mt-[min(1.5rem,2.8svh)]",
  1: "h-68 w-64 xl:-rotate-3 mt-12 z-30 desk:h-[min(35.83svh,calc(var(--text-display-lg)*3.25))] desk:w-[min(36.39svh,calc(var(--text-display-lg)*3.0695))] desk:mt-[min(3rem,5.59svh)]" /* upright md–xl; tilts from xl */,
  2: "hidden xl:block h-64 w-60 rotate-6 -ml-13 z-20 desk:h-[min(33.84svh,calc(var(--text-display-lg)*3.0695))] desk:w-[min(34.24svh,calc(var(--text-display-lg)*2.8889))] desk:-ml-[min(4.62svh,calc(var(--text-display-lg)*0.3899))]",
};

/* full bleed image tile: badge on top, description on the bottom scrim; central card links out */
export const HeroMaterialCard = ({ item, position, href, linkAria }: HeroMaterialCardProps) => (
  <article
    className={`group relative shrink-0 overflow-hidden rounded-card border border-line shadow-card ${positions[position]}`}
  >
    <Media src={item.image} alt={item.imageAlt} shape="fill" sizes="272px" />
    <div className="pointer-events-none absolute inset-0 overlay-card-bottom" />
    <div className="absolute inset-x-0 top-0 p-3">
      <span className="inline-grid grid-flow-col items-center gap-2 rounded-badge border border-line-chip bg-contrast/70 px-2.5 py-1">
        <LiveDot color="malachite" />
        <Text
          as="span"
          size="label"
          tone="white"
          weight="semibold"
          tracking="wide"
          truncate
          text={item.eyebrow}
        />
      </span>
    </div>
    <div className={`absolute inset-x-0 bottom-0 grid p-4 ${item.linked ? "pr-16" : ""}`}>
      <Text as="p" size="body" weight="semibold" tone="white" text={item.specs} />
    </div>
    {item.linked && (
      <div className="absolute right-4 bottom-4">
        <ArrowLink href={href} label={linkAria} pulse />
      </div>
    )}
  </article>
);
