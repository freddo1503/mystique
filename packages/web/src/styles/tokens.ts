import { unsafeCSS } from 'lit';
import { DESIGN_TOKENS, LAYOUT_DEFAULTS } from '@mystique/core';

/** CSS-embeddable design tokens derived from the shared DESIGN_TOKENS constant. */
export const cssTokens = {
  gap: unsafeCSS(`${DESIGN_TOKENS.gap}px`),
  gapSmall: unsafeCSS(`${DESIGN_TOKENS.gapSmall}px`),
  borderRadius: unsafeCSS(`${DESIGN_TOKENS.borderRadius}px`),
  chartMinHeight: unsafeCSS(`${DESIGN_TOKENS.chartMinHeight}px`),
  cardPadding: unsafeCSS(`${DESIGN_TOKENS.cardPadding}px`),
  emptyPadding: unsafeCSS(`${DESIGN_TOKENS.emptyPadding}px`),
  fontSizeTitle: unsafeCSS(`${DESIGN_TOKENS.fontSizeTitle}px`),
  fontSizeBody: unsafeCSS(`${DESIGN_TOKENS.fontSizeBody}px`),
} as const;

/** Default grid column count for CSS grid-template-columns fallback. */
export const layoutColumns = unsafeCSS(String(LAYOUT_DEFAULTS.columns));
