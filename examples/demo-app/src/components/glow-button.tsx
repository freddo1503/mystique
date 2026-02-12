import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './glow-button.module.css';

interface GlowButtonBaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'small';
  className?: string;
}

interface GlowButtonLinkProps extends GlowButtonBaseProps {
  href: string;
  onClick?: never;
  disabled?: never;
  type?: never;
}

interface GlowButtonActionProps extends GlowButtonBaseProps {
  href?: never;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

type GlowButtonProps = GlowButtonLinkProps | GlowButtonActionProps;

/**
 * Hard-edge button with glow hover effect.
 * Renders <a> (via next/link) if href is provided, <button> otherwise.
 */
export function GlowButton({
  children,
  variant = 'primary',
  size = 'default',
  className,
  ...props
}: GlowButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    size === 'small' ? styles.small : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { onClick, disabled, type = 'button' } = props as GlowButtonActionProps;
  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
