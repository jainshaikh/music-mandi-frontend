"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useMotionPaused } from "@/lib/motionPreference";
import { pauseVideo, playMuted } from "@/lib/autoplayVideo";

type LazyVideoProps = {
  src: string;
  poster: string;
  className?: string;
  // Lighter cut for phones, chosen with <source media> (matches --breakpoint-mm-sm).
  mobileSrc?: string;
  // A smaller poster for phones (below 620px). When given, the poster is a
  // <picture> under the video, so the browser picks the right file before any
  // JavaScript runs (PERF-03).
  mobilePoster?: string;
  // For a video that starts on screen: show the poster from the first paint.
  eagerPoster?: boolean;
  /** What the video is, for its pause/play button: "Pause <label>". */
  label: string;
  /** Extra classes for the pause/play button, e.g. its stacking order. */
  controlClassName?: string;
};

// Muted looping decorative video that downloads nothing — not even its
// poster, unless `eagerPoster` — until it scrolls near the viewport. The video
// itself waits for the page's `load` event, so it never competes with the
// page's own content (PERF-03), and it plays only while actually on screen.
// It autoplays by default, also when the OS asks for reduced motion; with the
// footer's "Pause motion" it stays on the poster and downloads nothing.
//
// A small pause/play button in the frame's corner (A11Y-07), in the hero's
// round control style, lets anyone stop it or, when paused, start it. The parent must be positioned (it already is wherever this is used).
export default function LazyVideo({
  src,
  poster,
  className,
  mobileSrc,
  mobilePoster,
  eagerPoster = false,
  label,
  controlClassName,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const posterRef = useRef<HTMLImageElement | null>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  // Plays by default even when the OS asks for reduced motion (owner's
  // decision, 2026-12-06); the footer's "Pause motion" starts it paused.
  const motionPaused = useMotionPaused();
  // The visitor's own choice, once they use the button.
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const paused = userPaused ?? motionPaused;
  // Once it has been allowed to play, the source stays attached, so pausing
  // and playing again never re-downloads.
  const [started, setStarted] = useState(false);
  if (near && pageLoaded && !paused && !started) setStarted(true);
  const loadVideo = near && started;

  useEffect(() => {
    const done = () => setPageLoaded(true);
    if (document.readyState === "complete") {
      const id = setTimeout(done, 0);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  // "Near" (400px out) starts the download; "visible" (actually on screen)
  // is what plays it, so a video in the preload margin stays paused.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "400px 0px" },
    );
    const visibleObserver = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    nearObserver.observe(video);
    visibleObserver.observe(video);
    return () => {
      nearObserver.disconnect();
      visibleObserver.disconnect();
    };
  }, []);

  // With a <picture> poster, the video gets the same file the picture chose
  // (already loaded) as its own poster, so its first frame replaces identical
  // artwork rather than counting as a new, later paint.
  useEffect(() => {
    const img = posterRef.current;
    const video = ref.current;
    if (!img || !video) return;
    const apply = () => {
      if (img.currentSrc) video.poster = img.currentSrc;
    };
    if (img.complete) apply();
    else img.addEventListener("load", apply, { once: true });
    return () => img.removeEventListener("load", apply);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Resumes whenever it comes back into view, unless the visitor paused it.
    if (loadVideo && visible && !paused) playMuted(video);
    else pauseVideo(video);
  }, [loadVideo, visible, paused]);

  return (
    <>
      {mobilePoster ? (
        // The <picture> is positioned over the same box as the video (both are
        // absolutely placed in the same parent), so it is out of flow and never
        // becomes a flex item or picks up a gap in a flex parent such as the
        // TELE ADs hero; its image fills it with the video's own classes.
        <picture className="pointer-events-none absolute inset-0">
          <source media="(max-width: 619.98px)" srcSet={mobilePoster} />
          {/* An art-directed poster under the video, positioned by the same classes. */}
          <img
            ref={posterRef}
            className={className}
            src={poster}
            alt=""
            loading={eagerPoster ? "eager" : "lazy"}
            fetchPriority={eagerPoster ? "high" : "auto"}
            decoding="async"
          />
        </picture>
      ) : null}
      <video
        ref={ref}
        className={className}
        muted
        loop
        playsInline
        preload={loadVideo ? "auto" : "none"}
        poster={
          mobilePoster ? undefined : near || eagerPoster ? poster : undefined
        }
        src={loadVideo && !mobileSrc ? src : undefined}
        aria-hidden="true"
      >
        {loadVideo && mobileSrc ? (
          <>
            <source
              media="(max-width: 619.98px)"
              src={mobileSrc}
              type="video/mp4"
            />
            <source src={src} type="video/mp4" />
          </>
        ) : null}
      </video>
      <button
        type="button"
        className={cn(
          "bg-mm-hero-btn h-mm-chrome-top-sm w-mm-chrome-top-sm absolute right-3 bottom-3 grid place-items-center rounded-full border border-white/20 text-white",
          controlClassName,
        )}
        aria-label={`${paused ? "Play" : "Pause"} ${label}`}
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
    </>
  );
}
