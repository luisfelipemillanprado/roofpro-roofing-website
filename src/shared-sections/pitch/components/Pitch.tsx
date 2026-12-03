import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { PitchWrapper } from "@/common/pitch-wrapper/components/PitchWrapper";
import { Button } from "@/common/call-to-actions/components/Button";
import { StatList } from "@/common/stat-list/components/StatList";
import { IconCardList } from "@/common/icon-card-list/components/IconCardList";
import { getTranslations } from "next-intl/server";
import { pitchData } from "@/data/shared-sections/pitch";
import type { PitchProps } from "@/shared-sections/pitch/types";
import { Container } from "@/common/container/components/Container";

export const Pitch = async ({ variant, tone = "base" }: PitchProps) => {
  const t = await getTranslations("pitch");
  const { ctaHref, items, stats } = pitchData[variant];

  /* stats: value from data, label by key */
  const statItems = stats.map((stat) => ({
    key: stat.key,
    icon: stat.icon,
    value: stat.value,
    label: t(`${stat.key}.label`),
  }));

  /* cards: text by key + highlight tags */
  const cardItems = items.map((item) => ({
    key: item.key,
    icon: item.icon,
    title: t(`${item.key}.title`),
    description: t(`${item.key}.description`),
    highlights: { label: t(`${item.key}.highlights.label`), accent: t(`${item.key}.highlights.accent`) },
  }));

  return (
    <SectionWrapper tone={tone} backdrop="octagonal">
      <Container>
        <PitchWrapper
          heading={
            <SectionHeading
              align="left"
              eyebrow={t(`${variant}.eyebrow`)}
              title={t(`${variant}.titleLead`)}
              accent={t(`${variant}.titleAccent`)}
              description={t(`${variant}.description`)}
              accentWrap="own-line"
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
