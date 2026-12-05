// Decorative background videos: muted, inline, looping, started by script.
//
// `play()` can be refused (NotAllowedError) when a browser's autoplay policy
// or a power-saving mode blocks it. Then the poster stays on screen and the
// video is retried on the visitor's first tap, click or key press, which
// every browser accepts as permission to play. A video paused in the meantime
// (its own button, reduced motion, scrolled away) is not restarted.

const pending = new Set<HTMLVideoElement>();
let listening = false;
const GESTURES = ["pointerdown", "touchstart", "keydown"] as const;

function retryPending() {
  GESTURES.forEach((type) =>
    document.removeEventListener(type, retryPending, true),
  );
  listening = false;
  const videos = [...pending];
  pending.clear();
  videos.forEach((video) => {
    if (video.isConnected && video.dataset.mmWantsPlay !== undefined) {
      video.play().catch(() => {});
    }
  });
}

function retryOnGesture(video: HTMLVideoElement) {
  pending.add(video);
  if (listening) return;
  listening = true;
  GESTURES.forEach((type) =>
    document.addEventListener(type, retryPending, {
      capture: true,
      passive: true,
    }),
  );
}

/** Starts a decorative video, guaranteeing the muted/inline state autoplay
 *  policies require (React sets `muted` as a property only, and some browsers
 *  check the attribute). */
export function playMuted(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.dataset.mmWantsPlay = "";
  if (!video.paused) return;
  video.play().catch((error: unknown) => {
    // AbortError just means a pause() or a source change interrupted this
    // call; whoever did that decides what happens next.
    if (error instanceof DOMException && error.name === "NotAllowedError") {
      retryOnGesture(video);
    }
  });
}

export function pauseVideo(video: HTMLVideoElement) {
  delete video.dataset.mmWantsPlay;
  pending.delete(video);
  if (!video.paused) video.pause();
}
