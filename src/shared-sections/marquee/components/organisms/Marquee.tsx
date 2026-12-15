import { getTranslations } from "next-intl/server";
import { LoopTrack } from "@/common/animations/components/LoopTrack";
import { MarqueeList } from "@/shared-sections/marquee/components/molecules/MarqueeList";
import { marqueeData } from "@/data/shared-sections/marquee";

const { items, yearsExperience, trackCopies } = marqueeData;

export const Marquee = async () => {
  const t = await getTranslations("marquee");
  /* resolve each badge: order + icon, label by key */
  const badges = items.map((item) => ({
    key: item.key,
    icon: item.icon,
    label: t(`items.${item.key}.label`, { years: yearsExperience }),
  }));

  return (
    /* an exact height from lg: the hero above subtracts the same token, so both fill one screen */
    <div className="overflow-hidden bg-primary py-4 lg:grid lg:h-marquee lg:items-center lg:py-0">
      <LoopTrack copies={trackCopies} speed="base">
        <MarqueeList items={badges} />
      </LoopTrack>
    </div>
  );
};
