import { z } from 'zod';
import { BaseDataAdapter, type DataAdapterResult } from '@mystique/core';

const RestConfigSchema = z.object({
  url: z.string().url(),
  method: z.enum(['GET', 'POST']).default('GET'),
  headers: z.record(z.string()).optional(),
  body: z.unknown().optional(),
  dataPath: z.string().optional(), // JSONPath-like dot notation to extract data array from response
  authType: z.enum(['none', 'bearer', 'apiKey']).default('none'),
  authToken: z.string().optional(),
  apiKeyHeader: z.string().optional(),
});

export type RestConfig = z.infer<typeof RestConfigSchema>;

export class RestDataAdapter extends BaseDataAdapter {
  readonly type = 'rest';
  readonly name = 'REST API';

  validateConfig(config: Record<string, unknown>): boolean {
    return RestConfigSchema.safeParse(config).success;
  }

  async fetch(): Promise<DataAdapterResult> {
    const config = RestConfigSchema.parse(this.config);

    const headers = new Headers(config.headers ?? {});

    if (config.authType === 'bearer' && config.authToken) {
      headers.set('Authorization', `Bearer ${config.authToken}`);
    } else if (config.authType === 'apiKey' && config.authToken && config.apiKeyHeader) {
      headers.set(config.apiKeyHeader, config.authToken);
    }

    const response = await fetch(config.url, {
      method: config.method,
      headers,
      body: config.body ? JSON.stringify(config.body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`REST adapter fetch failed: ${response.status} ${response.statusText}`);
    }

    const json = await response.json();

    // Extract nested data using dot notation path
    let data = json;
    if (config.dataPath) {
      for (const key of config.dataPath.split('.')) {
        data = data?.[key];
      }
    }

    const resultData = Array.isArray(data) ? data : [data];

    return {
      data: resultData,
      metadata: {
        fetchedAt: new Date().toISOString(),
        recordCount: resultData.length,
        statusCode: response.status,
      },
    };
  }
}

export function createRestAdapter(config: Record<string, unknown>): RestDataAdapter {
  const adapter = new RestDataAdapter();
  adapter.configure(config);
  return adapter;
}
