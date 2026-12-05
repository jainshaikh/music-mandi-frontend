"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";
import { useMotionPaused, useReducedMotion } from "@/lib/motionPreference";
import { gsap, MM_EASE, useGSAP } from "@/lib/gsap";
import { pauseVideo, playMuted } from "@/lib/autoplayVideo";

const SLIDE_COUNT = 3;
const AUTOPLAY_MS = 6500;
// The next slide's video mounts this long before its turn (PERF-02).
const PREFETCH_LEAD_MS = 2000;

// Page visibility as an external store: read from `document.hidden` on the
// client from the first render, instead of assuming "visible" (ANI-07).
const subscribeVisibility = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};
const readVisible = () => !document.hidden;
const serverVisible = () => true;

// Visitors who ask to save data, or are on a 2G connection, get the posters
// only; the slides still crossfade (PERF-02). 3G is deliberately not on the
// list: Chrome reports ordinary slow 4G as "3g", and those visitors keep the
// video.
function videoIsAffordable() {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!connection) return true;
  return !connection.saveData && !/2g/.test(connection.effectiveType ?? "");
}

// Each name has -1920 and -960 .mp4 + .webp (first-frame poster) cuts in
// public/assets, re-encoded from the 1080p originals at CRF 26 (QA MM-001 —
// the old 1280w/640w CRF 27–28 cuts looked soft). Phones get the 960w cut,
// shown whole as a 16:9 band. New sizes get new names: /assets is served
// `immutable`, so overwriting a file in place would never reach visitors
// who already cached it.
const SLIDE_MEDIA = ["release-track", "tamasha-music", "tele-ads"];
// Same range as Tailwind's `max-mm-sm:` (width < --breakpoint-mm-sm), so the
// 960w media and the stacked phone layout always switch together.
const MOBILE_MEDIA = "(max-width: 619.98px)";

// Desktop: the media fills the slide behind the copy. `top-px`, not
// `inset-0`: Chrome skips media that exactly fills the viewport as an LCP
// candidate (treats it as a background), so the slide-1 poster never counted
// and an off-screen slide's video later became the "LCP" instead; the 1px
// strip sits under the opaque announcement bar/nav.
// Phones (≤620px): a full-width 16:9 band above the copy. A full-screen
// `object-cover` of these 16:9 collages showed only the middle ~26% of the
// frame on a phone, cutting people off at both edges (QA BUG-13).
const MEDIA_FRAME_CLASS =
  "pointer-events-none absolute inset-x-0 top-px z-0 h-full max-mm-sm:relative max-mm-sm:top-0 max-mm-sm:aspect-video max-mm-sm:h-auto";
const MEDIA_CLASS = "absolute inset-0 h-full w-full object-cover object-center";
// The headline's gradient words (the brand gradient clipped to the text).
const GRADIENT_CLASS =
  "from-mm-brand-1 to-mm-brand-2 pr-mm-hero-pad inline-block bg-linear-to-r bg-clip-text text-transparent";

