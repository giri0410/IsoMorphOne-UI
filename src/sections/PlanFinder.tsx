import { useState } from 'react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { LinkButton } from '@/components/ui/Button';
import { DAILY_LOSS_LIMIT, tiers } from '@/data/tiers';
import { anchors } from '@/data/routes';
import { inr } from '@/lib/format';
import styles from './PlanFinder.module.css';

export function PlanFinder() {
  const [tierId, setTierId] = useState(tiers[0].id);
  const tier = tiers.find((t) => t.id === tierId) ?? tiers[0];
  return (
    <div className={styles.wrap}>
      <SegmentedControl label="Starting capital" value={tierId} onChange={setTierId}
        options={tiers.map((t) => ({ value: t.id, label: <span className="num">{t.label}</span> }))} />
      <div className={styles.panel} aria-live="polite">
        <div className={styles.main}>
          <p className="kicker">{tier.plan}</p>
          <p className={styles.price}>{tier.price}</p>
          <p className="muted">{tier.summary}</p>
        </div>
        <dl className={styles.facts}>
          <dt>Strategies on</dt><dd>{tier.strategies}</dd>
          <dt>Daily loss limit</dt><dd className="num">{inr(tier.capital * DAILY_LOSS_LIMIT)}</dd>
          <dt>Markets</dt><dd>{tier.markets}</dd>
        </dl>
        <LinkButton href={anchors.dailyCheckIn} variant="gold" size="lg">{tier.cta}</LinkButton>
      </div>
    </div>
  );
}
