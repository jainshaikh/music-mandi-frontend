"use client";

import { useId } from "react";
import FlowDialog from "@/components/public/FlowDialog";

// Ported from the prototype's inline `preview()` helper inside `builder()` —
// a 3-step "customer experience" preview (call starts / audio plays / SMS
// arrives), shared by both the "Preview full ad" (creative section) and
// "Preview ad" (review section) buttons.
export default function AdPreviewModal({
  sms,
  onClose,
}: {
  sms: string;
  onClose: () => void;
}) {
  const id = useId();
  return (
    <FlowDialog
      labelledBy={`${id}-kicker ${id}-title`}
      describedBy={`${id}-steps`}
      initialFocus=".modal-x"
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
        <span className="route-kicker" id={`${id}-kicker`}>
          Seller Ads preview
        </span>
        <h3 id={`${id}-title`}>Customer experience</h3>
        {/* One column on phones, three from the site's 620px breakpoint
            (RES-08): three columns at 320px were under 90px each. */}
        <div
          id={`${id}-steps`}
          className="mm-sm:grid-cols-3 grid grid-cols-1 gap-2.5"
        >
          <div className="seller-review-card">
            <small>01</small>
            <b>Call starts</b>
            <p>Connection window opens.</p>
          </div>
          <div className="seller-review-card">
            <small>02</small>
            <b>Audio plays</b>
            <p>Your Seller Ads audio message plays.</p>
          </div>
          <div className="seller-review-card">
            <small>03</small>
            <b>SMS &amp; WhatsApp arrives</b>
            <p>{sms}</p>
          </div>
        </div>
      </div>
    </FlowDialog>
  );
}
