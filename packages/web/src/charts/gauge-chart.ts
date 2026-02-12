import type { ChartConfig } from '@mystique/core';

/**
 * Build an ECharts option for a gauge chart.
 *
 * Gauge charts display a single value from the first data row. They have no
 * axes -- the value is shown on a radial scale.
 *
 * @param config - Chart configuration with title and data mapping
 * @param data   - Row-based data array (only the first row is used)
 * @returns ECharts option object for a gauge chart
 */
export function buildGaugeChartOption(
  config: ChartConfig,
  data: unknown[],
): Record<string, unknown> {
  const { dataMapping } = config;
  const valueField = dataMapping.valueField;
  const labelField = dataMapping.labelField;

  const firstRow = (data[0] ?? {}) as Record<string, unknown>;
  const gaugeValue = valueField ? Number(firstRow[valueField] ?? 0) : 0;
  const gaugeName = labelField ? String(firstRow[labelField] ?? '') : '';

  return {
    title: { text: config.title, left: 'center' },
    series: [
      {
        type: 'gauge',
        data: [{ value: gaugeValue, name: gaugeName }],
      },
    ],
  };
}
