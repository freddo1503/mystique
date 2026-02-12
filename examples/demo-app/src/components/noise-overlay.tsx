/**
 * Fixed noise texture overlay.
 * Pure CSS — no JS, no state. Rendered once in the layout.
 * Styled via .noise-overlay in globals.css.
 */
export function NoiseOverlay() {
  return <div className="noise-overlay" aria-hidden="true" />;
}
