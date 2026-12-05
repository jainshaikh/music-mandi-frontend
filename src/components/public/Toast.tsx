"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { TOAST_EVENT, type ToastDetail } from "@/lib/toast";
import styles from "./Toast.module.css";

// How long a toast stays up. It was 2.6 s, too short to read a message
// (WCAG 2.2.1); 5 s is the audit's minimum (A11Y-16).
const VISIBLE_MS = 5000;
// The fade-out (Toast.module.css, 0.3s) finishes before the text
// is cleared, so it never vanishes mid-fade.
const FADE_MS = 300;

// Mounted once in the (public) layout so it's available on every public
// route. Fires via the `showToast()` helper in src/lib/toast.ts.
//
// The pill is visual only; screen readers hear toasts through a separate
// polite live region that is always mounted (a region added at the same
// moment as its text is often missed). Each toast is announced once, and
// only when its caller asks for it (A11Y-16).
export default function Toast() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const clearTimers = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    const handler = (e: Event) => {
      const { message: text, announce } = (e as CustomEvent<ToastDetail>)
        .detail;
      clearTimers();
      setMessage(text);
      setVisible(true);
      // Emptied first, so the same message twice in a row is still a change
      // the live region reports.
      setAnnouncement("");
      if (announce)
        timers.current.push(setTimeout(() => setAnnouncement(text), 50));
      timers.current.push(
        setTimeout(() => setVisible(false), VISIBLE_MS),
        setTimeout(() => {
          setMessage("");
          setAnnouncement("");
        }, VISIBLE_MS + FADE_MS),
      );
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => {
      window.removeEventListener(TOAST_EVENT, handler);
      clearTimers();
    };
  }, []);

  return (
    <>
      <div
        className={cn(styles.toast, visible && styles.on)}
        id="flowToast"
        aria-hidden="true"
      >
        {message}
      </div>
      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </div>
    </>
  );
}
