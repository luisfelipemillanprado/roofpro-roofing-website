import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/shared-sections/page-header/components/organisms/PageHeader";
import { pageHeaderData } from "@/data/shared-sections/page-header";

/* 404 hero: the shared page header, with the way back home as its primary */
export const NotFound = async () => {
  const t = await getTranslations("not-found");

  return (
    <PageHeader
      titleLead={t(pageHeaderData.titleLeadKey)}
      titleAccent={t(pageHeaderData.titleAccentKey)}
      description={t(pageHeaderData.descriptionKey)}
      primaryCta="home"
      secondaryCta="services"
    />
  );
};
