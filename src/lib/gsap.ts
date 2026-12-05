// The one place GSAP is set up for the public site. Import gsap, ScrollTrigger
// and useGSAP from here (not from the packages) so plugins are registered
// exactly once, before any component uses them.
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { onLenis } from "@/lib/lenisInstance";

/** The site's `--mm-ease` (public-base.css), so GSAP motion and CSS
 *  transitions share one curve. */
export const MM_EASE = "mm";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  CustomEase.create(MM_EASE, "M0,0 C0.2,0.78 0.16,1 1,1");

  // Phones resize the viewport as the address bar shows and hides; refreshing
  // every trigger on each of those would make scrubbed motion jump.
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Lenis eases the wheel inside its own animation frame. Updating
  // ScrollTrigger from that same frame keeps scrubbed motion in step with the
  // eased scroll instead of a frame behind it. Native (touch) scrolling needs
  // nothing: ScrollTrigger listens to it directly.
  let offScroll: (() => void) | undefined;
  onLenis((lenis) => {
    offScroll?.();
    offScroll = lenis?.on("scroll", ScrollTrigger.update);
  });

  // Trigger positions are measured once; anything that changes the page's
  // height afterwards (web fonts, client-side navigation, an FAQ answer
  // opening) has to re-measure them, not only a window resize.
  let refreshTimer = 0;
  const scheduleRefresh = () => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  new ResizeObserver(scheduleRefresh).observe(document.body);
  document.fonts?.ready.then(scheduleRefresh);
}

export { gsap, ScrollTrigger, useGSAP };
