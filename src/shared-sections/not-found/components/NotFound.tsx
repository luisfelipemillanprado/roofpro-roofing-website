import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/shared-sections/page-header/components/organisms/PageHeader";

/* 404 hero: the shared page header, with the way back home as its primary */
export const NotFound = async () => {
  const t = await getTranslations("not-found");

  return (
    <PageHeader
      titleLead={t("titleLead")}
      titleAccent={t("titleAccent")}
      description={t("description")}
      primaryCta="home"
      secondaryCta="services"
    />
  );
};
