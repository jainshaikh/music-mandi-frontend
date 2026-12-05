"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import FlowDialog from "@/components/public/FlowDialog";
import styles from "./SellerContactModal.module.css";

export type SellerContactInput = {
  name: string;
  email: string;
  company: string;
  phone: string;
};

type FieldErrors = { name?: string; email?: string };

// Collects just enough contact info to notify the team and confirm receipt
// back to the advertiser by email — no account/password, since there's no
// real advertiser auth or dashboard backend yet. SellerAccountModal (full
// account creation) is intentionally not ported; see CampaignBuilder.tsx.
export default function SellerContactModal({
  onClose,
  onSubmit,
  submitting = false,
  error,
}: {
  onClose: () => void;
  onSubmit: (input: SellerContactInput) => void;
  submitting?: boolean;
  error?: string;
}) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const submitRef = useRef<HTMLButtonElement | null>(null);

  // The submit button is disabled while sending, which drops its focus.
  // When a send fails, put focus back on it; the error is announced by its
  // own alert.
  useEffect(() => {
    if (!submitting && error) submitRef.current?.focus();
  }, [submitting, error]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    // `required` lets a name of only spaces through, so check the trimmed
    // values and say what's wrong instead of doing nothing (A11Y-12).
    const next: FieldErrors = {};
    if (!trimmedName) next.name = "Enter your name.";
    if (!trimmedEmail) next.email = "Enter your work email.";
    setErrors(next);
    const firstInvalid = next.name
      ? nameRef.current
      : next.email
        ? emailRef.current
        : null;
    if (firstInvalid) {
      // Focusing the field announces its error (aria-describedby). If it
      // already has focus, re-focus it so the error is still read out.
      if (document.activeElement === firstInvalid) firstInvalid.blur();
      firstInvalid.focus();
      return;
    }
    onSubmit({
      name: trimmedName,
      email: trimmedEmail,
      company: company.trim(),
      phone: phone.trim(),
    });
  };

  const errorProps = (field: keyof FieldErrors) =>
    errors[field]
      ? { "aria-invalid": true, "aria-describedby": `${id}-${field}-error` }
      : {};

  const fieldError = (field: keyof FieldErrors) =>
    errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-2 text-sm text-[#ff708f]">
        {errors[field]}
      </p>
    ) : null;

  return (
    <FlowDialog
      className={styles["seller-account-modal"]}
      labelledBy={`${id}-title`}
      describedBy={`${id}-intro`}
      initialFocus={`[id="${id}-name"]`}
      onClose={onClose}
    >
      <div className="flow-modal-card">
        <button
          className="modal-x"
          type="button"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <span className="route-kicker">Save your campaign</span>
        <h3 id={`${id}-title`}>Where should we send updates?</h3>
        <p
          id={`${id}-intro`}
          style={{ color: "#8e98a8", marginTop: -12, marginBottom: 22 }}
        >
          Your campaign is ready. Share your contact details so our team can
          confirm receipt and follow up once it&apos;s reviewed.
        </p>
        <form onSubmit={handleSubmit}>
          <div className={styles["seller-account-grid"]}>
            <div className="seller-field">
              <label htmlFor={`${id}-name`}>
                Name{" "}
                <span className={styles["required-star"]} aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={nameRef}
                id={`${id}-name`}
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name)
                    setErrors((p) => ({ ...p, name: undefined }));
                }}
                required
                {...errorProps("name")}
              />
              {fieldError("name")}
            </div>
            <div className="seller-field">
              <label htmlFor={`${id}-email`}>
                Work email{" "}
                <span className={styles["required-star"]} aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={emailRef}
                id={`${id}-email`}
                autoComplete="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email)
                    setErrors((p) => ({ ...p, email: undefined }));
                }}
                required
                {...errorProps("email")}
              />
              {fieldError("email")}
            </div>
            <div className="seller-field">
              <label htmlFor={`${id}-company`}>
                Company <span className={styles.optional}>optional</span>
              </label>
              <input
                id={`${id}-company`}
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="seller-field">
              <label htmlFor={`${id}-phone`}>
                Phone <span className={styles.optional}>optional</span>
              </label>
              <input
                id={`${id}-phone`}
                autoComplete="tel"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>
          {error ? (
            <p role="alert" className="mt-4 text-sm text-[#ff708f]">
              {error}
            </p>
          ) : null}
          <button
            ref={submitRef}
            className="btn fill"
            type="submit"
            style={{ width: "100%", marginTop: 18 }}
            disabled={submitting}
          >
            {submitting ? "Submitting…" : "Submit campaign for review"}
          </button>
        </form>
      </div>
    </FlowDialog>
  );
}
