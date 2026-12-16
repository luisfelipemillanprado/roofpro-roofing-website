import { getTranslations } from "next-intl/server";
import { MailPen, ShoppingBag } from "lucide-react";
import { Text } from "@/common/text/components/Text";
import { Button } from "@/common/call-to-action/components/Button";
import { Reveal } from "@/common/reveal/components/Reveal";
import { pageHeaderData } from "@/data/shared-sections/page-header";
import { HeroMaterialCards } from "@/shared-sections/page-header/components/molecules/HeroMaterialCards";
import type { HeroShowcaseProps } from "@/shared-sections/page-header/types";

const { showcase } = pageHeaderData;

/* hero side panel: fanned cards + a banner, both keyed by variant (from md) */
export const HeroShowcase = async ({ cta, cardCta, variant }: HeroShowcaseProps) => {
  const t = await getTranslations("page-header");
  const items = showcase.materials[variant].map((material) => ({
    key: material.key,
    image: material.image,
    linked: "linked" in material ? material.linked : false,
    eyebrow: t(`${material.key}.eyebrow`),
    imageAlt: t(`${material.key}.imageAlt`),
    specs: t(`${material.key}.specs`),
  }));

  return (
    <div className="grid gap-14 justify-self-end desk:gap-[min(3.5rem,6.52svh)]">
      {/* the card arrow keeps its own destination and label, apart from the banner CTA */}
      <Reveal hero order={1}>
        <HeroMaterialCards items={items} href={cardCta.href} linkAria={cardCta.label} />
      </Reveal>
      {/* fill: the banner keeps centering itself in the column */}
      <Reveal hero order={3} fill>
        <div className="grid grid-cols-[auto_auto_auto_auto] items-center gap-5 justify-self-center rounded-badge border border-line-glass bg-glass-faint px-6 py-5">
          {/* shop heroes invite a message; every other hero still points at the catalog */}
          {variant === "shop" ? (
            <MailPen aria-hidden className="size-7 text-primary" />
          ) : (
            <ShoppingBag aria-hidden className="size-7 text-primary" />
          )}
          {/* divider stays even while the label is hidden */}
          <div className="h-9 w-px bg-white/15" />
          {/* label returns from lg, where the two-card fan leaves it room */}
          {/* the pitch reads at the hero description's size, its title a step above */}
          <div className="hidden gap-1 lg:grid">
            <Text
              as="p"
              size="subhead"
              weight="semibold"
              tone="white"
              text={t(`${showcase.bannerKey[variant]}.title`)}
            />
            <Text as="p" size="lead" tone="muted" text={t(`${showcase.bannerKey[variant]}.description`)} />
          </div>
          <Button href={cta.href} variant="secondary" pulse>
            {cta.label}
          </Button>
        </div>
      </Reveal>
    </div>
  );
};
