"use client";

import { ReactNode } from "react";
import { useFocusOnMount } from "@/lib/useFocusOnMount";
import styles from "./ConfirmCard.module.css";

// Shown in place of a form after it has been sent. The form's submit button
// is gone, so the heading takes focus: a screen reader announces it, and Tab
// continues from here (A11Y-15).
export default function ConfirmCard({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  return (
    <div className={styles["confirm-card"]}>
      <h2 ref={headingRef} tabIndex={-1}>
        {title}
      </h2>
      <p>{children}</p>
      {actions ? <div className="route-actions gap-4">{actions}</div> : null}
    </div>
  );
}
