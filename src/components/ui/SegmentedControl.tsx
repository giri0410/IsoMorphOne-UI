import styles from './SegmentedControl.module.css';

export interface SegmentOption<T extends string> { value: T; label: React.ReactNode; }

interface Props<T extends string> {
  label: string; // accessible group label
  options: SegmentOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  /** pills: separate rounded chips. track: joined segments on a sand track. */
  appearance?: 'pills' | 'track';
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/** Single-select toggle group (capital tiers, time ranges, filters, stages). */
export function SegmentedControl<T extends string>({ label, options, value, onChange, appearance = 'pills', tone = 'light', size = 'md' }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`${styles.group} ${styles[appearance]} ${styles[tone]} ${styles[size]}`}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button key={o.value} type="button" aria-pressed={active} className={`${styles.option} ${active ? styles.active : ''}`} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
