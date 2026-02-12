import type { ReactNode } from 'react';
import styles from './code-block.module.css';

interface CodeBlockProps {
  children: ReactNode;
  filename?: string;
  className?: string;
}

interface CollapsibleCodeBlockProps extends CodeBlockProps {
  label: string;
}

/** Terminal-style code viewer with header bar. */
export function CodeBlock({ children, filename, className }: CodeBlockProps) {
  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      {filename && (
        <div className={styles.header}>
          <span className={styles.dot} />
          <span className={styles.filename}>{filename}</span>
        </div>
      )}
      <pre className={styles.pre}>{children}</pre>
    </div>
  );
}

/** Collapsible variant using native <details>. No JS needed. */
export function CollapsibleCodeBlock({
  children,
  filename,
  label,
  className,
}: CollapsibleCodeBlockProps) {
  return (
    <details className={`${styles.container} ${className ?? ''}`}>
      <summary className={styles.summary}>
        <span className={styles.chevron}>&#9654;</span>
        <span className={styles.dot} />
        <span className={styles.filename}>{label}</span>
      </summary>
      {filename && (
        <div className={styles.header}>
          <span className={styles.filename}>{filename}</span>
        </div>
      )}
      <pre className={styles.pre}>{children}</pre>
    </details>
  );
}
