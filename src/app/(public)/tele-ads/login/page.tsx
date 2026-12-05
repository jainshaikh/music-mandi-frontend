import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { TELE_ADS_LOGIN_ENABLED } from "@/lib/features";
import PageShell from "@/components/public/PageShell";
import LoginForm from "@/components/public/forms/LoginForm";
import styles from "./page.module.css";

// UI-only demo screen with hardcoded demo credentials — must not be indexed.
export const metadata: Metadata = {
  title: "TELE ADs Advertiser Login",
  robots: { index: false, follow: false },
};

export default function TeleAdsLoginPage() {
  // Not open yet (A11Y-22): send visitors, and any old link or bookmark, to
  // the TELE ADs page rather than an unfinished sign-in form.
  if (!TELE_ADS_LOGIN_ENABLED) redirect("/tele-ads");
  return (
    <PageShell>
      <div className={styles["tp-wrap"]}>
        <section
          className={styles["tp-section"]}
          style={{ paddingTop: "14vh" }}
        >
          <LoginForm tone={true} />
        </section>
      </div>
    </PageShell>
  );
}
