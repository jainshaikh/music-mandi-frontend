// Fired on `window` after a modal <dialog> enters the browser's top layer
// (FlowDialog), so CustomCursor can move its dot and ring above it. Kept in
// its own module so the site-wide CustomCursor doesn't pull the dialog
// component into every page's JavaScript.
export const TOP_LAYER_EVENT = "mm-top-layer";
