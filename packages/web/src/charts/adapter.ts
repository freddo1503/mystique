import type { ChartConfig } from '@mystique/core';
import { buildLineChartOption } from './line-chart.js';
import { buildBarChartOption } from './bar-chart.js';
import { buildPieChartOption } from './pie-chart.js';
import { buildScatterChartOption } from './scatter-chart.js';
import { buildGaugeChartOption } from './gauge-chart.js';

const chartBuilders: Record<string, (config: ChartConfig, data: unknown[]) => Record<string, unknown>> = {
  line: buildLineChartOption,
  bar: buildBarChartOption,
  pie: buildPieChartOption,
  scatter: buildScatterChartOption,
  gauge: buildGaugeChartOption,
};

export function buildChartOption(config: ChartConfig, data: unknown[]): Record<string, unknown> {
  const builder = chartBuilders[config.type];
  if (!builder) {
    throw new Error(`Unsupported chart type: ${config.type}. Supported: ${Object.keys(chartBuilders).join(', ')}`);
  }
  return builder(config, data);
}
