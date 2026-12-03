import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

/* next-intl docs: a call's own locale, else the [locale] root param; global-not-found has neither */
export default getRequestConfig(async ({ locale }) => {
  const requested = locale ?? (await rootParams.locale()) ?? routing.defaultLocale;
  if (!hasLocale(routing.locales, requested)) notFound();

  return {
    locale: requested,
    messages: (await import(`../../messages/${requested}.json`)).default,
  };
});
