import { useTranslations } from "next-intl";
import { HeroWrapper } from "@/common/hero-wrapper/components/HeroWrapper";
import { Title } from "@/common/title/components/Title";
import { Text } from "@/common/text/components/Text";
import { Button } from "@/common/call-to-actions/components/Button";
import { ActionButton } from "@/common/call-to-actions/components/ActionButton";
import { errorData } from "@/data/shared-sections/error";
import type { ErrorViewProps } from "@/shared-sections/error/types";

const { image, heading, cta, ctaHref } = errorData;

/* error hero: the page header band with a retry and a way back home */
export const ErrorView = ({ retry }: ErrorViewProps) => {
  const t = useTranslations("error");

  return (
    /* decorative background: the copy carries the meaning */
    <HeroWrapper image={image.src} imageAlt="">
      <div className="grid grid-cols-1 justify-items-start gap-6.5 sm:max-w-120 md:max-[1440px]:ml-5">
        <Title
          as="h1"
          size="display"
          tone="white"
          accentTone="faint"
          text={t(heading.titleLead)}
          accent={t(heading.titleAccent)}
        />
        <Text size="lead" tone="muted" text={t(heading.description)} />
        <div className="mt-1 grid justify-items-start gap-4 sm:grid-flow-col sm:items-center sm:justify-start">
          {/* a form action, since the action button only submits */}
          <form action={retry}>
            <ActionButton label={t(cta.key)} />
          </form>
          <Button href={ctaHref.href} variant="ghost">
            {t(ctaHref.key)}
          </Button>
        </div>
      </div>
    </HeroWrapper>
  );
};
