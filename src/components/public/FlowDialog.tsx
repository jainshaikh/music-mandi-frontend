"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TOP_LAYER_EVENT } from "@/lib/topLayer";

type Props = {
  /** Extra classes on the overlay, e.g. a modal's own CSS Module class. */
  className?: string;
  /** Space-separated ids of the elements that name the dialog. */
  labelledBy: string;
  describedBy?: string;
  /** Selector for what gets focus when the dialog opens. */
  initialFocus: string;
  onClose: () => void;
  children: ReactNode;
};

// The shared `.flow-modal` overlay (shared.css) as a native modal <dialog>
// (A11Y-11). `showModal()` puts it in the top layer and makes the rest of the
// page inert, so Tab, clicks and screen readers stay inside; Escape closes it.
// It opens when mounted and closes when unmounted, so callers keep rendering
// it conditionally, as before. Focus goes back to whatever opened it.
export default function FlowDialog({
  className,
  labelledBy,
  describedBy,
  initialFocus,
  onClose,
  children,
}: Props) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialog.showModal();
    window.dispatchEvent(new Event(TOP_LAYER_EVENT));
    dialog.querySelector<HTMLElement>(initialFocus)?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [initialFocus]);

  return (
    <dialog
      ref={ref}
      className={cn("flow-modal", className)}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      data-lenis-prevent
      // Escape closes the native dialog; keep the caller's state in step.
      // `close` fires a task later, so skip the ones that are stale by then:
      // from the cleanup's own close() (the dialog is detached), or from
      // React's development double-mount (it has been reopened).
      onClose={(e) => {
        const dialog = e.currentTarget;
        if (dialog.isConnected && !dialog.open) onClose();
      }}
      // The dialog itself is the dimmed overlay, so a click that lands on it
      // (not on the card) is a backdrop click, as with the old <div>.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
