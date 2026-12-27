import { Logo } from "@/common/logo/components/Logo";
import { Socials } from "@/common/socials/components/Socials";
import { Text } from "@/common/text/components/Text";
import { FooterCertifications } from "@/layout/footer/components/molecules/FooterCertifications";
import type { FooterBrandProps } from "@/layout/footer/types";

/* brand column: logo, description, social profiles and certification badges */
export const FooterBrand = ({ description, certifications }: FooterBrandProps) => (
  <div className="grid content-start justify-items-center gap-5 text-center sm:justify-items-start sm:text-left">
    <Logo />
    <div className="max-w-xs">
      <Text size="lead" tone="muted" text={description} />
    </div>
    <div className="mt-1">
      <Socials />
    </div>
    <FooterCertifications items={certifications} />
  </div>
);
