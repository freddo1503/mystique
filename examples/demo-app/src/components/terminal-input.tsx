'use client';

import styles from './terminal-input.module.css';

interface TerminalInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/**
 * Terminal-style textarea with VT323 font and blinking cursor prefix.
 */
export function TerminalInput({ value, onChange, placeholder, className }: TerminalInputProps) {
  return (
    <div className={`${styles.wrapper} ${className ?? ''}`}>
      <span className={styles.prefix}>
        &gt;<span className={styles.cursor}>_</span>
      </span>
      <textarea
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
      />
    </div>
  );
}
