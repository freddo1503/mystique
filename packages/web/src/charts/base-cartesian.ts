import type { ChartConfig } from '@mystique/core';
import { CHART_GRID_DEFAULTS } from '@mystique/core';

/**
 * Build an ECharts option for any cartesian (x/y axis) chart type.
 *
 * @param config  - Chart configuration with title and data mapping
 * @param data    - Row-based data array
 * @param seriesOverrides - Extra properties merged into every series entry
 * @returns ECharts option object
 */
export function buildBaseCartesianOption(
  config: ChartConfig,
  data: unknown[],
  seriesOverrides: Record<string, unknown>,
): Record<string, unknown> {
  const { dataMapping } = config;

  return {
    title: { text: config.title, left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: dataMapping.xField
        ? data.map((d: Record<string, unknown>) => d[dataMapping.xField!])
        : [],
    },
    yAxis: { type: 'value' },
    series: [
      {
        ...seriesOverrides,
        data: dataMapping.yField
          ? data.map((d: Record<string, unknown>) => d[dataMapping.yField!])
          : [],
      },
    ],
    grid: { ...CHART_GRID_DEFAULTS },
  };
}
