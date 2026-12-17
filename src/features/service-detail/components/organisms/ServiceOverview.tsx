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
import { googleRatingData } from "@/data/shared-sections/google-rating";
import { servicesData } from "@/data/shared-sections/services";
import { serviceDetailData } from "@/data/features/service-detail";
import type { ServiceOverviewProps } from "@/features/service-detail/types";

/* brand badge and contact card borrowed from about (single source) */
const { years, call } = aboutData;
/* the reviews badge borrowed from testimonials */
const { badge } = testimonialsData;
const { logo } = googleRatingData;
const { ctaHref } = serviceDetailData;

/* one service: the shared section header over a bento of its photo, what it includes, what to expect and who it suits */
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
              <RatingBadge score={badge.score} logo={logo} caption={`${badge.count} ${tt(badge.key)}`} />
            }
          >
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          </SectionHeader>

          {/* two even columns; from xl one gap between the photo and the panels and between their rows */}
          <div className="grid gap-7 lg:grid-cols-2 lg:gap-x-13 lg:gap-y-6 lg:max-xl:gap-y-16 xl:grid-rows-[auto_1fr] xl:gap-10.5">
            {/* stacked, the overhanging card gets about's 5rem before the next panel */}
            <div className="max-lg:mb-13 xl:row-span-2">
              <Reveal fill>
                <ServiceCover
                  image={item.image}
                  imageAlt={ts(`items.${item.key}.title`)}
                  badge={
                    <YearsBadge
                      value={years.value}
                      line1={ta(`years.${years.key}.line1`)}
                      line2={ta(`years.${years.key}.line2`)}
                    />
                  }
                  contact={<ContactCard label={ta(call.key)} phone={call.number} href={call.href} />}
                />
              </Reveal>
            </div>
            <Reveal order={1} fill>
              <ServicePanel title={t("includedTitle")}>
                <ServicePoints columns={2} items={included} />
              </ServicePanel>
            </Reveal>
            <div className="grid gap-7 md:grid-cols-2 md:gap-6 lg:max-xl:col-span-2 lg:max-xl:grid-cols-subgrid lg:max-xl:gap-x-13 xl:gap-7">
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
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
};
