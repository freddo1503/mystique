import { ZodError } from 'zod';
import { DashboardConfigSchema, type DashboardConfig } from './schema.js';

export interface ValidationResult {
  success: boolean;
  data?: DashboardConfig;
  errors?: Array<{ path: string; message: string }>;
}

export function validateDashboardConfig(input: unknown): ValidationResult {
  const result = DashboardConfigSchema.safeParse(input);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return {
    success: false,
    errors: result.error.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    })),
  };
}

export function parseDashboardConfig(input: unknown): DashboardConfig {
  return DashboardConfigSchema.parse(input);
}

export function validateReferences(config: DashboardConfig): ValidationResult {
  const errors: Array<{ path: string; message: string }> = [];
  const dataSourceIds = new Set(config.dataSources.map((ds) => ds.id));
  const chartIds = new Set(config.charts.map((c) => c.id));

  for (const chart of config.charts) {
    if (!dataSourceIds.has(chart.dataSourceId)) {
      errors.push({
        path: `charts.${chart.id}.dataSourceId`,
        message: `Data source "${chart.dataSourceId}" not found in dataSources`,
      });
    }
  }

  for (const position of config.positions) {
    if (!chartIds.has(position.chartId)) {
      errors.push({
        path: `positions.${position.chartId}`,
        message: `Chart "${position.chartId}" not found in charts`,
      });
    }
  }

  return errors.length === 0
    ? { success: true, data: config }
    : { success: false, errors };
}
