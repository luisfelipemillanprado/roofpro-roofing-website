import { getTranslations } from "next-intl/server";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import { Media } from "@/common/media/components/Media";
import { ProfileSplit } from "@/common/profile-split/components/ProfileSplit";
import { Button } from "@/common/call-to-action/components/Button";
import { Reveal } from "@/common/reveal/components/Reveal";
import { Container } from "@/common/container/components/Container";
import { YearsBadge } from "@/shared-sections/about/components/molecules/YearsBadge";
import { ContactCard } from "@/shared-sections/about/components/molecules/ContactCard";
import { StatsRow } from "@/shared-sections/about/components/molecules/StatsRow";
import { SellingPoints } from "@/shared-sections/about/components/molecules/SellingPoints";
import { aboutData } from "@/data/shared-sections/about";
import { servicesData } from "@/data/shared-sections/services";
import { serviceDetailData } from "@/data/features/service-detail";
import type { ServiceOverviewProps } from "@/features/service-detail/types";

/* brand chrome borrowed from about (single source) */
const { years, call, stats } = aboutData;
const { ctaHref } = serviceDetailData;

/* the about band for one service: its photo, name and intro, its selling points, stats and call to action */
export const ServiceOverview = async ({ serviceKey, tone = "base" }: ServiceOverviewProps) => {
  const item = servicesData.items.find((entry) => entry.key === serviceKey);
  if (!item) return null;

  const t = await getTranslations("service-detail");
  const ts = await getTranslations("services");
  const ta = await getTranslations("about");
  /* the service's four pills, most important first: a real i18n array, each label its own key */
  const pointItems = (t.raw(`items.${item.key}.points`) as string[]).map((label) => ({ key: label, label }));
  /* stats: value from about's data, label by key */
  const statItems = stats.map((stat) => ({
    key: stat.key,
    value: stat.value,
    label: ta(`stats.${stat.key}`),
  }));

  return (
    <SectionWrapper id="service-detail" tone={tone} backdrop="alternate">
      <Container>
        <ProfileSplit
          media={
            <Media
              src={item.image}
              alt={ts(`items.${item.key}.title`)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              shape="fill"
            />
          }
          badge={
            <YearsBadge
              value={years.value}
              line1={ta(`years.${years.key}.line1`)}
              line2={ta(`years.${years.key}.line2`)}
            />
          }
          contact={<ContactCard label={ta(call.key)} phone={call.number} href={call.href} />}
          heading={
            <SectionHeading
              layout="profile"
              eyebrow={t("overviewEyebrow")}
              /* about's two line title: the service's name, then its promise in gold */
              title={t(`items.${item.key}.titleLead`)}
              rise={t(`items.${item.key}.titleRise`)}
              accent={t(`items.${item.key}.titleAccent`)}
              description={t(`items.${item.key}.intro`)}
            />
          }
          points={<SellingPoints items={pointItems} />}
          /* the stats box slides in as one piece after the pills, as in about */
          stats={
            <Reveal motion="fromRight" order={pointItems.length}>
              <StatsRow items={statItems} />
            </Reveal>
          }
          action={
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          }
        />
      </Container>
    </SectionWrapper>
  );
};
