import { getTranslations } from "next-intl/server";
import { company } from "@/data/site";
import type { Locale } from "@/i18n/routing";

/* input for the internal lead-notification email */
export interface ContactLead {
  email: string;
  locale: Locale;
  page: string;
  submittedAt: Date;
}

/* the business reads its leads in its own time */
const formatSubmittedAt = ({ locale, submittedAt }: ContactLead) =>
  new Intl.DateTimeFormat(`${locale}-US`, {
    timeZone: company.timeZone,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(submittedAt);

/* format the lead email; text only for now, HTML can be added without touching SES */
export const buildContactLeadEmail = async (lead: ContactLead) => {
  const t = await getTranslations({ locale: lead.locale, namespace: "contact-email" });
  const text = [
    `${t("email")}: ${lead.email}`,
    `${t("submitted")}: ${formatSubmittedAt(lead)}`,
    `${t("locale")}: ${lead.locale}`,
    `${t("page")}: ${lead.page}`,
  ].join("\n");

  /* the address keeps mail clients from threading every lead together */
  return { subject: `${t("subject")}: ${lead.email}`, text };
};
