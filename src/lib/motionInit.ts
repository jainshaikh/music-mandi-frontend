// Server-safe half of the public site's pre-paint state (see
// motionPreference.ts): storage keys and the inline script the
// (server-rendered) public layout runs before first paint. Kept free of React
// so a Server Component can import it.

export const MOTION_STORAGE_KEY = "mmMotionPaused";
export const ANN_STORAGE_KEY = "mmAnnDismissed";

/** How long the page may wait for hydration before scroll reveals stop
 *  hiding content (PERF-01). */
const REVEAL_FALLBACK_MS = 8000;

/** Inline script for the top of the `.mm-public` wrapper. Before first paint
 *  it sets, on the wrapper:
 *  - `data-motion="paused"` for a saved "Pause motion" choice (A11Y-08);
 *  - `data-ann="dismissed"` for a dismissed announcement, so a returning
 *    visitor never sees it slide away (PERF-07);
 *  - `data-js`, which is what lets scroll reveals start hidden. Without
 *    JavaScript it is never set, and if hydration hasn't happened after
 *    ${REVEAL_FALLBACK_MS}ms it is removed, so content never stays hidden
 *    (PERF-01). */
export const PUBLIC_INIT_SCRIPT = `(function(){var r=document.currentScript.parentElement;try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="1")r.dataset.motion="paused";if(localStorage.getItem("${ANN_STORAGE_KEY}")!==null)r.dataset.ann="dismissed"}catch(e){}r.dataset.js="";setTimeout(function(){if(!window.__mmHydrated)delete r.dataset.js},${REVEAL_FALLBACK_MS})})()`;
