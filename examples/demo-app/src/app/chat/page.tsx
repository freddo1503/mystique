'use client';

import { useEffect, useState } from 'react';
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

export default function ChatPage() {
  const { theme } = useTheme();
  const [prompt, setPrompt] = useState('');
  const [config, setConfig] = useState<object | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    import('@mystique/web').catch(() => {
      console.warn('Could not load @mystique/web - web components may not render');
    });
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setConfig(data.config);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.page} ${config ? styles.pageWide : ''}`}>
      <h1 className={styles.title}>Generate a Dashboard</h1>
      <p className={styles.subtitle}>Describe what you want.</p>

      <div className={styles.prompts}>
        {SAMPLE_PROMPTS.map((p) => (
          <GlowButton
            key={p}
            variant="secondary"
            size="small"
            onClick={() => setPrompt(p)}
          >
            {p}
          </GlowButton>
        ))}
      </div>

      <div className={styles.inputArea}>
        <TerminalInput
          value={prompt}
          onChange={setPrompt}
          placeholder="Describe your dashboard..."
        />
      </div>

      <div className={styles.generateRow}>
        <GlowButton
          variant="primary"
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className={loading ? styles.loading : undefined}
        >
          {loading ? 'Generating...' : 'Generate'}
        </GlowButton>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {config && (
        <>
          <div className={styles.dashboardFrame}>
            {/* @ts-expect-error - custom element not in JSX types */}
            <mystique-dashboard key={theme} config={JSON.stringify(config)} />
          </div>

          <div className={styles.configSection}>
            <CollapsibleCodeBlock label="View config JSON" filename="config.json">
              {JSON.stringify(config, null, 2)}
            </CollapsibleCodeBlock>
          </div>
        </>
      )}
    </div>
  );
}
