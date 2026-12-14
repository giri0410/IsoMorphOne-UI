import { useState } from 'react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Button, LinkButton } from '@/components/ui/Button';
import { InspectableChart } from '@/components/ui/InspectableChart';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusPill } from '@/components/ui/StatusPill';
import { Card } from '@/components/ui/Card';
import { DAILY_LOSS_LIMIT, tiers } from '@/data/tiers';
import { performance } from '@/data/performance';
import { seedPositions, signalFilters, signals, SEED_DAY_NET, type SignalKind } from '@/data/signals';
import { anchors } from '@/data/routes';
import { compactInr, inr, signedInr } from '@/lib/format';
import styles from './LivePodSection.module.css';

type Range = '1y' | '3y';
type Filter = 'all' | SignalKind;

export function LivePodSection() {
  const [tierId, setTierId] = useState(tiers[0].id);
  const [range, setRange] = useState<Range>('3y');
  const [filter, setFilter] = useState<Filter>('all');
  const [paused, setPaused] = useState(false);

  const tier = tiers.find((t) => t.id === tierId) ?? tiers[0];
  const k = tier.scale;
  const perf = performance[range];
  const lossLimit = tier.capital * DAILY_LOSS_LIMIT;
  const lossUsed = 0;
  const shown = signals.filter((s) => filter === 'all' || s.kind === filter);

  return (
    <section id="live-pod" aria-labelledby="live-pod-title" className={styles.section}>
      <div className={`container ${styles.head}`}>
        <div className="stack" style={{ gap: 12 }}>
          <h2 id="live-pod-title" className="title-lg">See a live pod</h2>
          <p className="lead">A demo of what a client sees on a normal trading day. Pick a starting capital to see how the numbers scale.</p>
        </div>
        <div className={styles.controls}>
          <SegmentedControl label="Starting capital" value={tierId} onChange={setTierId} size="sm"
            options={tiers.map((t) => ({ value: t.id, label: <span className="num">{t.short}</span> }))} />
          <div className="row" style={{ gap: 10, alignItems: 'center' }}>
            <StatusPill tone={paused ? 'paused' : 'live'}>{paused ? 'Paused. No new trades today' : 'Trading in your Dhan account'}</StatusPill>
            <Button variant="quiet" size="sm" onClick={() => setPaused((p) => !p)}>{paused ? 'Resume trading' : 'Pause trading'}</Button>
          </div>
        </div>
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.main}>
          <dl className={styles.stats}>
            <div>
              <dt>Capital in your pod</dt>
              <dd className="num">{inr(tier.capital)}</dd>
              <dd className={styles.statNote}>{tier.plan}, {tier.priceShort}. {tier.engines} of 9 strategies on.</dd>
            </div>
            <div className={styles.statProfit}>
              <dt>{perf.label} result before tax <span className="num">{perf.podPct}</span></dt>
              <dd className="num profit">{signedInr(perf.gainOnSeed * k)}</dd>
              <dd className={styles.statNote}>
                {perf.postTaxEnd
                  ? <>After tax: <span className="num">{compactInr(perf.postTaxEnd * k)}</span> (Nifty 500: <span className="num">{compactInr((perf.postTaxIndexEnd ?? 0) * k)}</span>)</>
                  : <>Ahead of the Nifty 500 by <span className="num">{signedInr(perf.alphaOnSeed * k)}</span></>}
              </dd>
            </div>
            <div>
              <dt>Daily loss limit</dt>
              <dd className="num">−{inr(lossLimit)} <span className={styles.statSub}>(2%)</span></dd>
              <dd className={styles.statNote}>{tier.capital < 500000 ? 'Cash stocks only. No futures or options risk.' : 'Trading stops for the day if it is reached.'}</dd>
              <ProgressBar value={(lossUsed / lossLimit) * 100} tone="gold" label="0% of the daily loss limit used today" />
            </div>
          </dl>

          <Card padding="lg">
            <div className={styles.chartHead}>
              <div>
                <h3 className="title-sm">Your pod against the Nifty 500</h3>
                <p className="small muted">Hover or tap the chart to see each month. Ahead by <span className="num" style={{ color: 'var(--gold-700)' }}>{signedInr(perf.alphaOnSeed * k)}</span> over {perf.label === '3-year' ? '3 years' : '1 year'}.</p>
              </div>
              <SegmentedControl label="Time range" appearance="track" size="sm" value={range} onChange={setRange}
                options={[{ value: '1y', label: '1 year' }, { value: '3y', label: '3 years' }]} />
            </div>
            <InspectableChart range={perf} scale={k} format={compactInr} />
            <div className={styles.legend}>
              <span><i className={styles.swatchPod} />Your pod</span>
              <span><i className={styles.swatchIndex} />Nifty 500</span>
            </div>
          </Card>

          <Card padding="lg">
            <div className={styles.chartHead}>
              <h3 className="title-sm">Open positions, sized to your capital</h3>
              <span className="small muted">Whole shares only. Limit orders, never more than 0.12% above market.</span>
            </div>
            <table className={styles.table}>
              <thead><tr><th scope="col" style={{ width: '52%' }}>Position</th><th scope="col" style={{ width: '24%' }}>Quantity</th><th scope="col" style={{ width: '24%' }}>Today</th></tr></thead>
              <tbody>
                {seedPositions.map((p) => (
                  <tr key={p.symbol}>
                    <th scope="row"><div>{p.symbol}</div><div className="small muted">{p.source}</div></th>
                    <td className="num">{(p.qty * k).toLocaleString('en-IN')} {p.unit}</td>
                    <td className="num profit">{signedInr(p.pnl * k)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card tone="gold" padding="md">
            <h3 className="title-sm" style={{ color: 'var(--navy-900)' }}>Tonight's report, 23:45</h3>
            <p>Your pod made <strong className="num">{signedInr(SEED_DAY_NET * k)}</strong> after brokerage, STT and charges today. It took 3 trades and skipped 1 likely trap. No part of your loss limit was used, and your tax ledger is updated.</p>
          </Card>
        </div>

        <aside className={styles.side} aria-label="Signals">
          <div className={styles.sideHead}>
            <h3 className={styles.sideTitle}>Plain-English AI signals.<br /><span className={styles.sideGold}>Included from ₹799 a month.</span></h3>
            <p className={styles.sideLead}>Every trade, every exchange filing it reacted to, every shift in option positions and every trap it skipped, explained in about 15 words.</p>
          </div>
          <SegmentedControl label="Filter signals" tone="dark" size="sm" value={filter} onChange={setFilter}
            options={signalFilters.map((f) => ({ value: f.id, label: f.label }))} />
          <ol className={styles.signals}>
            {shown.map((s) => (
              <li key={s.time} className={styles.signal}>
                <div className={styles.signalHead}>
                  <span className="num">{s.time}</span>
                  <span className={styles.signalTitle}>{s.title}</span>
                  <span className={`num ${styles.tag} ${styles[s.kind]}`}>{s.tag(k)}</span>
                </div>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <LinkButton href={anchors.dailyCheckIn} variant="outlineOnDark" size="sm">Preview the day, 08:15 to 23:45</LinkButton>
        </aside>
      </div>
    </section>
  );
}
