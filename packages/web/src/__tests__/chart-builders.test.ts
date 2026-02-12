import { describe, it, expect } from 'vitest';
import type { ChartConfig } from '@mystique/core';
import { buildChartOption } from '../charts/adapter.js';
import { buildLineChartOption } from '../charts/line-chart.js';
import { buildBarChartOption } from '../charts/bar-chart.js';
import { buildPieChartOption } from '../charts/pie-chart.js';
import { buildScatterChartOption } from '../charts/scatter-chart.js';
import { buildGaugeChartOption } from '../charts/gauge-chart.js';

/** Sample row-based data shared across chart builder tests. */
const sampleData = [
  { name: 'Item A', value: 100, price: 50, rating: 4.5 },
  { name: 'Item B', value: 200, price: 30, rating: 3.8 },
  { name: 'Item C', value: 150, price: 70, rating: 4.2 },
];

/** Creates a ChartConfig with the specified type and data mapping. */
function makeChartConfig(
  type: ChartConfig['type'],
  dataMapping: ChartConfig['dataMapping'],
): ChartConfig {
  return {
    id: 'test-chart',
    type,
    title: 'Test Chart',
    dataSourceId: 'ds1',
    dataMapping,
  };
}

describe('buildChartOption (adapter)', () => {
  it('should delegate correctly to the line builder', () => {
    // Arrange
    const config = makeChartConfig('line', { xField: 'name', yField: 'value' });

    // Act
    const option = buildChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('line');
  });

  it('should delegate correctly to the bar builder', () => {
    // Arrange
    const config = makeChartConfig('bar', { xField: 'name', yField: 'value' });

    // Act
    const option = buildChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('bar');
  });

  it('should delegate correctly to the pie builder', () => {
    // Arrange
    const config = makeChartConfig('pie', { labelField: 'name', valueField: 'value' });

    // Act
    const option = buildChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('pie');
  });

  it('should delegate correctly to the scatter builder', () => {
    // Arrange
    const config = makeChartConfig('scatter', { xField: 'price', yField: 'rating' });

    // Act
    const option = buildChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('scatter');
  });

  it('should delegate correctly to the gauge builder', () => {
    // Arrange
    const config = makeChartConfig('gauge', { valueField: 'value', labelField: 'name' });

    // Act
    const option = buildChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('gauge');
  });

  it('should throw descriptive error for unknown chart type', () => {
    // Arrange -- force an unsupported type via type assertion
    const config = makeChartConfig('line', { xField: 'name', yField: 'value' });
    (config as Record<string, unknown>).type = 'heatmap';

    // Act & Assert
    expect(() => buildChartOption(config, sampleData)).toThrow('Unsupported chart type: heatmap');
    expect(() => buildChartOption(config, sampleData)).toThrow('Supported:');
  });
});

describe('buildLineChartOption', () => {
  it('should return ECharts option with correct series type and xAxis/yAxis', () => {
    // Arrange
    const config = makeChartConfig('line', { xField: 'name', yField: 'value' });

    // Act
    const option = buildLineChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('line');
    expect(series.smooth).toBe(true);
    expect(series.data).toEqual([100, 200, 150]);

    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.type).toBe('category');
    expect(xAxis.data).toEqual(['Item A', 'Item B', 'Item C']);

    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.type).toBe('value');
  });
});

describe('buildBarChartOption', () => {
  it('should return ECharts option with correct series type', () => {
    // Arrange
    const config = makeChartConfig('bar', { xField: 'name', yField: 'value' });

    // Act
    const option = buildBarChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('bar');
    expect(series.data).toEqual([100, 200, 150]);
  });
});

describe('buildPieChartOption', () => {
  it('should map labelField and valueField correctly to pie series data', () => {
    // Arrange
    const config = makeChartConfig('pie', { labelField: 'name', valueField: 'value' });

    // Act
    const option = buildPieChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('pie');
    expect(series.data).toEqual([
      { name: 'Item A', value: 100 },
      { name: 'Item B', value: 200 },
      { name: 'Item C', value: 150 },
    ]);
  });
});

describe('buildScatterChartOption', () => {
  it('should produce [x, y] data pairs with value axes', () => {
    // Arrange
    const config = makeChartConfig('scatter', { xField: 'price', yField: 'rating' });

    // Act
    const option = buildScatterChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('scatter');
    expect(series.data).toEqual([
      [50, 4.5],
      [30, 3.8],
      [70, 4.2],
    ]);

    const xAxis = option.xAxis as Record<string, unknown>;
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(xAxis.type).toBe('value');
    expect(yAxis.type).toBe('value');
  });
});

describe('buildGaugeChartOption', () => {
  it('should use first data row valueField', () => {
    // Arrange
    const config = makeChartConfig('gauge', { valueField: 'value', labelField: 'name' });

    // Act
    const option = buildGaugeChartOption(config, sampleData);

    // Assert
    const series = (option.series as Array<Record<string, unknown>>)[0];
    expect(series.type).toBe('gauge');
    expect(series.data).toEqual([{ value: 100, name: 'Item A' }]);
  });
});

describe('chart builders with empty data', () => {
  it('should produce valid option without errors for empty data array', () => {
    // Arrange
    const lineConfig = makeChartConfig('line', { xField: 'name', yField: 'value' });
    const pieConfig = makeChartConfig('pie', { labelField: 'name', valueField: 'value' });
    const gaugeConfig = makeChartConfig('gauge', { valueField: 'value' });

    // Act & Assert -- none should throw
    expect(() => buildChartOption(lineConfig, [])).not.toThrow();
    expect(() => buildChartOption(pieConfig, [])).not.toThrow();
    expect(() => buildChartOption(gaugeConfig, [])).not.toThrow();

    // Verify structure is still correct
    const lineOption = buildChartOption(lineConfig, []);
    const series = (lineOption.series as Array<Record<string, unknown>>)[0];
    expect(series.data).toEqual([]);
  });
});
