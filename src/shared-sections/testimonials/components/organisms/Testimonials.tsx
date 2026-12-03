import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Button } from "@/common/call-to-actions/components/Button";
import { RatingBadge } from "@/common/rating-badge/components/RatingBadge";
import { TestimonialList } from "@/shared-sections/testimonials/components/molecules/TestimonialList";
import { getTranslations } from "next-intl/server";
import { testimonialsData } from "@/data/shared-sections/testimonials";
import { googleRatingData } from "@/data/shared-sections/google-rating";
import type { TestimonialsProps } from "@/shared-sections/testimonials/types";
import { Container } from "@/common/container/components/Container";

const { heading, ctaHref, rating, items } = testimonialsData;
const { score, logo } = googleRatingData;

export const Testimonials = async ({
  variant,
  tone = "muted",
  group,
  backdrop = "shingles",
}: TestimonialsProps) => {
  const t = await getTranslations("testimonial");
  /* data: the page's group set (avatar + order); text by key */
  const cards = items[group].map((testimonial) => ({
    key: testimonial.key,
    avatar: testimonial.avatar,
    quote: t(`items.${testimonial.key}.quote`),
    name: t(`items.${testimonial.key}.name`),
    location: t(`items.${testimonial.key}.location`),
  }));

  return (
    <SectionWrapper id="testimonials" tone={tone} backdrop={backdrop}>
      <Container>
        <div className="grid gap-13">
          <SectionHeader
            eyebrow={t(heading.eyebrow)}
            title={t(heading.titleLead)}
            accent={t(heading.titleAccent)}
            description={t(heading.description)}
            badge={<RatingBadge score={score} logo={logo} caption={`${rating.count} ${t("reviews")}`} />}
          >
            <Button href={ctaHref[variant].href} variant="secondary" pulse>
              {t(ctaHref[variant].key)}
            </Button>
          </SectionHeader>

          <TestimonialList cards={cards} logo={logo} />
        </div>
      </Container>
    </SectionWrapper>
  );
};
