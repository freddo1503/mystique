import { generateObject } from 'ai';
import type { LanguageModel } from 'ai';
import { DashboardConfigSchema, type DashboardConfig } from '@mystique/core';
import { createModelFromEnv } from './providers/base.js';
import { DASHBOARD_SYSTEM_PROMPT } from './prompts/system.js';
import { FEW_SHOT_EXAMPLES } from './prompts/examples.js';

export interface GenerateOptions {
  model?: LanguageModel;
  temperature?: number;
}

export async function generateDashboardConfig(
  prompt: string,
  options?: GenerateOptions,
): Promise<DashboardConfig> {
  const model = options?.model ?? (await createModelFromEnv());

  const exampleContext = FEW_SHOT_EXAMPLES.map(
    (ex) => `User: ${ex.prompt}\nConfig: ${JSON.stringify(ex.config, null, 2)}`,
  ).join('\n\n');

  const result = await generateObject({
    model,
    schema: DashboardConfigSchema,
    system: DASHBOARD_SYSTEM_PROMPT,
    prompt: `Here are examples of good dashboard configs:\n\n${exampleContext}\n\nNow generate a dashboard config for:\n${prompt}`,
    temperature: options?.temperature ?? 0.7,
  });

  return result.object;
}
