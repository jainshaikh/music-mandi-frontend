"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/motionPreference";
import { gsap, MM_EASE, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Reveal from "../Reveal";

const SYSTEMS = [
  {
    n: "01",
    title: "Release Manager",
    p: "Plan, schedule, and ship releases from a single dashboard.",
  },
  {
    n: "02",
    title: "Global Distribution",
    p: "Reach global DSPs through our distribution network.",
  },
  {
    n: "03",
    title: "Rights Registry",
    p: "Record every track, split, and contract in one place.",
  },
  {
    n: "04",
    title: "Royalty Splits",
    p: "Set collaborator shares once and keep payouts organized.",
  },
  {
    n: "05",
    title: "Live Analytics",
    p: "See streams, listeners, and geography in one view.",
  },
  {
    n: "06",
    title: "Fast Payouts",
    p: "Track balances and withdrawal history clearly.",
  },
  {
    n: "07",
    title: "Catalog Management",
    p: "Manage artists, releases, metadata, and assets together.",
  },
  {
    n: "08",
    title: "Playlist Pitching",
    p: "Prepare releases for editorial opportunities.",
  },
  {
    n: "09",
    title: "Tamasha Slots",
    p: "Pitch original music into the weekly Tamasha pipeline.",
  },
];

// How the track travels between two cards as the section scrolls: it lingers
// with each card centred and glides through the middle of each step, so the
// highlighted card is centred whenever the scrolling stops (QA BUG-07) while
// the pan still follows the scroll continuously, as the original did.
const DWELL = gsap.parseEase("power2.inOut");

export default function SystemsCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  // Scroll-driven horizontal pan (GSAP ScrollTrigger). The section reserves a
  // tall run and its inner viewport is CSS-sticky, so nothing is pinned and
  // Lenis is never fighting a pin spacer. Layout is measured only when
  // ScrollTrigger refreshes (resize, fonts, page height changes), never per
  // scroll frame, and the track is written only when its position changes.
  // React re-renders only when the highlighted card changes (9 times per
  // pass). With reduced motion the track steps from card to card instead.
  useGSAP(
    () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const cardCount = track.children.length;
      let maxX = 0;
      let step = 0;
      let centerOffset = 0;
      let lastX = Number.NaN;
      const setX = gsap.quickSetter(track, "x", "px");

      const measure = () => {
        maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const first = track.children[0] as HTMLElement;
        const second = track.children[1] as HTMLElement | undefined;
        step = second ? second.offsetLeft - first.offsetLeft : 0;
        centerOffset = (viewport.clientWidth - first.offsetWidth) / 2;
      };

      const render = (progress: number) => {
        const t = progress * (cardCount - 1);
        const whole = Math.floor(t);
        const position = reducedMotion
          ? Math.round(t)
          : Math.min(cardCount - 1, whole + DWELL(t - whole));
        const x = gsap.utils.clamp(0, maxX, position * step - centerOffset);
        if (x !== lastX) {
          lastX = x;
          setX(-x);
        }
        const active = Math.round(t);
        setActiveIndex((prev) => (prev === active ? prev : active));
      };

      const pan = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onRefresh: (self) => {
          measure();
          lastX = Number.NaN;
          render(self.progress);
        },
        onUpdate: (self) => render(self.progress),
      });
      measure();
      render(pan.progress);

      // The track's own compositor layer only while the section is on
      // screen, not for the whole visit (ANI-07).
      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          track.style.willChange = self.isActive ? "transform" : "";
        },
      });

      // The row of cards slides in once as the section arrives.
      if (!reducedMotion) {
        gsap.from(viewport, {
          x: 90,
          opacity: 0,
          duration: 1.1,
          ease: MM_EASE,
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        });
      }

      return () => {
        track.style.willChange = "";
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  // The newly highlighted card's copy lifts into place as its colours change
  // (the colours and scale stay CSS transitions).
  useGSAP(
    () => {
      if (reducedMotion) return;
      const card = trackRef.current?.children[activeIndex];
      if (!card) return;
      gsap.from(card.querySelectorAll("[data-system-copy]"), {
        y: 18,
        duration: 0.7,
        ease: MM_EASE,
        stagger: 0.06,
      });
    },
    {
      scope: sectionRef,
      dependencies: [activeIndex, reducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <section ref={sectionRef} className="bg-mm-navy relative z-10 h-[360vh]">
      <div className="px-mm-gutter sticky top-19 flex h-[calc(100svh-76px)] flex-col justify-center overflow-hidden py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <Reveal as="div" className="eyebrow">
            One account
          </Reveal>
          <Reveal
            as="h2"
            className="mt-4 text-4xl leading-none font-bold tracking-tighter text-balance text-white sm:text-7xl lg:text-8xl"
          >
            Nine Systems.
            <br />
            <span className="serif">One Release Flow.</span>
          </Reveal>
        </div>

        {/* Edge fade instead of a hard clip, so neighbouring cards read as a
            peek of what's next rather than as cut-off content. */}
        <div
          className="w-full overflow-hidden mask-[linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
          ref={viewportRef}
        >
          {/* Positioned by ScrollTrigger every frame it moves, so no CSS
              transform transition (it would lag behind the scroll). */}
          <div className="flex w-max gap-4 pb-2" ref={trackRef}>
            {SYSTEMS.map((s, i) => (
              <article
                key={s.n}
                // Informational only — no hover arrow or cursor-grow, which
                // advertised a click that does nothing (QA BUG-07).
                className={cn(
                  // 80vw below sm so a 320px screen still shows a whole card
                  // plus a peek of the next one; capped at the old 300px.
                  "relative min-h-60 w-[80vw] max-w-75 shrink-0 scale-95 overflow-hidden rounded-2xl border border-white/12 bg-slate-900 p-6 opacity-50 transition duration-500 ease-out sm:min-h-75 sm:w-100 sm:max-w-none sm:p-8 lg:w-115",
                  i === activeIndex &&
                    "from-mm-brand-1 to-mm-brand-2 scale-100 bg-linear-to-br opacity-100",
                )}
              >
                {/* Text on the active card's brand gradient is Button Ink;
                    the dimmed cards' copy is white so it still reads at
                    4.5:1 through their 50% opacity (A11Y-24). */}
                <span
                  className={cn(
                    "serif text-3xl transition-colors duration-500 ease-out",
                    i === activeIndex
                      ? "text-mm-button-ink/80"
                      : "text-white/80",
                  )}
                >
                  {s.n}
                </span>
                <h3
                  data-system-copy
                  className={cn(
                    "mt-10 mb-3.5 text-2xl leading-none tracking-tighter uppercase transition-colors duration-500 ease-out sm:mt-16 sm:text-4xl lg:text-5xl",
                    i === activeIndex ? "text-mm-button-ink" : "text-white",
                  )}
                >
                  {s.title}
                </h3>
                <p
                  data-system-copy
                  className={cn(
                    "max-w-xs text-sm transition-colors duration-500 ease-out",
                    i === activeIndex ? "text-mm-button-ink" : "text-white",
                  )}
                >
                  {s.p}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
