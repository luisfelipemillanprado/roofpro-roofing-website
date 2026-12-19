import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Button } from "@/common/call-to-action/components/Button";
import { FaqList } from "@/shared-sections/faq/components/molecules/FaqList";
import { getTranslations } from "next-intl/server";
import { faqData } from "@/data/shared-sections/faq";
import type { FaqProps } from "@/shared-sections/faq/types";
import { Container } from "@/common/container/components/Container";

const { heading, ctaHref } = faqData;

export const Faq = async ({ variant, tone = "muted" }: FaqProps) => {
  const t = await getTranslations("faq");
  /* data: per-variant items; text by full key */
  const cards = faqData[variant].items.map((item) => ({
    key: item.key,
    question: t(`${item.key}.q`),
    answer: t(`${item.key}.a`),
  }));

  return (
    <SectionWrapper id="faq" tone={tone} backdrop="alternate">
      <Container>
        <div className="grid gap-13">
          <SectionHeader
            eyebrow={t(heading.eyebrow)}
            title={t(heading.titleLead)}
            accent={t(heading.titleAccent)}
            description={t(heading.description)}
          >
            <Button href={ctaHref.href} variant="secondary" pulse>
              {t(ctaHref.key)}
            </Button>
          </SectionHeader>

          {/* the header's full width while it sits left; capped and centred under it from lg, where it centres too */}
          <div className="w-full lg:mx-auto lg:max-w-3xl">
            <FaqList cards={cards} />
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
};
