import styles from './Logo.module.css';

type Tone = 'light' | 'dark';

const CUBE = 'M32 8L52 19.5V42.5L32 54L12 42.5V19.5Z M12 19.5L32 31L52 19.5 M32 31V54';
const JOINTS: [number, number][] = [[32, 8], [12, 19.5], [12, 42.5], [52, 42.5], [32, 31]];

interface MarkProps {
  size?: number;
  tone?: Tone;
  /** "detailed" for 96px and up (hero, print); "compact" below that (nav, icons). */
  variant?: 'detailed' | 'compact';
  title?: string;
}

/** The Iso Pod mark: a cube with a gold growth line from the base joint to the peak. */
export function LogoMark({ size = 40, tone = 'light', variant = 'detailed', title }: MarkProps) {
  const line = tone === 'dark' ? 'var(--gold-100)' : 'var(--navy-900)';
  const gold = tone === 'dark' ? 'var(--gold-500)' : 'var(--gold-600)';
  const ring = tone === 'dark' ? 'var(--navy-900)' : 'var(--white)';
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };

  if (variant === 'compact') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" {...a11y}>
        <path d={CUBE} stroke={line} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M32 54L38 41L42 43.5L52 19.5" stroke={gold} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="52" cy="19.5" r="4.2" fill={gold} />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" {...a11y}>
      <path d={CUBE} stroke={line} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M32 54L38 44.5L42 46.5L47 34L52 19.5" stroke={gold} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      <g fill={line} stroke={ring} strokeWidth="1.2">
        {JOINTS.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" />)}
      </g>
      <g fill={gold} stroke={ring} strokeWidth="1.2">
        <circle cx="32" cy="54" r="3.2" />
        <circle cx="52" cy="19.5" r="4" />
      </g>
    </svg>
  );
}

export function Wordmark({ size = 20, tone = 'light' }: { size?: number; tone?: Tone }) {
  return (
    <span className={`${styles.wordmark} ${tone === 'dark' ? styles.dark : ''}`} style={{ fontSize: size }}>
      Isomorph <span className={styles.one}>One</span>
    </span>
  );
}

/**
 * Full logo: the dotted Iso Pod mark with the Isomorph One wordmark.
 * Uses the detailed mark (joint dots) from 40px; pass variant="compact" only for tight spots below that.
 */
export function Logo({ tone = 'light', size = 52, variant = 'detailed', href = '#top' }: { tone?: Tone; size?: number; variant?: 'detailed' | 'compact'; href?: string }) {
  return (
    <a href={href} className={styles.logo} aria-label="Isomorph One, back to top">
      <LogoMark size={size} tone={tone} variant={variant} />
      <Wordmark size={Math.round(size * 0.5)} tone={tone} />
    </a>
  );
}
