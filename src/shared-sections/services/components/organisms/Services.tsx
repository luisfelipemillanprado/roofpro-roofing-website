import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { RatingBadge } from "@/common/rating-badge/components/RatingBadge";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Button } from "@/common/call-to-action/components/Button";
import { MosaicList } from "@/common/mosaic/components/MosaicList";
import { ArrowLink } from "@/common/call-to-action/components/ArrowLink";
import { getTranslations } from "next-intl/server";
import { servicesData } from "@/data/shared-sections/services";
import { googleRatingData } from "@/data/shared-sections/google-rating";
import type { ServicesProps } from "@/shared-sections/services/types";
import { Container } from "@/common/container/components/Container";

const { heading, badge, ctaHref, items } = servicesData;
const { logo } = googleRatingData;

export const Services = async ({ variant, tone = "muted", limit }: ServicesProps) => {
  const t = await getTranslations("services");
  /* data: order + image; text by key */
  /* limit: home summary, full on /services */
  const cards = items.slice(0, limit).map((service) => ({
    key: service.key,
    image: service.image,
    /* home arrows lead to the services page; the services page opens each detail */
    href: variant === "viewAll" ? ctaHref.viewAll.href : `/services/${service.slug}`,
    title: t(`items.${service.key}.title`),
    description: t(`items.${service.key}.description`),
  }));
  const actionLabel = variant === "viewAll" ? t("action.viewServices") : t("action.viewDetails");

  return (
    <SectionWrapper id="services" tone={tone} backdrop="alternate">
      <Container>
        <div className="grid gap-13">
          <SectionHeader
            eyebrow={t(heading.eyebrow)}
            title={t(heading.titleLead)}
            rise={t(heading.titleRise)}
            accent={t(heading.titleAccent)}
            description={t(heading.description)}
            badge={<RatingBadge score={badge.score} logo={logo} caption={`${badge.count} ${t(badge.key)}`} />}
          >
            <Button href={ctaHref[variant].href} variant="secondary" pulse>
              {t(ctaHref[variant].key)}
            </Button>
          </SectionHeader>

          {/* the mosaic item carries no href, so the arrow reads it from the card behind the index */}
          <MosaicList
            cards={cards}
            pattern="centered"
            renderAction={(card, index) => (
              <ArrowLink href={cards[index]!.href} label={`${card.title} ${actionLabel}`} pulse />
            )}
          />
        </div>
      </Container>
    </SectionWrapper>
  );
};
