import { describe, it, expect } from 'vitest';
import {
  validateDashboardConfig,
  parseDashboardConfig,
  validateReferences,
} from '../config/validator.js';
import { DashboardConfigSchema } from '../config/schema.js';

/** Minimal valid dashboard config used as the base for all validator tests. */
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

describe('validateReferences', () => {
  it('should pass for valid config where all references match', () => {
    // Arrange
    const parsed = DashboardConfigSchema.parse(validConfig);

    // Act
    const result = validateReferences(parsed);

    // Assert
    expect(result.success).toBe(true);
    expect(result.errors).toBeUndefined();
  });

  it('should detect orphan chart with dataSourceId not in dataSources', () => {
    // Arrange
    const config = {
      ...validConfig,
      charts: [
        {
          id: 'c1',
          type: 'bar' as const,
          title: 'Test',
          dataSourceId: 'nonexistent-ds',
          dataMapping: { xField: 'x', yField: 'y' },
        },
      ],
    };
    const parsed = DashboardConfigSchema.parse(config);

    // Act
    const result = validateReferences(parsed);

    // Assert
    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors!.length).toBe(1);
    expect(result.errors![0].message).toContain('nonexistent-ds');
  });

  it('should detect orphan position with chartId not in charts', () => {
    // Arrange
    const config = {
      ...validConfig,
      positions: [
        { chartId: 'nonexistent-chart', col: 1, row: 1, width: 6, height: 4 },
      ],
    };
    const parsed = DashboardConfigSchema.parse(config);

    // Act
    const result = validateReferences(parsed);

    // Assert
    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors!.length).toBe(1);
    expect(result.errors![0].message).toContain('nonexistent-chart');
  });
});

describe('parseDashboardConfig', () => {
  it('should return typed DashboardConfig for valid input', () => {
    // Arrange
    const input = validConfig;

    // Act
    const result = parseDashboardConfig(input);

    // Assert
    expect(result.version).toBe('1.0.0');
    expect(result.metadata.title).toBe('Test Dashboard');
    expect(result.charts).toHaveLength(1);
    expect(result.dataSources).toHaveLength(1);
  });

  it('should throw for invalid input', () => {
    // Arrange
    const input = { version: 'bad' };

    // Act & Assert
    expect(() => parseDashboardConfig(input)).toThrow();
  });
});
