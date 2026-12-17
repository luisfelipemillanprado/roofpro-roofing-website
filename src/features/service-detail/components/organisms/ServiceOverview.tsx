import { getTranslations } from "next-intl/server";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Container } from "@/common/container/components/Container";
import { Reveal } from "@/common/reveal/components/Reveal";
import { Button } from "@/common/call-to-action/components/Button";
import { YearsBadge } from "@/shared-sections/about/components/molecules/YearsBadge";
import { ContactCard } from "@/shared-sections/about/components/molecules/ContactCard";
import { ServiceCover } from "@/features/service-detail/components/molecules/ServiceCover";
import { ServicePanel } from "@/features/service-detail/components/molecules/ServicePanel";
import { ServicePoints } from "@/features/service-detail/components/molecules/ServicePoints";
import { ServiceSteps } from "@/features/service-detail/components/molecules/ServiceSteps";
import { aboutData } from "@/data/shared-sections/about";
import { servicesData } from "@/data/shared-sections/services";
import { serviceDetailData } from "@/data/features/service-detail";
import type { ServiceOverviewProps } from "@/features/service-detail/types";

/* brand badge and contact card borrowed from about (single source) */
const { years, call } = aboutData;
const { ctaHref } = serviceDetailData;

/* bento for one service: the cover photo, then what it includes, what to expect and who it suits */
export const ServiceOverview = async ({ serviceKey, tone = "base" }: ServiceOverviewProps) => {
  const item = servicesData.items.find((entry) => entry.key === serviceKey);
  if (!item) return null;

  const t = await getTranslations("service-detail");
  const ts = await getTranslations("services");
  const ta = await getTranslations("about");
  /* real i18n arrays: six included lines, four steps, four cases */
  const included = t.raw(`items.${item.key}.included`) as string[];
  const steps = t.raw(`items.${item.key}.steps`) as string[];
  const ideal = t.raw(`items.${item.key}.ideal`) as string[];

  return (
    <SectionWrapper id="service-detail" tone={tone} backdrop="alternate">
      <Container>
        <div className="grid gap-13 xl:gap-20">
          {/* about's split: two even columns, 3.25rem apart */}
          <div className="grid gap-7 lg:grid-cols-2 lg:gap-x-13 lg:gap-y-6 lg:max-xl:gap-y-16 xl:grid-rows-[auto_1fr]">
            {/* stacked on tablet, the overhanging card gets about's 5rem before the next panel */}
            <div className="sm:max-lg:mb-13 xl:row-span-2">
              <Reveal fill>
                <ServiceCover
                  image={item.image}
                  imageAlt={ts(`items.${item.key}.title`)}
                  eyebrow={t("overviewEyebrow")}
                  title={t(`items.${item.key}.titleLead`)}
                  accent={t(`items.${item.key}.titleAccent`)}
                  description={t(`items.${item.key}.intro`)}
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
            <div className="grid gap-7 md:grid-cols-2 md:gap-6 lg:max-xl:col-span-2 lg:max-xl:grid-cols-subgrid lg:max-xl:gap-x-13">
              <Reveal order={2} fill>
                <ServicePanel title={t("expectTitle")} tone="muted">
                  <ServiceSteps items={steps} />
                </ServicePanel>
              </Reveal>
              <Reveal order={3} fill>
                <ServicePanel title={t("idealTitle")}>
                  <ServicePoints items={ideal} />
                </ServicePanel>
              </Reveal>
            </div>
          </div>
          {/* closes the section, centered under the bento */}
          <div className="justify-self-center">
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
};
