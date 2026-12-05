// Ported from music_mandi-website's `showToast()` + `#flowToast` element. A
// plain module function (no "use client" needed) dispatches a window
// CustomEvent; the <Toast /> component (mounted once in the public layout)
// listens for it, so any client component anywhere in the public tree can
// call `showToast(...)` without needing shared React context.
export const TOAST_EVENT = "mm-toast";

export type ToastDetail = {
  message: string;
  /**
   * Read out to screen-reader users (default). Pass false when the same
   * message is already announced elsewhere, such as an inline role="alert",
   * so it isn't heard twice.
   */
  announce: boolean;
};

export function showToast(
  message: string,
  { announce = true }: { announce?: boolean } = {},
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ToastDetail>(TOAST_EVENT, {
      detail: { message, announce },
    }),
  );
}
