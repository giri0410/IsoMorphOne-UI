import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ProgressBar, type BarTone } from '@/components/ui/ProgressBar';
import { StatusPill } from '@/components/ui/StatusPill';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FILL_SCALE, capacity, fillComparison, fleet, orderPath, testSignals } from '@/data/fairFills';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { bps } from '@/lib/format';
import styles from './FairFillsSection.module.css';

export function FairFillsSection() {
  const [ran, setRan] = useState(false);
  const [signalId, setSignalId] = useState<string>(testSignals[0].id);
  const signal = testSignals.find((t) => t.id === signalId) ?? testSignals[0];
  const [stopped, setStopped] = useState(false);

  return (
    <section id="fair-fills" aria-labelledby="fair-fills-title" className={styles.page}>
      <section className="container section--tight">
        <SectionHeading id="fair-fills-title" size="lg" kicker="For developers, quants and due diligence"
          title="Engineered so 500 clients never eat each other's fills."
          lead="When the same signal reaches many accounts, the order in which they trade decides who pays more. Pick a signal and run the test to see the difference."
          action={<>
            <Button variant="gold" size="lg" onClick={() => setRan(true)} disabled={ran}>{ran ? 'Test complete' : 'Run the 100-client test'}</Button>
            {ran && <Button variant="outlineOnDark" size="lg" onClick={() => setRan(false)}>Reset</Button>}
          </>} />

        <div className={styles.picker}>
          <SegmentedControl label="Signal to test" tone="dark" size="sm" value={signalId} onChange={(v) => { setSignalId(v); setRan(false); }}
            options={testSignals.map((t) => ({ value: t.id, label: t.label }))} />
          <span className={styles.who}>{signal.detail}, sent to 100 clients at once</span>
        </div>
        <div className={styles.compare} aria-live="polite">
          {fillComparison.map((side) => (
            <Card key={side.id} tone={side.tone === 'good' ? 'navyRaised' : 'glass'} padding="lg" highlighted={side.tone === 'good'}>
              <div className={styles.sideHead}>
                <div>
                  <p className={styles.who}>{side.who}</p>
                  <h2 className="title-sm">{side.title}</h2>
                </div>
                <div className={styles.total}>
                  <span className="num" style={{ color: side.tone === 'good' ? 'var(--gold-500)' : 'var(--loss-on-dark)' }}>{ran ? bps(side.total) : '—'}</span>
                  <span className={styles.totalLabel}>average lost per trade</span>
                </div>
              </div>
              <ul className={styles.rows}>
                {side.rows.map((r) => (
                  <li key={r.label}>
                    <div className={styles.rowHead}><span>{r.label}</span><span className="num">{ran ? bps(r.bps) : ''}</span></div>
                    <ProgressBar value={ran ? (Math.abs(r.bps) / FILL_SCALE) * 100 : 0} tone={r.tone as BarTone} onDark />
                  </li>
                ))}
              </ul>
              <p className={styles.note}>{side.note}</p>
            </Card>
          ))}
        </div>
        <p className="micro" style={{ color: 'var(--navy-300)', marginTop: 16 }}>1 bps = 0.01% of the trade value. Simulated with ₹1.8 Cr of combined demand from 100 clients.</p>
      </section>

      <section className="container section--tight">
        <SectionHeading title="How an order reaches your account" />
        <ol className={styles.route}>
          {orderPath.map((s, i) => (
            <li key={s.title}>
              <span className={`num ${styles.routeNum}`}>{i + 1}</span>
              <h3 className={styles.routeTitle}>{s.title}</h3>
              <p className={styles.routeBody}>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`container section--tight ${styles.twoCol}`}>
        <div className="stack" style={{ gap: 24 }}>
          <h2 className="title-md">Capacity per strategy</h2>
          <p className={styles.routeBody}>New clients are only added while a strategy has room, so existing clients keep getting good prices.</p>
          <ul className={styles.capacity}>
            {capacity.map((c) => (
              <li key={c.name}>
                <div className={styles.rowHead}><span>{c.name}</span><span className="num">{c.value}</span></div>
                <ProgressBar value={c.pct} tone={c.tone} onDark />
              </li>
            ))}
          </ul>
        </div>

        <Card tone="glass" padding="lg">
          <div className={styles.sideHead}>
            <h2 className="title-sm">Fleet status</h2>
            <StatusPill tone={stopped ? 'warning' : 'live'} subtle>{stopped ? 'All pods paused' : fleet.parity}</StatusPill>
          </div>
          <dl className={styles.fleet}>
            <div><dt>Pods ready</dt><dd className="num">{stopped ? 0 : fleet.armed} <span className={styles.totalLabel}>+{fleet.late} checked in late</span></dd></div>
            <div><dt>Linked capital</dt><dd className="num">{fleet.linkedAum}</dd></div>
          </dl>
          <ul className={styles.brokers}>
            {fleet.brokers.map((b) => <li key={b.name}><span>{b.name}</span><span className="num">{b.detail}</span></li>)}
          </ul>
          <div className={styles.stop}>
            <p className={styles.routeBody}>{stopped ? 'Test stop sent. All 100 pods are paused.' : 'One switch pauses every pod within a second.'}</p>
            {stopped
              ? <Button variant="outlineOnDark" onClick={() => setStopped(false)}>Resume all</Button>
              : <Button variant="danger" onClick={() => setStopped(true)}>Test emergency stop</Button>}
          </div>
        </Card>
      </section>
    </section>
  );
}
