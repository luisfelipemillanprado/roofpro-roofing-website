import { getTranslations } from "next-intl/server";
import { EmailForm } from "@/shared-sections/contact/components/molecules/EmailForm";
import { Media } from "@/common/media/components/Media";
import { Reveal } from "@/common/reveal/components/Reveal";
import { SectionHeading } from "@/common/section-header/components/SectionHeading";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { contactData } from "@/data/shared-sections/contact";
import type { ContactProps } from "@/shared-sections/contact/types";
import { Container } from "@/common/container/components/Container";

const { heading, image, cta, input } = contactData;

export const Contact = async ({ tone = "base" }: ContactProps) => {
  const t = await getTranslations("contact");

  return (
    <SectionWrapper id="contact" tone={tone} backdrop="pantiles">
      <Container>
        {/* border outside the theme-dark pin so --line follows the page theme */}
        <div className="relative isolate overflow-hidden rounded-card border border-line px-5 py-12 sm:p-10">
          {/* background: image + contact scrims (side + bottom) */}
          <div className="absolute inset-0 z-behind">
            <Media
              src={image}
              alt={t("imageAlt")}
              shape="fill"
              /* the panel spans the container, capped at 1280px */
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            <div className="absolute inset-0 overlay-contact-side" />
            <div className="absolute inset-0 overlay-contact-bottom" />
          </div>

          <div className="theme-dark grid max-w-2xl gap-8">
            <Reveal>
              <SectionHeading
                layout="banner"
                eyebrow={t(heading.eyebrow)}
                title={t(heading.titleLead)}
                accent={t(heading.titleAccent)}
                description={t(heading.description)}
              />
            </Reveal>
            {/* the closing form arrives last, on the slower crescendo pace */}
            <Reveal tempo="crescendo" order={1}>
              <EmailForm
                emailLabel={t(input.label)}
                emailPlaceholder={t(input.placeholder)}
                submitLabel={t(cta.key)}
                sendingLabel={t(cta.sendingKey)}
                sentLabel={t(cta.sentKey)}
                errorLabel={t(cta.errorKey)}
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
};
