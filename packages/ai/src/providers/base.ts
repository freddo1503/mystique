import type { LanguageModel } from 'ai';

export type ProviderType = 'anthropic' | 'openai' | 'ollama';

export interface ProviderConfig {
  type: ProviderType;
  model?: string;
  apiKey?: string;
  baseUrl?: string;
}

export async function createModel(config: ProviderConfig): Promise<LanguageModel> {
  switch (config.type) {
    case 'anthropic': {
      const { createAnthropic } = await import('@ai-sdk/anthropic');
      const provider = createAnthropic({
        apiKey: config.apiKey ?? process.env.ANTHROPIC_API_KEY,
      });
      return provider(config.model ?? 'claude-sonnet-4-5-20250929');
    }
    case 'openai': {
      const { createOpenAI } = await import('@ai-sdk/openai');
      const provider = createOpenAI({
        apiKey: config.apiKey ?? process.env.OPENAI_API_KEY,
      });
      return provider(config.model ?? 'gpt-4o');
    }
    case 'ollama': {
      const { createOllama } = await import('ollama-ai-provider');
      const provider = createOllama({
        baseURL: config.baseUrl ?? process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434/api',
      });
      return provider(config.model ?? 'llama3.1');
    }
    default:
      throw new Error(`Unknown provider type: ${config.type}`);
  }
}

export async function createModelFromEnv(): Promise<LanguageModel> {
  const providerType = (process.env.MYSTIQUE_LLM_PROVIDER ?? 'anthropic') as ProviderType;
  const model = process.env.MYSTIQUE_LLM_MODEL;
  return createModel({ type: providerType, model });
}
