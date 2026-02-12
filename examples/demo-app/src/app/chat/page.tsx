'use client';

import { useState, useEffect, useCallback } from 'react';
import { experimental_useObject as useObject } from 'ai/react';
import { DashboardConfigSchema } from '@mystique/core';
import type { DashboardConfig } from '@mystique/core';
import { GlowButton } from '@/components/glow-button';
import { TerminalInput } from '@/components/terminal-input';
import { CollapsibleCodeBlock } from '@/components/code-block';
import { useTheme } from '@/components/theme-provider';
import styles from './chat.module.css';

const SAMPLE_PROMPTS = [
  'Product catalog with prices and ratings',
  'Recipe dashboard with cooking times',
  'User demographics overview',
];

/**
 * Check whether a partial config has enough structure to attempt rendering.
 * Requires at minimum: version, metadata with title, at least one chart,
 * at least one data source, and at least one position entry.
 */
function isRenderableConfig(
  partial: Partial<DashboardConfig> | undefined,
): partial is DashboardConfig {
  if (!partial) return false;
  if (!partial.version || !partial.metadata?.title) return false;
  if (!partial.charts?.length || !partial.dataSources?.length) return false;
  if (!partial.positions?.length) return false;

  // Verify every chart has the minimum required fields
  const hasValidCharts = partial.charts.every(
    (c) => c.id && c.type && c.dataSourceId && c.dataMapping,
  );
  if (!hasValidCharts) return false;

  // Verify every data source has config with url
  const hasValidSources = partial.dataSources.every(
    (ds) => ds.id && ds.type && ds.config?.url,
  );
  if (!hasValidSources) return false;

  return true;
}

export default function ChatPage() {
  const { theme } = useTheme();

  const { object, submit, isLoading, error, stop } = useObject({
    api: '/api/chat',
    schema: DashboardConfigSchema,
  });

  useEffect(() => {
    import('@mystique/web').catch(() => {
      console.warn(
        'Could not load @mystique/web - web components may not render',
      );
    });
  }, []);

  const handleGenerate = useCallback(
    (promptText: string) => {
      if (!promptText.trim()) return;
      submit({ prompt: promptText, stream: true });
    },
    [submit],
  );

  // Cast the deep-partial to a looser type for progressive display
  const partialConfig = object as Partial<DashboardConfig> | undefined;
  const isRenderable = isRenderableConfig(partialConfig);

  return (
    <div
      className={`${styles.page} ${partialConfig ? styles.pageWide : ''}`}
    >
      <h1 className={styles.title}>Generate a Dashboard</h1>
      <p className={styles.subtitle}>Describe what you want.</p>

      <div className={styles.prompts}>
        {SAMPLE_PROMPTS.map((p) => (
          <GlowButton
            key={p}
            variant="secondary"
            size="small"
            onClick={() => handleGenerate(p)}
            disabled={isLoading}
          >
            {p}
          </GlowButton>
        ))}
      </div>

      <PromptForm
        onSubmit={handleGenerate}
        isLoading={isLoading}
        onStop={stop}
      />

      {error && (
        <div className={styles.error}>
          {error.message || 'An error occurred during generation.'}
        </div>
      )}

      {isLoading && !isRenderable && (
        <div className={styles.streamingStatus}>
          <span className={styles.streamingDot} />
          Streaming dashboard configuration...
        </div>
      )}

      {isRenderable && (
        <div className={styles.dashboardFrame}>
          {/* @ts-expect-error - custom element not in JSX types */}
          <mystique-dashboard
            key={theme}
            config={JSON.stringify(partialConfig)}
          />
        </div>
      )}

      {partialConfig && (
        <div className={styles.configSection}>
          <CollapsibleCodeBlock
            label={isLoading ? 'Streaming config JSON...' : 'View config JSON'}
            filename="config.json"
          >
            {JSON.stringify(partialConfig, null, 2)}
          </CollapsibleCodeBlock>
        </div>
      )}
    </div>
  );
}

/**
 * Separate form component to manage local prompt input state.
 * Keeps the parent component clean and avoids re-renders of the
 * entire page on every keystroke.
 */
function PromptForm({
  onSubmit,
  isLoading,
  onStop,
}: {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
  onStop: () => void;
}) {
  const [prompt, setPrompt] = useState('');

  return (
    <>
      <div className={styles.inputArea}>
        <TerminalInput
          value={prompt}
          onChange={setPrompt}
          placeholder="Describe your dashboard..."
        />
      </div>

      <div className={styles.generateRow}>
        {isLoading ? (
          <GlowButton variant="primary" onClick={onStop}>
            Stop
          </GlowButton>
        ) : (
          <GlowButton
            variant="primary"
            onClick={() => onSubmit(prompt)}
            disabled={!prompt.trim()}
          >
            Generate
          </GlowButton>
        )}
      </div>
    </>
  );
}
