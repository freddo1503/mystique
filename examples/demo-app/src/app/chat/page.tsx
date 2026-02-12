'use client';

import { useState } from 'react';
import { GlowButton } from '@/components/glow-button';
import { TerminalInput } from '@/components/terminal-input';
import { CodeBlock } from '@/components/code-block';
import styles from './chat.module.css';

const SAMPLE_PROMPTS = [
  'Sales dashboard with monthly revenue',
  'Website traffic with page views',
  'User signups and retention metrics',
];

export default function ChatPage() {
  const [prompt, setPrompt] = useState('');
  const [config, setConfig] = useState<object | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    <div className={styles.page}>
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
        <div className={styles.resultSection}>
          <p className={styles.resultLabel}>Generated config</p>
          <CodeBlock filename="output.json">
            {JSON.stringify(config, null, 2)}
          </CodeBlock>
        </div>
      )}
    </div>
  );
}
