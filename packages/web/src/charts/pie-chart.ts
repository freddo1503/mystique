import type { ChartConfig } from '@mystique/core';

/**
 * Build an ECharts option for a pie chart.
 *
 * Pie charts have no axes -- slices are derived from labelField (name) and
 * valueField (size) in the data mapping.
 *
 * @param config - Chart configuration with title and data mapping
 * @param data   - Row-based data array
 * @returns ECharts option object for a pie chart
 */
export function buildPieChartOption(
  config: ChartConfig,
  data: unknown[],
): Record<string, unknown> {
  const { dataMapping } = config;
  const labelField = dataMapping.labelField;
  const valueField = dataMapping.valueField;

  const seriesData = data.map((d) => {
    const row = d as Record<string, unknown>;
    return {
      name: labelField ? String(row[labelField] ?? '') : '',
      value: valueField ? Number(row[valueField] ?? 0) : 0,
    };
  });

  return {
    title: { text: config.title, left: 'center' },
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: '65%',
        data: seriesData,
      },
    ],
  };
}
