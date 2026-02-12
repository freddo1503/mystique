'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ScrambleTextOnHover } from './scramble-text';
import { Badge } from './badge';
import { ThemeSelector } from './theme-selector';
import styles from './nav.module.css';

const NAV_LINKS = [
  { href: '/chat', label: 'Chat' },
  { href: '/demo', label: 'Demo' },
];

/** Sticky top nav with scramble-on-hover links. */
export function Nav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.brand}>
        Mystique
      </Link>
      <div className={styles.links}>
        {NAV_LINKS.map(({ href, label }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.link} ${isActive ? styles.active : ''}`}
            >
              <ScrambleTextOnHover text={label} duration={300} />
            </Link>
          );
        })}
        <ThemeSelector />
        <Badge>v0.1</Badge>
      </div>
    </nav>
  );
}
