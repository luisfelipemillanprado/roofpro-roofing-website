import { hasLocale } from "next-intl";
import { checkRateLimit } from "@/app/api/contact/rate-limit";
import { sendContactEmail } from "@/app/api/contact/send-email";
import { routing, type Locale } from "@/i18n/routing";

/* a real email form never sends more than a couple hundred bytes */
const MAX_BODY_BYTES = 2_000;
/* minimum time a human needs to fill the form; faster is almost certainly a bot */
const MIN_ELAPSED_MS = 2_500;
const MAX_EMAIL_LENGTH = 254;
/* the html standard's pattern for input type=email, with a dotted domain */
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
/* longest page url a lead may carry */
const MAX_PAGE_LENGTH = 200;

type ContactPayload = {
  email?: unknown;
  contact_time?: unknown; /* honeypot: real users never see or fill this */
  elapsedMs?: unknown;
};

/* the form only reads the status */
const reply = (status: number) => Response.json({ ok: status === 200 }, { status });

/* last entry: appended by Traefik from the connection; earlier ones are client-supplied */
function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",").at(-1)?.trim() || "unknown";
}

/* CSRF guard: browsers set Origin on cross-site POSTs, so require our own host */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin") ?? "";
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  return URL.canParse(origin) && new URL(origin).host === host;
}

/* body text, or null past the cap: reading stops there, whatever length was declared */
async function readBody(request: Request): Promise<string | null> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString();
}

/* lead context from the referring page, trusted only when it is one of ours */
function leadContext(request: Request): { locale: Locale; page: string } {
  const referer = request.headers.get("referer") ?? "";
  const url = URL.canParse(referer) ? new URL(referer) : null;
  if (url?.origin !== request.headers.get("origin")) {
    return { locale: routing.defaultLocale, page: "unknown" };
  }
  const [, segment] = url.pathname.split("/");
  return {
    locale: hasLocale(routing.locales, segment) ? segment : routing.defaultLocale,
    page: `${url.origin}${url.pathname}`.slice(0, MAX_PAGE_LENGTH),
  };
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(403);
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415);

  const raw = await readBody(request);
  if (raw === null) return reply(413);

  let payload: ContactPayload | null;
  try {
    payload = JSON.parse(raw) as ContactPayload | null;
  } catch {
    return reply(400);
  }
  /* null is valid json */
  if (!payload) return reply(400);

  /* honeypot + time-trap: accept silently so bots get no signal to adapt */
  const trippedHoneypot = typeof payload.contact_time === "string" && payload.contact_time.length > 0;
  /* the form always sends the elapsed time, so a missing or non-numeric one is a script too */
  const tooFast = typeof payload.elapsedMs !== "number" || payload.elapsedMs < MIN_ELAPSED_MS;
  if (trippedHoneypot || tooFast) return reply(200);

  if (!checkRateLimit(clientIp(request))) return reply(429);

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) return reply(400);

  const { locale, page } = leadContext(request);
  try {
    await sendContactEmail({ email, locale, page, submittedAt: new Date() });
  } catch (error) {
    /* log the real cause with request context; keep the client response generic */
    console.error("[contact] failed to send lead", { locale, page }, error);
    return reply(502);
  }

  return reply(200);
}
