import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { buildContactLeadEmail, type ContactLead } from "@/app/api/contact/templates/contact-lead";
import { company } from "@/data/site";

/* one client per process; region and credentials come from the environment */
const client = new SESv2Client({
  requestHandler: {
    connectionTimeout: 3_000,
    requestTimeout: 5_000,
    /* without it the timeout only logs a warning */
    throwOnRequestTimeout: true,
  },
});

export const sendContactEmail = async (lead: ContactLead) => {
  const from = process.env.SES_FROM;
  const to = process.env.CONTACT_TO;
  if (!from || !to) throw new Error("SES is not configured: SES_FROM and CONTACT_TO are required");

  const { subject, text } = await buildContactLeadEmail(lead);

  await client.send(
    new SendEmailCommand({
      FromEmailAddress: `${company.name} Leads <${from}>`,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: [lead.email],
      /* SES defaults to 7-bit ASCII; the ES copy carries accents */
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: { Text: { Data: text, Charset: "UTF-8" } },
        },
      },
    }),
  );
};
