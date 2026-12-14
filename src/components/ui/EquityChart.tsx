import { useId } from 'react';
import { CHART_H, CHART_W } from '@/data/performance';
import styles from './EquityChart.module.css';

interface Props {
  podPath: string;
  indexPath: string;
  height?: number;
  theme?: 'light' | 'dark';
  /** Draw the pod line in once on mount (skipped for reduced motion). */
  animate?: boolean;
  gridLines?: boolean;
  label: string;
}

/** Pod equity curve (gold) against the Nifty 500 (dashed). */
export function EquityChart({ podPath, indexPath, height = 200, theme = 'light', animate, gridLines, label }: Props) {
  const gradientId = useId();
  const indexColor = 'var(--navy-300)';
  const podColor = theme === 'dark' ? 'var(--gold-500)' : 'var(--gold-600)';
  return (
    <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none" className={styles.chart} style={{ height }} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D4A537" stopOpacity={theme === 'dark' ? 0.28 : 0.22} />
          <stop offset="1" stopColor="#D4A537" stopOpacity="0" />
        </linearGradient>
      </defs>
      {gridLines && <path d="M0 42.5H560 M0 85H560 M0 127.5H560" stroke="var(--line-soft)" strokeWidth="1" vectorEffect="non-scaling-stroke" />}
      <path d={`${podPath} L${CHART_W} ${CHART_H} L0 ${CHART_H} Z`} fill={`url(#${gradientId})`} />
      <path d={indexPath} stroke={indexColor} strokeWidth="1.5" strokeDasharray="4 4" fill="none" vectorEffect="non-scaling-stroke" />
      <path key={podPath} d={podPath} className={animate ? styles.draw : undefined} stroke={podColor} strokeWidth="2.5" fill="none" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
