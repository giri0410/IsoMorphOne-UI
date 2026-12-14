import styles from './StatusPill.module.css';

/** Small live-status indicator, e.g. "Trading in your Dhan account". */
export function StatusPill({ tone, children, subtle }: { tone: 'live' | 'paused' | 'warning'; children: React.ReactNode; subtle?: boolean }) {
  return (
    <span className={`${styles.pill} ${styles[tone]} ${subtle ? styles.subtle : ''}`} role="status">
      <span className={styles.dot} aria-hidden="true" />
      {children}
    </span>
  );
}
