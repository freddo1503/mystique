import type { ChartConfig } from '@mystique/core';
import { buildBaseCartesianOption } from './base-cartesian.js';

export function buildLineChartOption(config: ChartConfig, data: unknown[]): Record<string, unknown> {
  return buildBaseCartesianOption(config, data, { type: 'line', smooth: true });
}
