import { getTranslations } from "next-intl/server";
import { SectionWrapper } from "@/common/section-wrapper/components/SectionWrapper";
import { SectionHeader } from "@/common/section-header/components/SectionHeader";
import { Button } from "@/common/call-to-action/components/Button";
import { Container } from "@/common/container/components/Container";
import { MosaicList } from "@/common/mosaic/components/MosaicList";
import { ViewerProvider, ViewerExpandButton } from "@/common/image-viewer/components/ViewerProvider";
import { OfficeMap } from "@/shared-sections/service-areas/components/molecules/OfficeMap";
import { serviceAreasData } from "@/data/shared-sections/service-areas";
import { company } from "@/data/site";
import type { ServiceAreasProps } from "@/shared-sections/service-areas/types";

const { heading, ctaHref, viewer, offices, map } = serviceAreasData;

export const ServiceAreas = async ({ tone = "base" }: ServiceAreasProps) => {
  const t = await getTranslations("service-areas");
  /* two sources joined by key: photo and pin here, name and address from company */
  const branches = offices.map((office) => ({ ...office, ...company.offices[office.key] }));
  /* the tile reads the same pair the pin does, as a title over its description */
  const officeCards = branches.map(({ key, image, name, address }) => ({
    key,
    image,
    title: name,
    description: address,
  }));

  return (
    <SectionWrapper id="service-areas" tone={tone} backdrop="alternate">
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

          {/* branch offices bento with the interactive Miami map between its two groups */}
          <ViewerProvider
            cards={officeCards}
            closeLabel={t(viewer.close)}
            previousLabel={t(viewer.previous)}
            nextLabel={t(viewer.next)}
          >
            <MosaicList
              cards={officeCards}
              pattern="centered"
              insert={
                <OfficeMap
                  styleUrl={map.styleUrl}
                  view={map.view}
                  limit={map.limit}
                  offices={branches}
                  labels={{
                    region: t(map.labels.region, { name: company.name }),
                    zoomIn: t(map.labels.zoomIn),
                    zoomOut: t(map.labels.zoomOut),
                    closePopup: t(map.labels.closePopup),
                    toggleAttribution: t(map.labels.toggleAttribution),
                    unavailable: t(map.labels.unavailable),
                  }}
                />
              }
              renderAction={(card, index) => (
                <ViewerExpandButton index={index} label={`${card.description} ${t("action.viewImage")}`} />
              )}
            />
          </ViewerProvider>
        </div>
      </Container>
    </SectionWrapper>
  );
};