const SLIDE_CLASS =
  "bg-mm-ink px-mm-gutter transition-mm-slide max-mm-md:pt-29.5 absolute inset-0 flex items-center overflow-hidden pt-32.5 pb-20 max-mm-sm:relative max-mm-sm:inset-auto max-mm-sm:col-start-1 max-mm-sm:row-start-1 max-mm-sm:flex-col max-mm-sm:items-stretch max-mm-sm:px-0 max-mm-sm:pt-25 max-mm-sm:pb-0";

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  // Video waits for window `load` so it never competes with the HTML/CSS/JS
  // and the slide-1 poster for bandwidth — on slow connections that
  // contention is what kept the page unusable for tens of seconds.
  const [videoReady, setVideoReady] = useState(false);
  // All three slide posters mount once the page has loaded (they are small),
  // so changing slide never waits on decoding the next one; only the videos
  // are held back (PERF-02).
  const [postersReady, setPostersReady] = useState(false);
  // Slides whose media has started loading stay mounted, so switching back
  // never re-downloads. A slide loads when it becomes active, or early once
  // the slide before it can play through.
  const [loaded, setLoaded] = useState<boolean[]>([false, false, false]);
  // Autoplay and the active video only run while the hero is on screen and
  // the tab is visible (QA BUG-03).
  const [inView, setInView] = useState(true);
  const pageVisible = useSyncExternalStore(
    subscribeVisibility,
    readVisible,
    serverVisible,
  );
  const playing = inView && pageVisible;
  // Pause/play (A11Y-05, A11Y-07). The slideshow and its videos play by
  // default, even when the OS asks for reduced motion (owner's decision,
  // 2026-12-06): until the visitor uses this control, only the footer's
  // "Pause motion" choice starts it paused. Paused means no rotation and no
  // video. The GSAP entrances below still follow `reducedMotion` (the OS
  // setting or "Pause motion").
  const reducedMotion = useReducedMotion();
  const motionPaused = useMotionPaused();
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? motionPaused;
  // Rotation also waits while the pointer is over the hero, or keyboard focus
  // is anywhere in it except the pause/play control itself, so a slide never
  // changes under someone using it (A11Y-05, A11Y-06).
  const [focusInside, setFocusInside] = useState(false);
  const [hovering, setHovering] = useState(false);
  const autoplay = playing && !paused && !focusInside && !hovering;
  const videoPlaying = playing && !paused;
  // A video is only mounted (and downloaded) once motion has been allowed,
  // so a reduced-motion visit shows the posters only.
  const [videoAllowed, setVideoAllowed] = useState(false);
  // Decided after window load (`videoReady`), when the motion setting has its
  // real client value rather than the server's default.
  // Video waits until the hero is actually on screen after `load`, so a
  // visitor who scrolled past it first downloads none (PERF-02).
  if (videoReady && playing && !paused && !videoAllowed) setVideoAllowed(true);
  // A slide's video stays mounted once shown (derived during render, like
  // videoAllowed above), so coming back to a slide doesn't refetch it.
  if (videoAllowed && !loaded[active])
    setLoaded((prev) => prev.map((v, j) => v || j === active));
  const sectionRef = useRef<HTMLElement | null>(null);
  const rotateRef = useRef<HTMLButtonElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const show = (i: number) =>
    setActive(((i % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT);

  const markLoaded = useCallback((i: number) => {
    if (i >= SLIDE_COUNT) return;
    setLoaded((prev) => (prev[i] ? prev : prev.map((v, j) => v || j === i)));
  }, []);

  useEffect(() => {
    const start = () => {
      setPostersReady(true);
      if (videoIsAffordable()) setVideoReady(true);
    };
    if (document.readyState === "complete") {
      const id = setTimeout(start, 0);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // One timer per slide: any change of slide, automatic or by the visitor,
  // starts a fresh 6.5s (A11Y-05).
  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % SLIDE_COUNT),
      AUTOPLAY_MS,
    );
    return () => clearTimeout(timer);
  }, [autoplay, active]);

  // The next slide's video mounts PREFETCH_LEAD_MS before its turn, and
  // only while the slideshow is actually running (PERF-02).
  useEffect(() => {
    if (!autoplay || !videoAllowed) return;
    const timer = setTimeout(
      () => markLoaded((active + 1) % SLIDE_COUNT),
      AUTOPLAY_MS - PREFETCH_LEAD_MS,
    );
    return () => clearTimeout(timer);
  }, [autoplay, active, videoAllowed, markLoaded]);

  // Only the visible slide is reachable or announced (A11Y-06).

  const slideA11y = (i: number) => ({
    role: "group",
    "aria-roledescription": "slide",
    "aria-label": `${i + 1} of ${SLIDE_COUNT}`,
    inert: active !== i,
    "aria-hidden": active !== i || undefined,
  });

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === active && videoPlaying) {
        playMuted(video);
      } else {
        pauseVideo(video);
      }
    });
  }, [active, videoReady, loaded, videoPlaying, videoAllowed]);

  // Slide entrance (GSAP): each time a slide comes in, its headline rises in
  // line by line, then its button; its media settles from a slight zoom. The
  // slide's own crossfade stays the CSS transition (transition-mm-slide).
  // `revertOnUpdate` clears the previous slide's timeline on every change, so
  // autoplay never piles up finished tweens. With reduced motion nothing
  // animates.
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      // Lifts the CSS first-paint guard (public-base.css) that keeps slide
      // 1's copy hidden until this has run, so it never flashes in twice.
      section.setAttribute("data-hero-ready", "");
      if (reducedMotion) return;
      const slide = section.querySelector<HTMLElement>(
        `[data-slide="${active}"]`,
      );
      if (!slide) return;
      const tl = gsap.timeline({ defaults: { ease: MM_EASE } });
      tl.fromTo(
        slide.querySelectorAll("[data-hero-line]"),
        { y: 64, rotation: 2, opacity: 0, transformOrigin: "0% 50%" },
        { y: 0, rotation: 0, opacity: 1, duration: 1.15, stagger: 0.09 },
        0.08,
      ).fromTo(
        slide.querySelector("[data-hero-zoom]"),
        { scale: 1.1 },
        { scale: 1, duration: 2.6, ease: "power2.out" },
        0,
      );
      // Not every slide has a button.
      const cta = slide.querySelector("[data-hero-cta]");
      if (cta) {
        tl.fromTo(
          cta,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          0.5,
        );
      }
    },
    {
      scope: sectionRef,
      dependencies: [active, reducedMotion],
      revertOnUpdate: true,
    },
  );

  // The carousel controls come in once, after the first headline.
  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        "[data-hero-controls]",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.7, ease: MM_EASE },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  // Scroll parallax (GSAP ScrollTrigger, scrubbed to the scroll position):
  // as the hero scrolls away, the copy lifts and fades faster than the page
  // while the media and the grid trail behind it. Desktop and tablet only:
  // on phones the media is a band above the copy, not a backdrop.
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || reducedMotion) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 620px)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          })
          .to(
            section.querySelectorAll("[data-hero-media]"),
            { yPercent: 18 },
            0,
          )
          .to(
            section.querySelectorAll("[data-hero-copy]"),
            { y: -140, opacity: 0 },
            0,
          )
          .to(section.querySelector("[data-hero-grid]"), { yPercent: 12 }, 0);
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  const renderMedia = (i: number) => {
    const name = SLIDE_MEDIA[i];
    const mounted = loaded[i] || i === active;
    return (
      <div className={MEDIA_FRAME_CLASS} data-hero-media>
        {/* Its own layer, so the slide-in zoom (scale) and the desktop
            scroll parallax on the frame (y) never share a transform. */}
        <div className="absolute inset-0" data-hero-zoom>
          {(i === 0 || mounted || postersReady) && (
            <picture>
              <source
                media={MOBILE_MEDIA}
                srcSet={`/assets/${name}-960.webp`}
              />
              <img
                className={MEDIA_CLASS}
                src={`/assets/${name}-1920.webp`}
                alt=""
                fetchPriority={i === 0 ? "high" : "low"}
              />
            </picture>
          )}
          {videoReady && videoAllowed && mounted && (
            <video
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              className={MEDIA_CLASS}
              muted
              loop
              playsInline
              // Only the showing slide buffers; the next one fetches its
              // metadata ahead of its turn (PERF-02).
              preload={i === active ? "auto" : "metadata"}
              // Starts on the same poster that is already on screen (cached),
              // so the first frame replaces identical artwork instead of
              // counting as a new, later paint.
              poster={`/assets/${name}-${
                window.matchMedia(MOBILE_MEDIA).matches ? 960 : 1920
              }.webp`}
              aria-hidden="true"
            >
              <source
                media={MOBILE_MEDIA}
                src={`/assets/${name}-960.mp4`}
                type="video/mp4"
              />
              <source src={`/assets/${name}-1920.mp4`} type="video/mp4" />
            </video>
          )}
        </div>
        <div className="from-mm-ink max-mm-sm:block absolute inset-x-0 bottom-0 hidden h-1/5 bg-linear-to-t to-transparent" />
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="bg-mm-navy max-mm-sm:h-auto max-mm-sm:min-h-0 max-mm-sm:flex-col max-mm-sm:items-stretch relative flex h-screen min-h-170 items-center justify-center overflow-hidden text-white"
      id="home"
      aria-roledescription="carousel"
      aria-label="Music Mandi highlights"
      onFocus={(e) => setFocusInside(e.target !== rotateRef.current)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setFocusInside(false);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovering(true);
      }}
      onPointerLeave={() => setHovering(false)}
    >
      {/* The page's one h1 lives outside the slides, so it is never inside
          an inert slide; the slide headlines are h2s that look identical. */}
      <h1 className="sr-only">Music Mandi. Release. Track. Get Paid.</h1>
      <div
        className="bg-mm-grid absolute inset-0 opacity-70"
        aria-hidden="true"
        data-hero-grid
      />
      <div
        className="max-mm-sm:relative max-mm-sm:inset-auto max-mm-sm:grid absolute inset-0"
        id="heroSlides"
        // While rotation is stopped, a slide changed with the controls is
        // announced; while it rotates, it isn't (APG carousel).
        aria-live={autoplay ? "off" : "polite"}
      >
        <div
          className={cn(
            SLIDE_CLASS,
            active === 0
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "translate-x-mm-slide-shift pointer-events-none opacity-0",
          )}
          data-slide="0"
          {...slideA11y(0)}
        >
          {renderMedia(0)}
          <div className="bg-mm-hero-shade max-mm-sm:hidden pointer-events-none absolute inset-0 z-1" />
          <div
            className="max-w-mm-hero-copy max-mm-md:max-w-mm-hero-copy-md max-mm-sm:max-w-none max-mm-sm:px-4.5 max-mm-sm:pt-5 relative z-2"
            data-hero-copy
          >
            <h2 className="text-mm-hero leading-mm-hero tracking-mm-hero text-shadow-mm-hero max-mm-sm:text-mm-hero-mobile mt-3.5 mb-6 font-bold">
              <span className="block" data-hero-line>
                Release.
              </span>
              <span className="block" data-hero-line>
                Track.{" "}
                <span className={cn(GRADIENT_CLASS, "font-bold")}>Get</span>
              </span>
              <span className="block" data-hero-line>
                <span className={GRADIENT_CLASS}>Paid.</span>
              </span>
            </h2>
            <div className="mt-mm-lg flex flex-wrap gap-2.5" data-hero-cta>
              <Link className="btn fill" href="/artists/submit">
                Submit Your Music
              </Link>
            </div>
          </div>
        </div>

        <div
          className={cn(
            SLIDE_CLASS,
            active === 1
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "translate-x-mm-slide-shift pointer-events-none opacity-0",
          )}
          data-slide="1"
          {...slideA11y(1)}
        >
          {renderMedia(1)}
          <div className="bg-mm-hero-shade max-mm-sm:hidden pointer-events-none absolute inset-0 z-1" />
          <div
            className="max-w-mm-hero-copy max-mm-md:max-w-mm-hero-copy-md max-mm-sm:max-w-none max-mm-sm:px-4.5 max-mm-sm:pt-5 relative z-2"
            data-hero-copy
          >
            <h2 className="text-mm-hero leading-mm-hero tracking-mm-hero text-shadow-mm-hero max-mm-sm:text-mm-hero-mobile mt-3.5 mb-6 font-bold">
              <span className="block" data-hero-line>
                Tamasha.
              </span>
              <span className="block" data-hero-line>
                Music.{" "}
                <span className={cn(GRADIENT_CLASS, "font-bold")}>A New</span>
              </span>
              <span className="block" data-hero-line>
                <span className={GRADIENT_CLASS}>Record Every</span>
              </span>
              <span className="block" data-hero-line>
                <span className={cn(GRADIENT_CLASS, "font-bold")}>Week.</span>
              </span>
            </h2>
          </div>
        </div>

        <div
          className={cn(
            SLIDE_CLASS,
            active === 2
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "translate-x-mm-slide-shift pointer-events-none opacity-0",
          )}
          data-slide="2"
          {...slideA11y(2)}
        >
          {renderMedia(2)}
          <div className="bg-mm-hero-shade max-mm-sm:hidden pointer-events-none absolute inset-0 z-1" />
          <div
            className="max-w-mm-hero-copy max-mm-md:max-w-mm-hero-copy-md max-mm-sm:max-w-none max-mm-sm:px-4.5 max-mm-sm:pt-5 relative z-2"
            data-hero-copy
          >
            <h2 className="text-mm-hero leading-mm-hero tracking-mm-hero text-shadow-mm-hero max-mm-sm:text-mm-hero-mobile mt-3.5 mb-6 font-bold">
              <span className="inline-block" data-hero-line>
                TELE ADs.
              </span>
              <span className={GRADIENT_CLASS} data-hero-line>
                {" "}
                Own the Seconds Before Hello.
              </span>
            </h2>
            <div className="mt-mm-lg flex flex-wrap gap-2.5" data-hero-cta>
              <Link className="btn fill" href="/tele-ads/create">
                Create a Campaign
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        className="right-mm-gutter left-mm-gutter bottom-mm-lg max-mm-sm:relative max-mm-sm:inset-auto max-mm-sm:justify-start max-mm-sm:px-4.5 max-mm-sm:pt-5 max-mm-sm:pb-10 absolute z-8 flex items-center justify-end gap-3.5"
        data-hero-controls
      >
        <button
          className="bg-mm-hero-btn h-mm-chrome-top-sm w-mm-chrome-top-sm rounded-full border border-white/20 text-white"
          id="heroPrev"
          aria-label="Previous banner"
          onClick={() => show(active - 1)}
        >
          &larr;
        </button>
        {/* From 800px up the dots sit over the photos, where no single gray
            reaches 3:1 on every slide. A 1px Midnight Ink edge keeps each
            dot at 7.5:1 against what touches it (A11Y-24), the same
            two-tone idea as the focus ring; on dark areas it is invisible. */}
        <div className="gap-mm-2xs flex">
          {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
            <button
              key={i}
              className={cn(
                "bg-mm-dot h-2 w-2 rounded-full border-0 p-0 text-white shadow-[0_0_0_1px_var(--mm-ink)]",
                active === i &&
                  "rounded-mm-pill from-mm-brand-1 to-mm-brand-2 w-7 bg-linear-to-r",
              )}
              aria-label={`Show slide ${i + 1}`}
              aria-current={active === i ? "true" : undefined}
              onClick={() => show(i)}
            />
          ))}
        </div>
        <button
          ref={rotateRef}
          type="button"
          className="bg-mm-hero-btn h-mm-chrome-top-sm w-mm-chrome-top-sm grid place-items-center rounded-full border border-white/20 text-white"
          id="heroRotate"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setUserPaused(!paused)}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            {paused ? (
              <path
                d="M3 1.8v8.4a.6.6 0 0 0 .9.5l7-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z"
                fill="currentColor"
              />
            ) : (
              <path
                d="M2.5 1.5h2.2v9H2.5zM7.3 1.5h2.2v9H7.3z"
                fill="currentColor"
              />
            )}
          </svg>
        </button>
        <button
          className="bg-mm-hero-btn h-mm-chrome-top-sm w-mm-chrome-top-sm rounded-full border border-white/20 text-white"
          id="heroNext"
          aria-label="Next banner"
          onClick={() => show(active + 1)}
        >
          &rarr;
        </button>
      </div>
    </section>
  );
}
