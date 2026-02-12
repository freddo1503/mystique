/**
 * CRT scanline overlay.
 * Pure CSS — styled via .scanlines in globals.css.
 * pointer-events: none ensures chart interactions pass through.
 * will-change: transform promotes to compositing layer for perf.
 */
export function Scanlines() {
  return <div className="scanlines" aria-hidden="true" />;
}
