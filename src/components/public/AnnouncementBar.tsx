"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { ANN_STORAGE_KEY as ANN_KEY } from "@/lib/motionInit";
const ANN_EVENT = "mm-ann-dismissed-change";

// Synced with localStorage via useSyncExternalStore (rather than reading it
// inside an effect and calling setState) so React handles the server/client
// snapshot difference the way it's designed to for this exact pattern.
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ANN_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ANN_EVENT, callback);
  };
}
function getSnapshot() {
  try {
    return localStorage.getItem(ANN_KEY) !== null;
  } catch {
    return false;
  }
}
function getServerSnapshot() {
  return false;
}

export default function AnnouncementBar() {
  const hidden = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const barRef = useRef<HTMLDivElement | null>(null);

  const close = () => {
    // Focus is about to sit inside a bar that slides off-screen and goes
    // inert, so hand it to the first thing still on screen: the nav logo.
    const hadFocus = barRef.current?.contains(document.activeElement) ?? false;
    try {
      localStorage.setItem(ANN_KEY, String(Date.now()));
      window.dispatchEvent(new Event(ANN_EVENT));
    } catch {
      // ignore
    }
    if (hadFocus) document.querySelector<HTMLElement>("#nav a")?.focus();
  };

  return (
    <div
      id="announcement"
      ref={barRef}
      // Once dismissed the bar only slides out of view, so take it out of the
      // tab order and the accessibility tree too (A11Y-09).
      inert={hidden}
      aria-hidden={hidden || undefined}
      className={cn(
        // `mm-announcement`/`mm-hide` are literal marker classes, not
        // Tailwind utilities — Nav reacts to this bar being dismissed via a
        // plain sibling-selector CSS rule (see PublicChrome.theme.css),
        // rather than the two components sharing any JS state.
        "mm-announcement z-mm-announcement h-mm-chrome-top from-mm-brand-1 via-mm-brand-2 to-mm-brand-3 text-mm-11 text-mm-button-ink ease-mm fixed inset-x-0 top-0 flex items-center justify-center gap-2.5 bg-linear-to-r font-bold transition-transform duration-450",
        "max-mm-sm:h-mm-chrome-top-sm max-mm-sm:justify-start max-mm-sm:pl-3 max-mm-sm:pr-12 max-mm-sm:text-mm-9 max-mm-sm:leading-mm-tight",
        hidden && "mm-hide -translate-y-full",
      )}
    >
      <span className="flex flex-row items-center">
        <Image
          className="h-mm-md max-mm-sm:h-mm-sm mr-2 w-auto object-contain align-middle"
          src="/images/music-mandi-logo.png"
          alt=""
          // Same size as the nav and footer logos: one shared 128px image
          // (PERF-04).
          width={64}
          height={51}
        />
        {/* One run of text, so "NEW." and the sentence wrap together as a
            paragraph; as separate flex items the full stop started its own
            block on small phones. A plain trailing space would collapse in
            the flex row ("week.Watch"): the non-breaking space keeps the gap,
            and the link never splits across lines (VIS-07). */}
        <span>
          <b>NEW</b>. Tamasha Music is live. New release every week.&nbsp;
        </span>
        <Link
          className="text-mm-button-ink border-0 font-extrabold whitespace-nowrap"
          href="/#tamasha-launch"
          // Named without the arrow, and with its subject (A11Y-28).
          aria-label="Watch Tamasha Music"
        >
          Watch &rarr;
        </Link>
      </span>
      {/* The × stays 10px wide; a transparent ::before makes a 44×44 tap
          area that ends at the screen edge (RES-09). It stops short of the
          nav's own controls below. */}
      <button
        id="closeAnn"
        onClick={close}
        aria-label="Dismiss announcement"
        className="text-mm-17 text-mm-button-ink mm-cursor-active:cursor-none absolute right-3 cursor-pointer border-0 bg-transparent before:absolute before:top-1/2 before:-right-3 before:-left-5.5 before:h-11 before:-translate-y-1/2"
      >
        &times;
      </button>
    </div>
  );
}
