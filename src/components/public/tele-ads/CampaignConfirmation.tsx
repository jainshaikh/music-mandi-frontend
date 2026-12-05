"use client";

import Link from "next/link";
import { useFocusOnMount } from "@/lib/useFocusOnMount";
import styles from "./CampaignConfirmation.module.css";

// Ported from the prototype's `sellerCampaignConfirmation()`. It replaces the
// builder (and its contact dialog), so its heading takes focus (A11Y-15).
export default function CampaignConfirmation({
  onCreateAnother,
}: {
  onCreateAnother: () => void;
}) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>();
  return (
    <div className={styles["tp-page"]}>
      <div className={styles["seller-success"]}>
        <div className={styles.checkmark} aria-hidden="true">
          &#10003;
        </div>
        <span
          className="route-kicker"
          style={{ display: "block", marginTop: 20 }}
        >
          Seller Ads campaign submitted
        </span>
        <h1 ref={headingRef} tabIndex={-1}>
          Your campaign is in review.
        </h1>
        <p>
          We have saved your advertiser account and campaign. The team can now
          review the creative, audience, and delivery settings before launch.
        </p>
        <div className="route-actions" style={{ justifyContent: "center" }}>
          {/* There is no advertiser dashboard yet (it 404'd), so the main
              action goes back to the TELE ADs page. */}
          <Link className="btn fill" href="/tele-ads">
            Back to TELE ADs
          </Link>
          {/* Same route as this page — reset local state instead of a Link
              navigation, since Next won't remount a client component when
              navigating to the URL it's already on. */}
          <button type="button" className="btn" onClick={onCreateAnother}>
            Create Another Campaign
          </button>
        </div>
      </div>
    </div>
  );
}
