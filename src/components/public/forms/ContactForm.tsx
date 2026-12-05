"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ELAPSED_FIELD, HONEYPOT_FIELD } from "@/lib/formGuard";
import { showToast } from "@/lib/toast";
import RequiredMark from "@/components/public/RequiredMark";
import styles from "./ContactForm.module.css";

const SEND_ERROR = "Could not send your message. Please try again.";

const TOPICS = [
  "General enquiry",
  "Artist or release",
  "TELE Ads",
  "Partnership",
  "Press",
];

// Posts to /api/integrations/contact — an interim, frontend-hosted SendGrid
// route standing in for the real backend (see docs/DECISIONS.md DEC-017).
export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [sendError, setSendError] = useState("");
  const mountedAt = useRef(0);
  const submitRef = useRef<HTMLButtonElement | null>(null);
  const sentHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  // Focus follows the outcome (A11Y-15, A11Y-16): to the success heading,
  // which replaces the form, or back to Send, which was disabled (and so
  // lost focus) while sending; the failure itself is announced by its alert.
  useEffect(() => {
    if (status === "sent") sentHeadingRef.current?.focus();
    else if (status === "idle" && sendError) submitRef.current?.focus();
  }, [status, sendError]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    setSendError("");
    setStatus("submitting");

    try {
      const res = await fetch("/api/integrations/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          phone: data.get("phone"),
          topic,
          message: data.get("message"),
          [HONEYPOT_FIELD]: data.get(HONEYPOT_FIELD),
          [ELAPSED_FIELD]: Date.now() - mountedAt.current,
        }),
      });

      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("idle");
      // Shown inline until the next attempt (the toast alone faded after a
      // few seconds). The toast still appears, but isn't announced: the
      // inline alert already is.
      setSendError(SEND_ERROR);
      showToast(SEND_ERROR, { announce: false });
    }
  };

  if (status === "sent") {
    return (
      <div className={styles["contact-success"]}>
        <span>Message sent</span>
        <h2 ref={sentHeadingRef} tabIndex={-1}>
          Thanks. We have your enquiry.
        </h2>
        <p>The right Music Mandi team can now pick this up.</p>
        <Link className="btn fill" href="/">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className={styles["contact-form-head"]}>
        <span>Send an enquiry</span>
        <h2>Tell us what you need.</h2>
        <p>Give us enough context to route your message correctly.</p>
      </div>
      <form id="contactForm" onSubmit={onSubmit}>
        {/* Honeypot (see src/lib/formGuard.ts) — hidden from people and
            screen readers; bots that fill every input fill this too. */}
        <div className="sr-only" aria-hidden="true">
          <label>
            Website
            <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {/* The shared marketing `.field` (label above its control), so Contact
            and Submit Music compute the same label, input and focus styles
            (VIS-06). Labels used to wrap their inputs, which then inherited
            the 10 px bold label type. */}
        <div className={styles["contact-fields"]}>
          <div className="field">
            <label htmlFor="contact-name">
              Name
              <RequiredMark />
            </label>
            {/* Named without the "*" (read as "star"); `required` says it
                (A11Y-27). The asterisk is the shared red RequiredMark, as
                on Submit Music (VIS-06). */}
            <input
              id="contact-name"
              name="name"
              maxLength={100}
              autoComplete="name"
              aria-label="Name"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="contact-email">
              Email
              <RequiredMark />
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              maxLength={254}
              autoComplete="email"
              aria-label="Email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              maxLength={150}
              autoComplete="organization"
            />
          </div>
          <div className="field">
            <label htmlFor="contact-phone">Phone</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              maxLength={30}
              autoComplete="tel"
            />
          </div>
          <div className="field full">
            <label htmlFor="contact-topic">What is this about?</label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="contact-message">
              Message
              <RequiredMark />
            </label>
            <textarea
              id="contact-message"
              name="message"
              maxLength={5000}
              aria-label="Message"
              required
            />
          </div>
        </div>
        <div
          className={cn(
            styles["sub-nudge"],
            (topic === "Artist or release" || topic === "TELE Ads") &&
              styles.on,
          )}
        >
          {topic === "Artist or release" ? (
            <>
              Already ready to submit?{" "}
              <Link
                href="/artists/submit"
                aria-label="Use the music submission flow"
              >
                Use the music submission flow &rarr;
              </Link>
            </>
          ) : topic === "TELE Ads" ? (
            <>
              Ready to build the campaign?{" "}
              <Link href="/tele-ads/create" aria-label="Open campaign builder">
                Open campaign builder &rarr;
              </Link>
            </>
          ) : null}
        </div>
        {sendError ? (
          <p role="alert" className="mt-4 text-sm text-[#ff708f]">
            {sendError}
          </p>
        ) : null}
        <button
          ref={submitRef}
          className={cn("btn fill", styles["contact-send"])}
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
        </button>
      </form>
    </>
  );
}
