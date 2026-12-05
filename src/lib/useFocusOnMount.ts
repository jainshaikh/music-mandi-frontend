"use client";

import { useEffect, useRef } from "react";

// Focuses the element once, when it mounts: for a heading (with
// tabIndex={-1}) that replaces the control the user just activated, such as a
// confirmation after a form is sent (A11Y-15). Without this, focus falls back
// to <body> and nothing is announced.
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return ref;
}
