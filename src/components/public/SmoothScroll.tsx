"use client";

import { useEffect, useSyncExternalStore } from "react";
// Required, not cosmetic: the root layout pins <html> to `h-full`, so without
// this sheet's `html.lenis { height: auto }` Lenis never notices the page
// getting taller (client-side navigation, FAQ toggles) and clamps the wheel
// to the old height — the page "jumps back up" and can't scroll further.
import "lenis/dist/lenis.css";
import { useReducedMotion } from "@/lib/motionPreference";
import { setLenis } from "@/lib/lenisInstance";

// Lenis only smooths the mouse wheel; touch scrolling stays native.
const WHEEL_QUERY = "(hover: hover) and (pointer: fine)";
const subscribeWheel = (onChange: () => void) => {
  const query = window.matchMedia(WHEEL_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const readWheel = () => window.matchMedia(WHEEL_QUERY).matches;
const serverFalse = () => false;

// Mounted once in the (public) layout. Adds eased/momentum wheel scrolling on
// top of the native scroll-behavior:smooth (which still handles anchor
// jumps). PERF-06 / ANI-04:
// - not used, and never downloaded, on touch-only devices;
// - not used with reduced motion (the OS setting or "Pause motion"), and it
//   follows a change to either live;
// - its animation loop runs only while a wheel scroll is easing, not every
//   frame for the whole visit.
// The instance is published through lib/lenisInstance.ts so GSAP's
// ScrollTrigger (lib/gsap.ts) updates in the same frame as each eased step.
export default function SmoothScroll() {
  const hasWheel = useSyncExternalStore(subscribeWheel, readWheel, serverFalse);
  const reducedMotion = useReducedMotion();
  const enabled = hasWheel && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let teardown = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
        stopInertiaOnNavigate: true,
      });
      let raf = 0;
      const tick = (time: number) => {
        lenis.raf(time);
        raf = lenis.isScrolling === "smooth" ? requestAnimationFrame(tick) : 0;
      };
      const wake = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };
      window.addEventListener("wheel", wake, { passive: true });
      setLenis(lenis);
      teardown = () => {
        window.removeEventListener("wheel", wake);
        cancelAnimationFrame(raf);
        setLenis(null);
        lenis.destroy();
      };
    });
    return () => {
      cancelled = true;
      teardown();
    };
  }, [enabled]);

  return null;
}
