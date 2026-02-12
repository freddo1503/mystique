import { z } from 'zod';
import { BaseDataAdapter, type DataAdapterResult } from '@mystique/core';

const StaticConfigSchema = z.object({
  data: z.array(z.unknown()).optional(),
  url: z.string().url().optional(),
}).refine(
  (config) => config.data !== undefined || config.url !== undefined,
  { message: 'Either "data" or "url" must be provided' }
);

export type StaticConfig = z.infer<typeof StaticConfigSchema>;

export class StaticDataAdapter extends BaseDataAdapter {
  readonly type = 'static';
  readonly name = 'Static JSON';

  validateConfig(config: Record<string, unknown>): boolean {
    return StaticConfigSchema.safeParse(config).success;
  }

  async fetch(): Promise<DataAdapterResult> {
    const config = StaticConfigSchema.parse(this.config);

    let data: unknown[];

    if (config.data) {
      data = config.data;
    } else if (config.url) {
      const response = await fetch(config.url);
      if (!response.ok) {
        throw new Error(`Static adapter fetch failed: ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      data = Array.isArray(json) ? json : [json];
    } else {
      data = [];
    }

    return {
      data,
      metadata: {
        fetchedAt: new Date().toISOString(),
        recordCount: data.length,
      },
    };
  }
}

export function createStaticAdapter(config: Record<string, unknown>): StaticDataAdapter {
  const adapter = new StaticDataAdapter();
  adapter.configure(config);
  return adapter;
}
