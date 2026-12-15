import { Reveal } from "@/common/reveal/components/Reveal";
import { Text } from "@/common/text/components/Text";
import { Title } from "@/common/title/components/Title";
import { AvailabilityBadge } from "@/common/availability-badge/components/AvailabilityBadge";
import { HeroActions } from "@/common/hero-actions/components/HeroActions";
import { HeroWrapper } from "@/common/hero-wrapper/components/HeroWrapper";
import { HeroShowcase } from "@/shared-sections/page-header/components/organisms/HeroShowcase";
import { CustomerRating } from "@/common/customer-rating/components/CustomerRating";
import { getTranslations } from "next-intl/server";
import { pageHeaderData } from "@/data/shared-sections/page-header";
import type { PageHeaderProps } from "@/shared-sections/page-header/types";

const {
  images,
  badgeKey,
  badgeCity,
  avatars,
  customersKey,
  customersCount,
  ctaHref,
  secondaryCtaHref,
  showcase,
} = pageHeaderData;

/* shared hero band for the home and every dedicated page */
export const PageHeader = async ({
  titleLead,
  titleAccent,
  description,
  primaryCta = "upgrade",
  secondaryCta,
  image = "default",
  id,
}: PageHeaderProps) => {
  const t = await getTranslations("page-header");
  /* variant pairs the background with its own alt */
  const { src, altKey } = images[image];
  /* shop hero funnels the showcase to contact; every other hero to the shop */
  const showcaseSource = image === "shop" ? showcase.contactCta : showcase.shopCta;
  const showcaseCta = { label: t(showcaseSource.key), href: showcaseSource.href };
  /* the card arrow: services on shop heroes (their cards show service work), the banner's elsewhere */
  const cardSource = image === "shop" ? secondaryCtaHref.services : showcaseSource;
  const cardCta = { label: t(cardSource.key), href: cardSource.href };

  return (
    <HeroWrapper id={id} image={src} imageAlt={t(altKey)}>
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
        {/* grid-cols-1 (minmax(0,1fr)) keeps nowrap text from widening the column */}
        <div className="grid grid-cols-1 gap-6.5 sm:max-w-120 desk:gap-[clamp(0.75rem,8svh_-_2.67rem,1.625rem)]">
          <Reveal tempo="hero">
            <AvailabilityBadge label={t(badgeKey, { city: badgeCity })} />
          </Reveal>

          <Reveal tempo="hero" order={1}>
            <Title
              as="h1"
              size="display"
              tone="white"
              accentTone="faint"
              text={titleLead}
              accent={titleAccent}
            />
          </Reveal>

          <Reveal tempo="hero" order={2}>
            <Text size="lead" tone="muted" text={description} />
          </Reveal>

          <Reveal tempo="hero" order={3}>
            <div className="mt-1">
              <HeroActions
                primaryHref={ctaHref[primaryCta].href}
                primaryLabel={t(ctaHref[primaryCta].key)}
                secondaryHref={secondaryCtaHref[secondaryCta].href}
                secondaryLabel={t(secondaryCtaHref[secondaryCta].key)}
              />
            </div>
          </Reveal>

          <Reveal tempo="hero" order={4}>
            <div className="mt-2.5">
              <CustomerRating avatars={avatars} label={t(customersKey, { count: customersCount })} />
            </div>
          </Reveal>
        </div>

        {/* material teaser: md and up, revealing more cards as the width grows */}
        <div className="hidden md:block">
          <HeroShowcase cta={showcaseCta} cardCta={cardCta} variant={image === "shop" ? "shop" : "default"} />
        </div>
      </div>
    </HeroWrapper>
  );
};
