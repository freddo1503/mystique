import type { ChartConfig } from '@mystique/core';
import { buildLineChartOption } from './line-chart.js';
import { buildBarChartOption } from './bar-chart.js';

const chartBuilders: Record<string, (config: ChartConfig, data: unknown[]) => Record<string, unknown>> = {
  line: buildLineChartOption,
  bar: buildBarChartOption,
};

export function buildChartOption(config: ChartConfig, data: unknown[]): Record<string, unknown> {
  const builder = chartBuilders[config.type];
  if (!builder) {
    throw new Error(`Unsupported chart type: ${config.type}. Supported: ${Object.keys(chartBuilders).join(', ')}`);
  }
  return builder(config, data);
}
