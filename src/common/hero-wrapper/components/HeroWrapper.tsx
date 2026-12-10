import type { HeroWrapperProps } from "@/common/hero-wrapper/types";
import { Container } from "@/common/container/components/Container";
import { Media } from "@/common/media/components/Media";

/* full-viewport dark intro band — image + scrims behind, content centered */
export const HeroWrapper = ({ children, image, imageAlt, id }: HeroWrapperProps) => (
  <section id={id} className="theme-dark relative isolate overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 z-behind">
      <Media
        src={image}
        alt={imageAlt}
        shape="fill"
        sizes="100vw"
        /* the page's largest paint: fetched at once and ahead of everything else */
        eager="high"
      />
      <div className="absolute inset-0 overlay-hero-side" />
      <div className="absolute inset-0 overlay-hero-bottom" />
    </div>

    {/* lg height = viewport minus the marquee, so both fit one screen */}
    <Container>
      <div className="grid min-h-svh content-center pt-35 pb-19 lg:min-h-[calc(100svh-3.5rem)] lg:short:pt-24">
        {children}
      </div>
    </Container>
  </section>
);
