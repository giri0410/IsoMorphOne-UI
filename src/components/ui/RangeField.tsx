import { useId } from 'react';
import styles from './RangeField.module.css';

interface Props { label: string; hint?: string; min: number; max: number; step?: number; value: number; onChange: (value: number) => void; }

/** Labelled slider with its current value shown on the right. */
export function RangeField({ label, hint, min, max, step = 1, value, onChange }: Props) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={styles.field}>
      <div className={styles.head}>
        <label htmlFor={id} className={styles.label}>{label}</label>
        <output htmlFor={id} className={`num ${styles.value}`}>{value.toLocaleString('en-IN')}</output>
      </div>
      {hint && <span className={styles.hint}>{hint}</span>}
      <input id={id} type="range" min={min} max={max} step={step} value={value} className={styles.range}
        style={{ ['--pct' as string]: `${pct}%` }} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
