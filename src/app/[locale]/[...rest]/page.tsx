import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

/* the 404 tab title; Next adds noindex to every 404 response on its own */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "not-found" });
  return { title: t("title") };
}

/* unknown paths inside a locale: hand them to the localized not-found */
export default function CatchAllPage() {
  notFound();
}
