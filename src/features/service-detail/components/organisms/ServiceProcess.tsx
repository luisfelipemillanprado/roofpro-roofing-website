import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { PitchWrapper } from "@/common/pitch-wrapper/components/PitchWrapper";
import { Button } from "@/common/call-to-actions/components/Button";
import { StatList } from "@/common/stat-list/components/StatList";
import { IconCardList } from "@/common/icon-card-list/components/IconCardList";
import { serviceDetailData } from "@/data/pages/service-detail";
import { Container } from "@/common/container/components/Container";
import type { ServiceProcessProps } from "@/features/service-detail/types";

const { process, stats, ctaHref } = serviceDetailData;

export const ServiceProcess = async ({ serviceKey, tone = "base" }: ServiceProcessProps) => {
  const t = await getTranslations("service-detail");

  /* stats: value from data, label by key */
  const statItems = stats.map((stat) => ({
    key: stat.key,
    icon: stat.icon,
    value: stat.value,
    label: t(`stats.${stat.key}.label`),
  }));

  /* cards: per-service steps, icon from data, text by key */
  const cardItems = process.map((item) => ({
    key: item.key,
    icon: item.icon,
    title: t(`items.${serviceKey}.process.steps.${item.key}.title`),
    description: t(`items.${serviceKey}.process.steps.${item.key}.description`),
  }));

  return (
    <SectionWrapper tone={tone} backdrop="octagonal">
      <Container>
        <PitchWrapper
          heading={
            <SectionHeading
              align="center-until-md"
              eyebrow={t("processEyebrow")}
              title={t("processTitleLead")}
              accent={t("processTitleAccent")}
              description={t("processDescription")}
            />
          }
          stats={<StatList stats={statItems} />}
          action={
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          }
        >
          <IconCardList cards={cardItems} />
        </PitchWrapper>
      </Container>
    </SectionWrapper>
  );
};
