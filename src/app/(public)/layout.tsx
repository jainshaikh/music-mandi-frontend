import type { Metadata } from "next";
import "./public-base.css";
import "@/components/public/shared.css";
import SmoothScroll from "@/components/public/SmoothScroll";
import AnnouncementBar from "@/components/public/AnnouncementBar";
import Nav from "@/components/public/Nav";
import CustomCursor from "@/components/public/CustomCursor";
import PauseOffscreenAnimations from "@/components/public/PauseOffscreenAnimations";
import Footer from "@/components/public/Footer";
import Toast from "@/components/public/Toast";
import { PUBLIC_INIT_SCRIPT } from "@/lib/motionInit";

// Tab titles name the page and the site (A11Y-25). The home page sets an
// absolute title, since its own already starts with the site name.
export const metadata: Metadata = {
  title: { default: "Music Mandi", template: "%s · Music Mandi" },
};

// Wraps every public marketing route. `mm-public` is a literal global class
// (not a CSS Module) — public-base.css and shared.css key off it directly so
// the legacy design tokens/utilities stay scoped to this subtree only.
//
// AnnouncementBar and Nav must stay in this order (not alphabetized) — Nav
// reacts to the announcement bar being dismissed via a CSS sibling selector
// (see PublicChrome.theme.css), which only matches when AnnouncementBar is
// Nav's preceding sibling in the DOM.
//
// The inline script sets this wrapper's pre-paint state before anything is
// drawn: a saved "Pause motion" choice (A11Y-08), a dismissed announcement
// (PERF-07) and the JavaScript flag that lets scroll reveals start hidden
// (PERF-01). `suppressHydrationWarning` covers the attributes it adds. The skip link is the first Tab stop on every route
// (A11Y-25).
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mm-public" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: PUBLIC_INIT_SCRIPT }} />
      <a className="btn light skip-link" href="#main">
        Skip to content
      </a>
      <SmoothScroll />
      <PauseOffscreenAnimations />
      <AnnouncementBar />
      <Nav />
      <CustomCursor />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
