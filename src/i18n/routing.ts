import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  /* as-needed: English at /, Spanish under /es */
  localePrefix: "as-needed",
  /* always open in English: no guess from the browser or a past visit, only the switch changes it */
  localeDetection: false,
  /* nothing reads a remembered locale, so none is stored: the site sets no cookie */
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
};
