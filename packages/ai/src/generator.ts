import { generateObject, streamObject } from 'ai';
import type { LanguageModel } from 'ai';
import { DashboardConfigSchema, type DashboardConfig } from '@mystique/core';
import { createModelFromEnv } from './providers/base.js';
import { DASHBOARD_SYSTEM_PROMPT } from './prompts/system.js';
import { FEW_SHOT_EXAMPLES } from './prompts/examples.js';

export interface GenerateOptions {
  model?: LanguageModel;
  temperature?: number;
}

/**
 * Build the full prompt string including few-shot examples and the user request.
 *
 * @param userPrompt - Natural language dashboard description
 * @returns Formatted prompt with examples and user request
 */
function buildPrompt(userPrompt: string): string {
  const exampleContext = FEW_SHOT_EXAMPLES.map(
    (ex) => `User: ${ex.prompt}\nConfig: ${JSON.stringify(ex.config, null, 2)}`,
  ).join('\n\n');

  return `Here are examples of good dashboard configs:\n\n${exampleContext}\n\nNow generate a dashboard config for:\n${userPrompt}`;
}

/**
 * Generate a complete dashboard configuration from an LLM.
 * Blocks until the full response is available.
 *
 * @param prompt - Natural language dashboard description
 * @param options - Optional model and temperature overrides
 * @returns Validated dashboard configuration
 */
export async function generateDashboardConfig(
  prompt: string,
  options?: GenerateOptions,
): Promise<DashboardConfig> {
  const model = options?.model ?? (await createModelFromEnv());

  const result = await generateObject({
    model,
    schema: DashboardConfigSchema,
    system: DASHBOARD_SYSTEM_PROMPT,
    prompt: buildPrompt(prompt),
    temperature: options?.temperature ?? 0.2,
  });

  return result.object;
}

/**
 * Stream a dashboard configuration from an LLM.
 * Returns a Vercel AI SDK stream result with partialObjectStream,
 * object promise, toTextStreamResponse(), and more.
 *
 * @param prompt - Natural language dashboard description
 * @param options - Optional model and temperature overrides
 * @returns StreamObjectResult from Vercel AI SDK
 */
export async function streamDashboardConfig(
  prompt: string,
  options?: GenerateOptions,
) {
  const model = options?.model ?? (await createModelFromEnv());

  return streamObject({
    model,
    schema: DashboardConfigSchema,
    system: DASHBOARD_SYSTEM_PROMPT,
    prompt: buildPrompt(prompt),
    temperature: options?.temperature ?? 0.2,
  });
}
