import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { RatingBadge } from "@/common/rating-badge/components/RatingBadge";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { Button } from "@/common/call-to-action/components/Button";
import { MosaicList } from "@/common/mosaic/components/MosaicList";
import { ViewerProvider, ViewerExpandButton } from "@/common/image-viewer/components/ViewerProvider";
import { ArrowLink } from "@/common/call-to-action/components/ArrowLink";
import { getTranslations } from "next-intl/server";
import { projectsData } from "@/data/shared-sections/projects";
import { googleRatingData } from "@/data/shared-sections/google-rating";
import type { ProjectsProps } from "@/shared-sections/projects/types";
import { Container } from "@/common/container/components/Container";

const { heading, badge, ctaHref, items, byService, viewer } = projectsData;
const { logo } = googleRatingData;

export const Projects = async ({ variant, tone = "muted", limit, offset = 0, service }: ProjectsProps) => {
  const t = await getTranslations("projects");
  /* data: order + image; text by key */
  /* service: its curated six in their order; else limit+offset: home first six, about next six, full on /projects */
  const picked = service
    ? byService[service].flatMap((key) => items.filter((project) => project.key === key))
    : items.slice(offset, limit == null ? undefined : offset + limit);
  const cards = picked.map((project) => ({
    key: project.key,
    image: project.image,
    title: t(`items.${project.key}.title`),
    description: t(`items.${project.key}.description`),
  }));

  return (
    <SectionWrapper id="projects" tone={tone} backdrop="alternate">
      <Container>
        <div className="grid gap-13">
          <SectionHeader
            eyebrow={t(heading.eyebrow)}
            title={t(heading.titleLead)}
            rise={t(heading.titleRise)}
            accent={t(heading.titleAccent)}
            description={t(heading.description)}
            badge={<RatingBadge score={badge.score} logo={logo} caption={`${badge.count} ${t(badge.key)}`} />}
          >
            <Button href={ctaHref[variant].href} variant="secondary" pulse>
              {t(ctaHref[variant].key)}
            </Button>
          </SectionHeader>

          {/* home/about: arrow link to the projects page; projects page: expand button opens the viewer */}
          {variant === "viewAll" ? (
            <MosaicList
              cards={cards}
              renderAction={(card) => (
                <ArrowLink
                  href={ctaHref.viewAll.href}
                  label={`${card.description} ${t("action.viewProjects")}`}
                  pulse
                />
              )}
            />
          ) : (
            <ViewerProvider
              cards={cards}
              closeLabel={t(viewer.close)}
              previousLabel={t(viewer.previous)}
              nextLabel={t(viewer.next)}
            >
              <MosaicList
                cards={cards}
                renderAction={(card, index) => (
                  <ViewerExpandButton index={index} label={`${card.description} ${t("action.viewImage")}`} />
                )}
              />
            </ViewerProvider>
          )}
        </div>
      </Container>
    </SectionWrapper>
  );
};
