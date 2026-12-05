"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/motionPreference";
import { gsap, MM_EASE, useGSAP } from "@/lib/gsap";

// The edge each image curtain collapses toward.
const COLLAPSE_ORIGIN = {
  bottom: "50% 100%",
  left: "0% 50%",
  right: "100% 50%",
} as const;
type CollapseEdge = keyof typeof COLLAPSE_ORIGIN;

const isWide = () => window.matchMedia("(min-width: 1024px)").matches;

// The About page's GSAP motion. The page stays a server component; this
// wrapper (display: contents, so it adds no box) finds its pieces by data
// attributes:
//   [data-about-hero-visual]  the hero record: zooms in on load, leans toward
//                             a mouse pointer, drifts and turns on scroll
//   [data-about-curtain]      a brand-gradient curtain over a photo that
//                             collapses toward its value's edge (bottom, left,
//                             right) when the photo scrolls in; optional
//                             data-about-delay (seconds)
//   [data-about-media]        the photo's own layer, beside its curtain:
//                             settles from a slight zoom as the curtain opens;
//                             with data-about-parallax it also drifts on scroll
//   [data-about-rings]        the quote's rings: expand while it scrolls past
// The existing CSS loops (disc spin, equaliser, breathing rings, scan line)
// run on their own elements, never on these. Every tween lives in this one
// context, so a revert (reduced motion switched on, unmount) unwinds them in
// order. With reduced motion (the OS setting or "Pause motion") nothing here
// runs, and curtains stay at their default `opacity-0`.
export default function AboutMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      // Lifts the CSS first-paint guard on the hero record (public-base.css).
      root.setAttribute("data-about-ready", "");
      if (reducedMotion) return;
      const cleanups: Array<() => void> = [];

      // Hero record.
      const visual = root.querySelector<HTMLElement>(
        "[data-about-hero-visual]",
      );
      const hero = visual?.closest("section");
      if (visual && hero) {
        gsap.set(visual, { transformPerspective: 900 });
        gsap.fromTo(
          visual,
          { opacity: 0, scale: 0.86 },
          { opacity: 1, scale: 1, duration: 1.5, delay: 0.2, ease: MM_EASE },
        );
        gsap.to(visual, {
          y: () => (isWide() ? 140 : 50),
          rotation: 8,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        const lean = { duration: 0.8, ease: "power3" };
        const toRX = gsap.quickTo(visual, "rotationX", lean);
        const toRY = gsap.quickTo(visual, "rotationY", lean);
        const finePointer = window.matchMedia(
          "(hover: hover) and (pointer: fine)",
        );
        const onMove = (e: PointerEvent) => {
          if (!finePointer.matches) return;
          const rect = hero.getBoundingClientRect();
          toRX(-((e.clientY - rect.top) / rect.height - 0.5) * 10);
          toRY(((e.clientX - rect.left) / rect.width - 0.5) * 14);
        };
        const onLeave = () => {
          toRX(0);
          toRY(0);
        };
        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          hero.removeEventListener("pointermove", onMove);
          hero.removeEventListener("pointerleave", onLeave);
        });
      }

      // Photo curtains, the zoom settle under them, and photo parallax.
      gsap.utils
        .toArray<HTMLElement>("[data-about-curtain]", root)
        .forEach((curtain) => {
          const frame = curtain.parentElement;
          if (!frame) return;
          const edge = (curtain.dataset.aboutCurtain ??
            "bottom") as CollapseEdge;
          const axis = edge === "bottom" ? "scaleY" : "scaleX";
          const media = frame.querySelector<HTMLElement>("[data-about-media]");
          const parallax = media?.hasAttribute("data-about-parallax") ?? false;
          // A drifting photo rests slightly enlarged so its edges never show.
          const rest = parallax ? 1.08 : 1;

          const delay = Number(curtain.dataset.aboutDelay ?? 0);

          const tl = gsap.timeline({
            scrollTrigger: { trigger: frame, start: "top 80%", once: true },
          });
          tl.fromTo(
            curtain,
            { opacity: 1, [axis]: 1, transformOrigin: COLLAPSE_ORIGIN[edge] },
            { [axis]: 0, duration: 1.25, ease: "power4.inOut" },
            delay,
          );
          if (media) {
            tl.fromTo(
              media,
              { scale: rest + 0.22 },
              { scale: rest, duration: 1.8, ease: MM_EASE },
              delay + 0.1,
            );
          }
          if (media && parallax) {
            gsap.fromTo(
              media,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        });

      // Quote rings.
      const rings = root.querySelector<HTMLElement>("[data-about-rings]");
      if (rings?.parentElement) {
        gsap.fromTo(
          rings,
          { scale: 0.8, opacity: 0.6 },
          {
            scale: 1.15,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rings.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      return () => cleanups.forEach((cleanup) => cleanup());
    },
    { scope: ref, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className="contents" data-about-motion>
      {children}
    </div>
  );
}
