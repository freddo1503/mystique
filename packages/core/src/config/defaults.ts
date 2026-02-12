/**
 * Shared layout, chart, and design-token defaults.
 * Single source of truth consumed by schemas, web components, AI prompts, and demos.
 */

/** Default dashboard grid layout values. */
export const LAYOUT_DEFAULTS = {
  type: 'grid',
  columns: 12,
  gap: 16,
  responsive: true,
} as const;

/** Default ECharts grid positioning for cartesian charts. */
export const CHART_GRID_DEFAULTS = {
  left: '3%',
  right: '4%',
  bottom: '3%',
  containLabel: true,
} as const;

/** Shared visual design tokens (px values). */
export const DESIGN_TOKENS = {
  gap: 16,
  gapSmall: 4,
  borderRadius: 8,
  chartMinHeight: 200,
  cardPadding: 16,
  emptyPadding: 48,
  fontSizeTitle: 24,
  fontSizeBody: 14,
} as const;
