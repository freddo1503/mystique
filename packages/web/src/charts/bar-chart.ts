import type { ChartConfig } from '@mystique/core';
import { buildBaseCartesianOption } from './base-cartesian.js';

export function buildBarChartOption(config: ChartConfig, data: unknown[]): Record<string, unknown> {
  return buildBaseCartesianOption(config, data, { type: 'bar' });
}
