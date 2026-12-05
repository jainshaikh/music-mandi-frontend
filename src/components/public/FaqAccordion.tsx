"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./FaqAccordion.module.css";

export type FaqRow = { q: string; a: string };

/**
 * Reusable FAQ accordion used on the home page (and, later, the /tele-ads page).
 */
export default function FaqAccordion({
  items,
  firstOpen = false,
}: {
  items: FaqRow[];
  firstOpen?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    firstOpen ? 0 : null,
  );
  const id = useId();

  return (
    <div className={styles["faq-items"]}>
      {/* Closed answers are inert, so they're neither read nor reachable
          while collapsed (A11Y-23); the "+" is decoration. */}
      {items.map((row, i) => (
        <div
          className={cn(styles["faq-item"], openIndex === i && styles.open)}
          key={row.q}
        >
          <button
            type="button"
            className={styles["faq-q"]}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
            aria-controls={`${id}-answer-${i}`}
          >
            {row.q} <span aria-hidden="true">+</span>
          </button>
          <div
            className={styles["faq-a"]}
            id={`${id}-answer-${i}`}
            inert={openIndex !== i}
          >
            <div className={styles["faq-a-inner"]}>
              <p>{row.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
