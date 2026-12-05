"use client";

import { useEffect, useRef } from "react";
import { TOP_LAYER_EVENT } from "@/lib/topLayer";
import { motionPreference } from "@/lib/motionPreference";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  // Custom cursor + hover-grow + magnetic buttons, for a fine pointer with
  // motion allowed, at any width (as before). The dot and ring are only drawn
  // from 950px up (`max-mm-md:hidden`), so `.mm-cursor-active` on <html>, which
  // is what hides the native cursor, is set only while they can be seen
  // (A11Y-10). Pointer, reduced-motion and width changes are all watched live.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    const root = document.documentElement;
    const coarse = window.matchMedia("(pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 950px)");
    let stop: (() => void) | null = null;

    const update = () => {
      // The footer's "Pause motion" counts as reduced motion too (A11Y-08).
      const shouldRun =
        !coarse.matches && !reduced.matches && !motionPreference.isReduced();
      if (shouldRun && !stop) stop = start(cursor, ring);
      else if (!shouldRun && stop) {
        stop();
        stop = null;
      }
      root.classList.toggle("mm-cursor-active", !!stop && wide.matches);
    };
    // A modal <dialog> (FlowDialog) opens in the browser's top layer, above
    // any z-index, which would hide the dot and ring behind the overlay. When
    // one opens, move them into the top layer too, after it, as manual
    // popovers (ring first, so the dot stays on top of the ring).
    const restack = () => {
      if (!stop || typeof cursor.showPopover !== "function") return;
      for (const el of [ring, cursor]) {
        if (!el.hasAttribute("popover")) el.setAttribute("popover", "manual");
        if (el.matches(":popover-open")) el.hidePopover();
        el.showPopover();
      }
    };

    update();
    for (const mq of [coarse, reduced, wide])
      mq.addEventListener("change", update);
    window.addEventListener(TOP_LAYER_EVENT, restack);
    const stopWatchingMotion = motionPreference.subscribe(update);
    return () => {
      stopWatchingMotion();
      for (const mq of [coarse, reduced, wide])
        mq.removeEventListener("change", update);
      window.removeEventListener(TOP_LAYER_EVENT, restack);
      if (stop) stop();
      root.classList.remove("mm-cursor-active");
    };
  }, []);

  // `m-0 p-0 right-auto bottom-auto overflow-visible` plus `border-0` /
  // `bg-transparent` change nothing here; they undo the browser's popover
  // box styles once `restack` turns these into popovers.
  return (
    <>
      <div
        id="cursor"
        ref={cursorRef}
        className="mm-cursor-active:visible z-mm-cursor transition-mm-size max-mm-md:hidden pointer-events-none invisible fixed top-0 right-auto bottom-auto left-0 m-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full border-0 bg-white p-0 mix-blend-difference pointer-coarse:hidden"
      />
      <div
        id="ring"
        ref={ringRef}
        className="mm-cursor-active:visible z-mm-ring h-mm-xl w-mm-xl max-mm-md:hidden pointer-events-none invisible fixed top-0 right-auto bottom-auto left-0 m-0 -translate-x-1/2 -translate-y-1/2 overflow-visible rounded-full border border-white bg-transparent p-0 mix-blend-difference pointer-coarse:hidden"
      />
    </>
  );
}

// Starts the custom cursor and returns a function that fully undoes it.
function start(cursor: HTMLDivElement, ring: HTMLDivElement): () => void {
  {
    // (Body unchanged from the previous inline effect, except that the
    // `.mm-cursor-active` class is now managed by the caller.)
    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    // Positioned with `transform` (composited) rather than left/top, and the
    // ring's easing loop stops once it has caught up — it used to run and
    // trigger a style + layout pass every frame forever (QA BUG-03).
    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const follow = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (Math.abs(mx - rx) < 0.5 && Math.abs(my - ry) < 0.5) {
        rx = mx;
        ry = my;
        raf = 0;
      } else {
        raf = requestAnimationFrame(follow);
      }
      place(ring, rx, ry);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      place(cursor, mx, my);
      if (!raf) raf = requestAnimationFrame(follow);
    };
    addEventListener("pointermove", onMove);
    place(cursor, mx, my);
    place(ring, rx, ry);

    // `#dashboard` is matched by literal DOM id here, not through Tailwind
    // classes — this is a raw closest() check, so it must match the literal
    // marker on the DOM (DashboardMock's `id="dashboard"` in
    // OnePlatformSection).
    const onOver = (e: MouseEvent) => {
      if (
        (e.target as HTMLElement)?.closest?.(
          "a,button:not(:disabled),#dashboard",
        )
      ) {
        // 14px → 44px by scale: composited, no layout (ANI-07).
        cursor.style.scale = String(44 / 14);
      }
    };
    const onOut = (e: MouseEvent) => {
      if (
        (e.target as HTMLElement)?.closest?.(
          "a,button:not(:disabled),#dashboard",
        )
      ) {
        cursor.style.scale = "";
      }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    // Magnetic buttons (ANI-06). The lean writes the `translate` property,
    // which composes with `.btn:hover`'s `transform` lift instead of
    // replacing it. The button's box is read once per hover (and again after
    // a scroll), not on every pointer move, and the lean is released when the
    // pointer leaves the button or the window, the window loses focus, or the
    // cursor stops.
    let btn: HTMLElement | null = null;
    let rect: DOMRect | null = null;
    const release = () => {
      if (btn) btn.style.translate = "";
      btn = null;
      rect = null;
    };
    const onBtnOver = (e: PointerEvent) => {
      const next = (e.target as HTMLElement)?.closest?.(
        ".btn",
      ) as HTMLElement | null;
      if (next === btn) return;
      release();
      btn = next;
    };
    const onBtnMove = (e: PointerEvent) => {
      if (!btn) return;
      if (!rect) rect = btn.getBoundingClientRect();
      btn.style.translate = `${(e.clientX - rect.left - rect.width / 2) * 0.08}px ${
        (e.clientY - rect.top - rect.height / 2) * 0.12
      }px`;
    };
    const onWindowOut = (e: PointerEvent) => {
      if (!e.relatedTarget) release();
    };
    const forgetRect = () => {
      rect = null;
    };
    document.addEventListener("pointerover", onBtnOver);
    document.addEventListener("pointermove", onBtnMove);
    document.addEventListener("pointerout", onWindowOut);
    window.addEventListener("scroll", forgetRect, { passive: true });
    window.addEventListener("blur", release);

    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("pointerover", onBtnOver);
      document.removeEventListener("pointermove", onBtnMove);
      document.removeEventListener("pointerout", onWindowOut);
      window.removeEventListener("scroll", forgetRect);
      window.removeEventListener("blur", release);
      // Leave nothing behind: no magnetic offset, the dot at its default size.
      release();
      cursor.style.scale = "";
    };
  }
}
