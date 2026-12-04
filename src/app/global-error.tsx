"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { company } from "@/data/site";
import { inter, jakarta } from "@/app/styles/fonts";
import { ErrorView } from "@/shared-sections/error/components/ErrorView";
import en from "../../i18n-builder/messages/(shared-sections)/error/en.json";
import es from "../../i18n-builder/messages/(shared-sections)/error/es.json";
import "./globals.css";

/* only the error copy ships with this file, not the whole catalog */
const messages = { en: { error: en }, es: { error: es } };

/* root boundary: replaces the layout when it fails, so it brings its own html, styles and fonts */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  /* the layout is gone, so the locale comes from the url */
  const pathname = usePathname();
  const [, segment] = pathname.split("/");
  const locale = hasLocale(routing.locales, segment) ? segment : routing.defaultLocale;

  /* this boundary outlives client navigation, so the way home re-renders the new route */
  const failedAt = useRef(pathname);
  useEffect(() => {
    if (pathname !== failedAt.current) retry();
  }, [pathname, retry]);

  return (
    <html lang={locale} className={`${inter.variable} ${jakarta.variable}`}>
      <body className="antialiased">
        <title>{`${messages[locale].error.title} | ${company.name}`}</title>
        <NextIntlClientProvider locale={locale} messages={messages[locale]}>
          <main>
            <ErrorView retry={retry} />
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
