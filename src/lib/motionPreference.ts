import { useSyncExternalStore } from "react";
import { MOTION_STORAGE_KEY } from "@/lib/motionInit";

// One motion setting for the public site (A11Y-05, A11Y-07, A11Y-08):
// motion is reduced when the OS asks for it (prefers-reduced-motion) or when
// the visitor has chosen "Pause motion" in the footer. That choice is kept in
// localStorage, so it holds across routes and visits.
//
// CSS loops read it from `data-motion="paused"` on the `.mm-public` wrapper
// (public-base.css), set before first paint by PUBLIC_INIT_SCRIPT
// (motionInit.ts, server-safe). Script-
// driven motion (the hero carousel and videos, the custom cursor) reads it
// through `useReducedMotion()`.

const STORAGE_KEY = MOTION_STORAGE_KEY;
const CHANGE_EVENT = "mm-motion";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function readPaused(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setMotionPaused(paused: boolean) {
  try {
    if (paused) localStorage.setItem(STORAGE_KEY, "1");
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage blocked: the choice still applies to this page.
  }
  const root = document.querySelector<HTMLElement>(".mm-public");
  if (root) {
    if (paused) root.dataset.motion = "paused";
    else delete root.dataset.motion;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribePaused(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// matchMedia can be missing outside a browser (for example in unit tests);
// then nothing is reduced and there is nothing to subscribe to.
const hasMatchMedia = () => typeof window.matchMedia === "function";

function subscribeSystem(onChange: () => void) {
  if (!hasMatchMedia()) return () => {};
  const query = window.matchMedia(REDUCE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const readSystem = () =>
  hasMatchMedia() && window.matchMedia(REDUCE_QUERY).matches;
const serverFalse = () => false;

/** The visitor's own "Pause motion" choice. */
export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribePaused, readPaused, serverFalse);
}

/** The OS-level prefers-reduced-motion setting. */
export function useSystemReducedMotion(): boolean {
  return useSyncExternalStore(subscribeSystem, readSystem, serverFalse);
}

/** True when motion should not start on its own, for either reason. */
export function useReducedMotion(): boolean {
  const paused = useMotionPaused();
  const system = useSystemReducedMotion();
  return paused || system;
}

/** For non-React code (CustomCursor's effect): current state and changes. */
export const motionPreference = {
  isReduced: () => readPaused() || readSystem(),
  subscribe: (onChange: () => void) => {
    const a = subscribePaused(onChange);
    const b = subscribeSystem(onChange);
    return () => {
      a();
      b();
    };
  },
};

/** Scroll behaviour for scripted scrolls: instant when motion is reduced (the
 *  OS setting or "Pause motion"), smooth otherwise (ANI-04). */
export const scrollBehavior = (): ScrollBehavior =>
  motionPreference.isReduced() ? "auto" : "smooth";
