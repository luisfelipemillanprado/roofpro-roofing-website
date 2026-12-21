import { getTranslations } from "next-intl/server";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Container } from "@/common/container/components/Container";
import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { Reveal } from "@/common/reveal/components/Reveal";
import { Button } from "@/common/call-to-action/components/Button";
import { RatingBadge } from "@/common/rating-badge/components/RatingBadge";
import { YearsBadge } from "@/shared-sections/about/components/molecules/YearsBadge";
import { ContactCard } from "@/shared-sections/about/components/molecules/ContactCard";
import { ServiceCover } from "@/features/service-detail/components/molecules/ServiceCover";
import { ServicePanel } from "@/features/service-detail/components/molecules/ServicePanel";
import { ServicePoints } from "@/features/service-detail/components/molecules/ServicePoints";
import { aboutData } from "@/data/shared-sections/about";
import { testimonialsData } from "@/data/shared-sections/testimonials";
import { servicesData } from "@/data/shared-sections/services";
import { serviceDetailData } from "@/data/features/service-detail";
import type { ServiceOverviewProps } from "@/features/service-detail/types";

/* brand badge and contact card borrowed from about (single source) */
const { years, call } = aboutData;
/* the reviews badge borrowed from testimonials */
const { badge } = testimonialsData;
const { ctaHref } = serviceDetailData;

/* one service: the shared section header over a mosaic of its photo, what it includes, what to expect and who it suits */
export const ServiceOverview = async ({ serviceKey, tone = "base" }: ServiceOverviewProps) => {
  const item = servicesData.items.find((entry) => entry.key === serviceKey);
  if (!item) return null;

  const t = await getTranslations("service-detail");
  const ts = await getTranslations("services");
  const ta = await getTranslations("about");
  const tt = await getTranslations("testimonials");
  /* real i18n arrays: six included lines, four steps, four cases */
  const included = t.raw(`items.${item.key}.included`) as string[];
  const steps = t.raw(`items.${item.key}.steps`) as string[];
  const ideal = t.raw(`items.${item.key}.ideal`) as string[];
  /* one badge and one card: on the photo until lg, in the mosaic's last corner from lg */
  const yearsBadge = (
    <YearsBadge
      value={years.value}
      line1={ta(`years.${years.key}.line1`)}
      line2={ta(`years.${years.key}.line2`)}
    />
  );
  const contactCard = <ContactCard label={ta(call.key)} phone={call.number} href={call.href} />;

  return (
    <SectionWrapper id="service-detail" tone={tone} backdrop="alternate">
      <Container>
        <div className="grid gap-13">
          <SectionHeader
            eyebrow={t("overviewEyebrow")}
            title={t(`items.${item.key}.titleLead`)}
            accent={t(`items.${item.key}.titleAccent`)}
            description={t(`items.${item.key}.intro`)}
            badge={
              <RatingBadge
                mark={badge.mark}
                score={badge.score}
                caption={`${badge.count} ${tt(badge.key)}`}
              />
            }
          >
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          </SectionHeader>

          {/* three even columns from lg: the photo spans two, the badges close the last corner */}
          <div className="grid gap-7 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-6">
            {/* stacked, the margin clears the overhanging card so the gap below it matches the rest */}
            <div className="max-lg:mb-10.5 md:col-span-2">
              <Reveal fill>
                <ServiceCover
                  image={item.image}
                  imageAlt={ts(`items.${item.key}.title`)}
                  badge={yearsBadge}
                  contact={contactCard}
                />
              </Reveal>
            </div>
            {/* the longest list sits beside the photo and sets its height */}
            <div className="md:col-span-2 lg:col-span-1">
              <Reveal order={1} fill>
                <ServicePanel title={t("includedTitle")}>
                  <ServicePoints columns={2} items={included} />
                </ServicePanel>
              </Reveal>
            </div>
            <Reveal order={2} fill>
              <ServicePanel title={t("expectTitle")}>
                <ServicePoints numbered items={steps} />
              </ServicePanel>
            </Reveal>
            <Reveal order={3} fill>
              <ServicePanel title={t("idealTitle")}>
                <ServicePoints items={ideal} />
              </ServicePanel>
            </Reveal>
            {/* the years badge grows to fill the corner above the card, its text centered */}
            <div className="hidden gap-6 lg:grid lg:grid-rows-[1fr_auto]">
              <Reveal order={4} fill>
                <div className="grid *:content-center">{yearsBadge}</div>
              </Reveal>
              <Reveal order={5} fill>
                {contactCard}
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
};
