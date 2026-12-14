import styles from './ProgressBar.module.css';

export type BarTone = 'gold' | 'teal' | 'red' | 'amber' | 'blue' | 'green' | 'muted';

interface Props { value: number; tone?: BarTone; label?: string; size?: 'sm' | 'md'; onDark?: boolean; }

/** Horizontal meter. value is 0–100. Width animates when value changes. */
export function ProgressBar({ value, tone = 'gold', label, size = 'sm', onDark }: Props) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`${styles.track} ${styles[size]} ${onDark ? styles.onDark : ''}`} role={label ? 'img' : undefined} aria-label={label}>
      <div className={`${styles.fill} ${styles[tone]}`} style={{ width: `${v}%` }} />
    </div>
  );
}
