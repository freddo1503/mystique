'use client';

import { useTheme } from './theme-provider';
import styles from './theme-selector.module.css';

const THEME_OPTIONS = [
  { value: 'mono', label: 'Mono' },
  { value: 'retro', label: 'Retro' },
  { value: 'matrix', label: 'Matrix' },
] as const;

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <div className={styles.selector}>
      <span className={styles.label}>THEME //</span>
      {THEME_OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          className={`${styles.option} ${theme === value ? styles.active : ''}`}
          onClick={() => setTheme(value)}
          aria-pressed={theme === value}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
