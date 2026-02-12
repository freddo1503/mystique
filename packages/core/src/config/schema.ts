import { z } from 'zod';
import { LAYOUT_DEFAULTS } from './defaults.js';

export const DataSourceSchema = z.object({
  id: z.string(),
  type: z.string(),
  config: z.record(z.unknown()),
  refreshInterval: z.number().positive().optional(),
});

export const DataMappingSchema = z.object({
  xField: z.string().optional(),
  yField: z.string().optional(),
  seriesField: z.string().optional(),
  valueField: z.string().optional(),
  labelField: z.string().optional(),
});

export const ChartType = z.enum(['line', 'bar', 'pie', 'scatter', 'gauge']);

export const ChartConfigSchema = z.object({
  id: z.string(),
  type: ChartType,
  title: z.string(),
  dataSourceId: z.string(),
  dataMapping: DataMappingSchema,
  options: z.record(z.unknown()).optional(),
});

export const LayoutSchema = z.object({
  type: z.enum(['grid', 'flex']).default(LAYOUT_DEFAULTS.type),
  columns: z.number().min(1).max(24).default(LAYOUT_DEFAULTS.columns),
  gap: z.number().min(0).default(LAYOUT_DEFAULTS.gap),
  responsive: z.boolean().default(LAYOUT_DEFAULTS.responsive),
});

export const ChartPositionSchema = z.object({
  chartId: z.string(),
  col: z.number().min(1),
  row: z.number().min(1),
  width: z.number().min(1),
  height: z.number().min(1),
});

export const DashboardConfigSchema = z.object({
  version: z.literal('1.0.0'),
  metadata: z.object({
    title: z.string(),
    description: z.string().optional(),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
  }),
  dataSources: z.array(DataSourceSchema),
  charts: z.array(ChartConfigSchema),
  layout: LayoutSchema.default({}),
  positions: z.array(ChartPositionSchema),
  theme: z.enum(['light', 'dark']).default('light'),
});

// Inferred types
export type DataSource = z.infer<typeof DataSourceSchema>;
export type DataMapping = z.infer<typeof DataMappingSchema>;
export type ChartConfig = z.infer<typeof ChartConfigSchema>;
export type Layout = z.infer<typeof LayoutSchema>;
export type ChartPosition = z.infer<typeof ChartPositionSchema>;
export type DashboardConfig = z.infer<typeof DashboardConfigSchema>;
