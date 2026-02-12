import { describe, it, expect } from 'vitest';
import { DashboardConfigSchema, ChartType } from '../config/schema.js';
import { LAYOUT_DEFAULTS } from '../config/defaults.js';

/** Minimal valid dashboard config used as the base for all schema tests. */
const validConfig = {
  version: '1.0.0',
  metadata: { title: 'Test Dashboard' },
  dataSources: [
    { id: 'ds1', type: 'rest', config: { url: 'https://example.com/api' } },
  ],
  charts: [
    {
      id: 'c1',
      type: 'bar',
      title: 'Test',
      dataSourceId: 'ds1',
      dataMapping: { xField: 'x', yField: 'y' },
    },
  ],
  positions: [{ chartId: 'c1', col: 1, row: 1, width: 6, height: 4 }],
};

describe('DashboardConfigSchema', () => {
  it('should parse a valid config successfully', () => {
    // Arrange
    const input = validConfig;

    // Act
    const result = DashboardConfigSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(true);
  });

  it('should reject missing version field', () => {
    // Arrange
    const { version, ...noVersion } = validConfig;

    // Act
    const result = DashboardConfigSchema.safeParse(noVersion);

    // Assert
    expect(result.success).toBe(false);
  });

  it('should reject invalid version value', () => {
    // Arrange
    const input = { ...validConfig, version: '2.0.0' };

    // Act
    const result = DashboardConfigSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(false);
  });

  it('should reject missing metadata', () => {
    // Arrange
    const { metadata, ...noMetadata } = validConfig;

    // Act
    const result = DashboardConfigSchema.safeParse(noMetadata);

    // Assert
    expect(result.success).toBe(false);
  });

  it('should reject invalid chart type', () => {
    // Arrange
    const input = {
      ...validConfig,
      charts: [{ ...validConfig.charts[0], type: 'heatmap' }],
    };

    // Act
    const result = DashboardConfigSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(false);
  });

  it('should reject layout with columns greater than 24', () => {
    // Arrange
    const input = { ...validConfig, layout: { columns: 25 } };

    // Act
    const result = DashboardConfigSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(false);
  });

  it('should apply default layout values when layout is omitted', () => {
    // Arrange
    const input = validConfig;

    // Act
    const result = DashboardConfigSchema.parse(input);

    // Assert
    expect(result.layout.type).toBe(LAYOUT_DEFAULTS.type);
    expect(result.layout.columns).toBe(LAYOUT_DEFAULTS.columns);
    expect(result.layout.gap).toBe(LAYOUT_DEFAULTS.gap);
    expect(result.layout.responsive).toBe(LAYOUT_DEFAULTS.responsive);
  });

  it('should default theme to light', () => {
    // Arrange
    const input = validConfig;

    // Act
    const result = DashboardConfigSchema.parse(input);

    // Assert
    expect(result.theme).toBe('light');
  });

  it('should accept optional description in metadata', () => {
    // Arrange
    const input = {
      ...validConfig,
      metadata: { ...validConfig.metadata, description: 'A test dashboard' },
    };

    // Act
    const result = DashboardConfigSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(true);
  });
});

describe('ChartType', () => {
  it('should accept all 5 chart types', () => {
    for (const type of ['line', 'bar', 'pie', 'scatter', 'gauge']) {
      // Act
      const result = ChartType.safeParse(type);

      // Assert
      expect(result.success).toBe(true);
    }
  });

  it('should reject unknown chart types', () => {
    // Act & Assert
    expect(ChartType.safeParse('heatmap').success).toBe(false);
    expect(ChartType.safeParse('area').success).toBe(false);
  });
});
