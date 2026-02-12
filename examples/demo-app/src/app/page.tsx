import { ScrambleText } from '@/components/scramble-text';
import { GlowButton } from '@/components/glow-button';
import { Badge } from '@/components/badge';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className={styles.hero}>
        <ScrambleText text="Mystique" duration={1200} />
      </h1>
      <p className={styles.subtitle}>AI-native dashboard generator.</p>
      <div className={styles.actions}>
        <GlowButton href="/chat" variant="primary">
          Generate a Dashboard
        </GlowButton>
        <GlowButton href="/demo" variant="secondary">
          View Demo
        </GlowButton>
      </div>
      <div className={styles.footer}>
        <Badge>v0.1 / experimental</Badge>
      </div>
    </div>
  );
}
