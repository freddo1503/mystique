export {
  generateDashboardConfig,
  streamDashboardConfig,
  type GenerateOptions,
} from './generator.js';
export {
  createModel,
  createModelFromEnv,
  type ProviderType,
  type ProviderConfig,
} from './providers/base.js';
export { DASHBOARD_SYSTEM_PROMPT } from './prompts/system.js';
export { FEW_SHOT_EXAMPLES } from './prompts/examples.js';
