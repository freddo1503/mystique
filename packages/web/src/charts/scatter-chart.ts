import type { ChartConfig } from '@mystique/core';
import { CHART_GRID_DEFAULTS } from '@mystique/core';

/**
 * Build an ECharts option for a scatter chart.
 *
 * Scatter charts use two numeric axes (both `type: 'value'`), which differs
 * from the base-cartesian builder that hardcodes xAxis to `type: 'category'`.
 *
 * @param config - Chart configuration with title and data mapping
 * @param data   - Row-based data array
 * @returns ECharts option object for a scatter chart
 */
export function buildScatterChartOption(
  config: ChartConfig,
  data: unknown[],
): Record<string, unknown> {
  const { dataMapping } = config;
  const xField = dataMapping.xField;
  const yField = dataMapping.yField;

  const seriesData = data.map((d) => {
    const row = d as Record<string, unknown>;
    return [
      xField ? Number(row[xField] ?? 0) : 0,
      yField ? Number(row[yField] ?? 0) : 0,
    ];
  });

  return {
    title: { text: config.title, left: 'center' },
    tooltip: { trigger: 'item' },
    xAxis: { type: 'value' },
    yAxis: { type: 'value' },
    series: [
      {
        type: 'scatter',
        symbolSize: 10,
        data: seriesData,
      },
    ],
    grid: { ...CHART_GRID_DEFAULTS },
  };
}
