"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import { ActionButton } from "@/common/call-to-action/components/ActionButton";
import { Reveal } from "@/common/reveal/components/Reveal";
import type { EmailFormProps, EmailFormStatus } from "@/shared-sections/contact/types";

/* client island: only the form needs state, keeping the section server-rendered */
export const EmailForm = ({
  emailLabel,
  emailPlaceholder,
  submitLabel,
  sendingLabel,
  sentLabel,
  errorLabel,
}: EmailFormProps) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<EmailFormStatus>("idle");

  /* clear the confirmation after a pause; auto-cleans on unmount or status change */
  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          /* bots fill the hidden field, humans leave it empty */
          contact_time: new FormData(e.currentTarget).get("contact_time"),
          /* time on the page: the server flags submissions faster than a human could type */
          elapsedMs: performance.now(),
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("sent");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  const message = status === "sent" ? sentLabel : status === "error" ? errorLabel : "";

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-[1fr_auto]">
      <label htmlFor="contact-email" className="sr-only">
        {emailLabel}
      </label>
      {/* the field rises after the copy; the submit button stays put */}
      <Reveal order={1} fill>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={emailPlaceholder}
          className="rounded-full border border-line-control bg-glass-faint px-6 py-4 text-base text-white outline-none placeholder:text-white/50 focus-visible:border-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
        />
      </Reveal>
      {/* honeypot: hidden from users and assistive tech, a lure for bots */}
      <input
        type="text"
        name="contact_time"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <ActionButton
        label={status === "submitting" ? sendingLabel : submitLabel}
        disabled={status === "submitting"}
      />
      <p role="status" aria-live="polite" className="text-sm text-white/90 sm:col-span-2">
        {message}
      </p>
    </form>
  );
};
