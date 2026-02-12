import type { ReactNode } from 'react';
import styles from './badge.module.css';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'bright';
  className?: string;
}

/** Monospaced status badge with 1px border. */
export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const classes = [styles.badge, variant === 'bright' ? styles.bright : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
