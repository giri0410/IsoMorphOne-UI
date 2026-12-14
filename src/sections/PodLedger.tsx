import { EquityChart } from '@/components/ui/EquityChart';
import { StatusPill } from '@/components/ui/StatusPill';
import { performance } from '@/data/performance';
import { heroLedger } from '@/data/signals';
import { anchors } from '@/data/routes';
import styles from './PodLedger.module.css';

/** Home hero card: what the pod did today, with the seed-model curve. */
export function PodLedger() {
  const p = performance['3y'];
  return (
    <aside className={styles.card} aria-label="Example day in a pod">
      <div className={styles.head}>
        <h2 className={styles.title}>What your pod did today</h2>
        <StatusPill tone="live" subtle>Trading in your Dhan account</StatusPill>
      </div>
      <div className={styles.chartBox}>
        <div className={styles.chartHead}>
          <span>₹1 Lakh seed model over 3 years, before tax</span>
          <span className={styles.chartFigures}>
            <span className="num" style={{ color: 'var(--gold-500)' }}>{p.podPct}</span>
            <span className="num" style={{ color: 'var(--navy-300)' }}>Nifty 500 {p.indexPct}</span>
          </span>
        </div>
        <EquityChart podPath={p.pod} indexPath={p.index} height={130} theme="dark" animate
          label="Seed model grows from 1 lakh to 2.15 lakh over three years, against 1.35 lakh for the Nifty 500" />
      </div>
      <ol className={styles.ledger}>
        {heroLedger.map((row) => (
          <li key={row.time} className={styles.row}>
            <span className={`num ${styles.time}`}>{row.time}</span>
            <div>
              <div className={styles.rowTitle}>{row.title}</div>
              <div className={styles.rowBody}>{row.body}</div>
            </div>
            <span className={`num ${styles.value} ${styles[row.tone]}`}>{row.value}</span>
          </li>
        ))}
      </ol>
      <div className={styles.foot}>
        <p className={styles.disclaimer}>Example day from a ₹1 Lakh account. The curve is a backtested model, not a promise of future returns.</p>
        <a href={anchors.livePod} className={styles.demoLink}>Open the live demo</a>
      </div>
    </aside>
  );
}
