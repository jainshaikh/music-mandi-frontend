// The live Lenis instance, if any, for code that needs to follow its scroll
// (ScrollTrigger, via lib/gsap.ts). SmoothScroll publishes it; nothing here
// imports Lenis or GSAP, so a page that uses neither downloads neither.

type LenisLike = { on(event: "scroll", callback: () => void): () => void };
type Listener = (lenis: LenisLike | null) => void;

let current: LenisLike | null = null;
const listeners = new Set<Listener>();

export function setLenis(lenis: LenisLike | null) {
  current = lenis;
  listeners.forEach((listener) => listener(lenis));
}

/** Calls `listener` now with the current instance (or null) and on every
 *  change. Returns an unsubscribe function. */
export function onLenis(listener: Listener) {
  listeners.add(listener);
  listener(current);
  return () => {
    listeners.delete(listener);
  };
}
