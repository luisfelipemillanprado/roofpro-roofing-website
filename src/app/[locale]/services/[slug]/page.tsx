import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { routeMetadata } from "@/seo/metadata";
import { breadcrumbJsonLd, serviceJsonLd } from "@/seo/structured-data";
import { JsonLd } from "@/common/json-ld/components/JsonLd";
import { PageHeader } from "@/shared-sections/page-header/components/organisms/PageHeader";
import { Marquee } from "@/shared-sections/marquee/components/organisms/Marquee";
import { ServiceOverview } from "@/features/service-detail/components/organisms/ServiceOverview";
import { Projects } from "@/shared-sections/projects/components/Projects";
import { Faq } from "@/shared-sections/faq/components/organisms/Faq";
import { Products } from "@/shared-sections/products/components/Products";
import { Contact } from "@/shared-sections/contact/components/organisms/Contact";
import { servicesData } from "@/data/shared-sections/services";
import { pageHeaderData } from "@/data/shared-sections/page-header";

const { items } = servicesData;

type Props = { params: Promise<{ locale: string; slug: string }> };

/* fixed service set -> unknown slug 404s */
export const dynamicParams = false;

/* SSG: one page per service slug */
export function generateStaticParams() {
  return items.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = items.find((item) => item.slug === slug);
  if (!service) return {};
  const t = await getTranslations({ locale: locale as Locale, namespace: "services" });
  const tm = await getTranslations({ locale: locale as Locale, namespace: "metadata.pages.serviceDetail" });
  const td = await getTranslations({ locale: locale as Locale, namespace: "service-detail" });
  /* the service with its city for the title, the page intro for the description; both feed the share card */
  const copy = {
    title: tm("title", { service: t(`items.${service.key}.title`) }),
    description: td(`items.${service.key}.intro`),
  };
  return { ...copy, ...(await routeMetadata(locale as Locale, `/services/${slug}`, copy)) };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;

  /* untrusted param -> resolve or 404 */
  const service = items.find((item) => item.slug === slug);
  if (!service) notFound();

  /* service name from the shared section, its intro from the page namespace, the hero from /services */
  const t = await getTranslations("services");
  const td = await getTranslations("service-detail");
  const th = await getTranslations("page-header.pages.services");

  return (
    <>
      <JsonLd
        data={await breadcrumbJsonLd(locale as Locale, "/services", {
          name: t(`items.${service.key}.title`),
          href: `/services/${slug}`,
        })}
      />
      <JsonLd
        data={serviceJsonLd(locale as Locale, {
          name: t(`items.${service.key}.title`),
          description: td(`items.${service.key}.intro`),
          href: `/services/${slug}`,
          image: service.image,
        })}
      />
      {/* the /services hero with a way back to every service; the service names itself in the overview below */}
      <PageHeader
        titleLead={th(pageHeaderData.titleLeadKey)}
        titleAccent={th(pageHeaderData.titleAccentKey)}
        description={th(pageHeaderData.descriptionKey)}
        secondaryCta="services"
      />
      <Marquee />
      <ServiceOverview serviceKey={service.key} />
      {/* the closest finished jobs, its questions, then the service's own shop shelf */}
      <Projects variant="contact" tone="muted" service={service.key} />
      <Faq variant={service.key} tone="base" />
      <Products tone="muted" limit={6} category={service.productCategory} />
      <Contact />
    </>
  );
}
