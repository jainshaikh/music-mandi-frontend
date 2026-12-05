import type { Metadata } from "next";
import MarketingHero from "@/components/public/MarketingHero";
import PageShell from "@/components/public/PageShell";
import ArtistSubmitForm from "@/components/public/forms/ArtistSubmitForm";

const TITLE = "Send Us Your Music";
const DESCRIPTION =
  "No fees, no gatekeepers. Our A&R team listens to everything.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/artists/submit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// PageShell gives it the same top offset as every other inner page, so
// the kicker and headline start below the fixed chrome (RES-02).
export default function ArtistSubmitPage() {
  return (
    <PageShell>
      <MarketingHero
        kicker="Artist submission"
        title={TITLE}
        description={DESCRIPTION}
      />
      <div className="page-wrap">
        <section className="content-section">
          <ArtistSubmitForm />
        </section>
      </div>
    </PageShell>
  );
}
