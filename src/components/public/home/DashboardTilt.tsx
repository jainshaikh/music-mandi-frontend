"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/motionPreference";
import { gsap, MM_EASE, ScrollTrigger, useGSAP } from "@/lib/gsap";

// The panel's resting tilt; the server-rendered inline style matches it.
const REST_X = 7;
const REST_Y = -8;

// The One Platform dashboard's motion. Only this wrapper is a client
// component, so the section and the mock dashboard render on the server
// (PERF-10). It finds its pieces by data attributes:
//   [data-tilt]         the panel: leans toward a mouse pointer
//   [data-dash-badge]   the two chips: pop in, float, and parallax
//   [data-dash-metric]  the metric tiles: stagger in
//   [data-dash-chart]   the chart: its line draws in
// Scrolling into view, the stage rises and lays back into its resting tilt.
// With reduced motion (the OS setting or "Pause motion") nothing moves and the
// panel stays at its resting tilt; with a touch pointer there is no lean
// (ANI-04). The outer element is never transformed, so ScrollTrigger measures
// a stable box and the pointer area doesn't shift under the cursor.
export default function DashboardTilt({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const stage = wrap?.firstElementChild as HTMLElement | null;
      const card = wrap?.querySelector<HTMLElement>("[data-tilt]");
      if (!wrap || !stage || !card) return;
      gsap.set(card, { rotationX: REST_X, rotationY: REST_Y, y: 0 });
      if (reducedMotion) return;

      const badges = gsap.utils.toArray<HTMLElement>("[data-dash-badge]", wrap);
      const metrics = wrap.querySelectorAll("[data-dash-metric]");
      const chart = wrap.querySelector("[data-dash-chart]");

      // Pointer lean: eased with quickTo instead of a CSS transition, and
      // with the original's small lift toward the pointer.
      const lean = { duration: 0.7, ease: "power3" };
      const toRX = gsap.quickTo(card, "rotationX", lean);
      const toRY = gsap.quickTo(card, "rotationY", lean);
      const toY = gsap.quickTo(card, "y", lean);
      const coarse = window.matchMedia("(pointer: coarse)");
      let rect: DOMRect | null = null;
      let leaning = false;
      const onMove = (e: PointerEvent) => {
        if (coarse.matches) return;
        rect ??= wrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        leaning = true;
        toRX(REST_X - y * 5);
        toRY(REST_Y + x * 7);
        toY(y * 8);
      };
      const onLeave = () => {
        rect = null;
        if (!leaning) return;
        leaning = false;
        toRX(REST_X);
        toRY(REST_Y);
        toY(0);
      };
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onLeave, { passive: true });

      // Everything that animates the stage, badges, metrics and chart lives
      // in one matchMedia context, so a revert (reduced motion switched on,
      // a breakpoint crossed, unmount) unwinds those tweens in reverse order
      // and leaves each element exactly as the server rendered it.
      // Badges never take a 3D transform (force3D: false): inside the
      // panel's perspective, Safari would depth-sort them behind it (QA
      // BUG-06). Each badge property has its own channel so they combine:
      // parallax (y), float (yPercent), pop-in (scale, opacity).
      const flat = { force3D: false };
      const mm = gsap.matchMedia();
      mm.add(
        { phone: "(max-width: 639.98px)", wide: "(min-width: 640px)" },
        (ctx) => {
          const phone = Boolean(ctx.conditions?.phone);

          // Scrubbed to the scroll position: the stage rises and lays back
          // into place, and the badges drift at their own depths. Gentler on
          // phones.
          gsap.fromTo(
            stage,
            {
              y: phone ? 70 : 140,
              rotationX: phone ? 12 : 22,
              scale: 0.92,
              opacity: 0.35,
              transformPerspective: 1400,
              transformOrigin: "50% 100%",
            },
            {
              y: 0,
              rotationX: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "top 30%",
                scrub: true,
              },
            },
          );
          badges.forEach((badge, i) =>
            gsap.fromTo(
              badge,
              { ...flat, y: (i % 2 ? -1 : 1) * (phone ? 20 : 60) },
              {
                ...flat,
                y: (i % 2 ? 1 : -1) * (phone ? 20 : 60),
                ease: "none",
                scrollTrigger: {
                  trigger: wrap,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            ),
          );

          // The float loops only while the section is on screen.
          const floats = badges.map((badge, i) =>
            gsap.to(badge, {
              ...flat,
              yPercent: i % 2 ? 24 : -24,
              duration: 2.4 + i * 0.6,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              paused: true,
            }),
          );
          ScrollTrigger.create({
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) =>
              floats.forEach((tween) =>
                self.isActive ? tween.play() : tween.pause(),
              ),
          });

          // Played once, when the panel is well into view.
          gsap
            .timeline({
              defaults: { ease: MM_EASE },
              scrollTrigger: { trigger: wrap, start: "top 70%", once: true },
            })
            .from(badges, {
              ...flat,
              scale: 0.6,
              opacity: 0,
              duration: 0.9,
              ease: "back.out(1.8)",
              stagger: 0.18,
            })
            .from(
              metrics,
              { y: 26, opacity: 0, duration: 0.8, stagger: 0.1 },
              0.1,
            )
            .fromTo(
              chart,
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.6,
                ease: "power2.inOut",
              },
              0.3,
            );
        },
      );

      return () => {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("scroll", onLeave);
        mm.revert();
      };
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={wrapRef}>
      <div className={className}>{children}</div>
    </div>
  );
}
