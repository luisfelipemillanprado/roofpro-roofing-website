import type { HeroWrapperProps } from "@/common/hero-wrapper/types";
import { Container } from "@/common/container/components/Container";
import { Media } from "@/common/media/components/Media";

/* full-viewport dark intro band — image + scrims behind, content centered */
export const HeroWrapper = ({ children, image, imageAlt, id }: HeroWrapperProps) => (
  <section id={id} className="relative isolate overflow-hidden theme-dark">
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

    {/* lg height = viewport minus the marquee, so both fit one screen; desk air above and below gives way on a short screen, down to 1rem */}
    <Container>
      <div className="grid min-h-svh content-center pt-35 pb-19 lg:min-h-[calc(100svh-var(--spacing-marquee))] desk:grid-rows-[minmax(1rem,4.25fr)_auto_minmax(1rem,4.75fr)] desk:pt-header desk:pb-0 desk:before:content-[''] desk:after:content-['']">
        {children}
      </div>
    </Container>
  </section>
);
