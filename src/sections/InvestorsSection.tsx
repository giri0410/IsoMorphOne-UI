import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Card } from '@/components/ui/Card';
import { RangeField } from '@/components/ui/RangeField';
import { breakEvenCoreClients, growthPath, investorDeckUrl, runModel, stages, type ClientMix } from '@/data/investors';
import { LinkButton } from '@/components/ui/Button';
import { compactInr } from '@/lib/format';
import styles from './InvestorsSection.module.css';

const sliders: { key: keyof ClientMix; label: string; hint: string; max: number }[] = [
  { key: 'seed', label: 'Seed clients', hint: '₹1 Lakh, ₹799 a month', max: 1000 },
  { key: 'core', label: 'Core clients', hint: '₹5–25 Lakh, ₹3,499 a month', max: 500 },
  { key: 'priv', label: 'Private clients', hint: '₹50 Lakh+, 1% + 15% above HWM', max: 150 },
];

export function InvestorsSection() {
  const [mix, setMix] = useState<ClientMix>(stages[1].mix);
  const stageId = stages.find((s) => s.mix.seed === mix.seed && s.mix.core === mix.core && s.mix.priv === mix.priv)?.id ?? null;
  const m = runModel(mix);

  const outputs = [
    { label: 'Linked capital in client accounts', value: compactInr(m.linkedAum) },
    { label: 'Fixed yearly revenue', value: compactInr(m.fixedArr) },
    { label: 'Performance fees at 20% return', value: compactInr(m.performanceFees) },
    { label: 'Gross margin', value: `${Math.round(m.grossMargin * 100)}%` },
  ];

  return (
    <section id="investors" aria-labelledby="investors-title">
      <div className="container section">
        <SectionHeading id="investors-title" size="lg" kicker="For investors"
          title="A ₹799-a-month wedge that grows into ₹5 Crore of high-water-mark AUM."
          lead="Clients start small, see real trades in their own account, then add capital. Revenue moves from subscriptions to performance fees as they grow."
          action={<LinkButton href={investorDeckUrl} variant="primary" size="lg" target="_blank" rel="noopener">Open the investor deck</LinkButton>} />
        <dl className={styles.unit}>
          <div><dt>Base running cost</dt><dd className="num">~₹15,000 a month</dd><dd className={styles.unitNote}>India cloud, market data and WhatsApp</dd></div>
          <div><dt>Break-even</dt><dd className="num">{breakEvenCoreClients()} Core clients</dd><dd className={styles.unitNote}>At ₹3,499 a month each, after per-client costs</dd></div>
          <div><dt>Custody and capital risk</dt><dd className="num">₹0</dd><dd className={styles.unitNote}>Client money never leaves their broker</dd></div>
        </dl>
        <ol className={styles.path}>
          {growthPath.map((g) => (
            <li key={g.step}>
              <Card padding="lg" tone={g.featured ? 'navy' : 'white'} className={styles.pathCard}>
                <p className={g.featured ? styles.stepDark : 'kicker'}>{g.step}</p>
                <h2 className="title-sm">{g.title}</h2>
                <p className={`num ${styles.price}`}>{g.price}</p>
                <p className={g.featured ? styles.bodyDark : 'muted'}>{g.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </div>

      <div className="band--sand">
        <div className="container section">
          <SectionHeading title="Revenue simulator" lead="Pick a stage or move the sliders. All figures are yearly, before tax."
            action={<SegmentedControl label="Stage" value={stageId} onChange={(id) => setMix(stages.find((s) => s.id === id)!.mix)}
              options={stages.map((s) => ({ value: s.id, label: s.label }))} />} />
          <div className={styles.sim}>
            <Card padding="lg" className={styles.inputs}>
              {sliders.map((s) => (
                <RangeField key={s.key} label={s.label} hint={s.hint} min={0} max={s.max} value={mix[s.key]}
                  onChange={(v) => setMix((prev) => ({ ...prev, [s.key]: v }))} />
              ))}
            </Card>
            <div className={styles.outputs} aria-live="polite">
              <dl className={styles.kpis}>
                {outputs.map((o) => <div key={o.label}><dt>{o.label}</dt><dd className="num">{o.value}</dd></div>)}
              </dl>
              <Card tone="navy" padding="md" className={styles.surplus}>
                <span>Yearly surplus after running costs</span>
                <span className={`num ${styles.surplusValue}`}>{compactInr(m.surplus)}</span>
              </Card>
              <table className={styles.breakdown}>
                <caption className="visually-hidden">Revenue breakdown</caption>
                <tbody>
                  <tr><th scope="row">Seed subscriptions</th><td className="num">{compactInr(m.seed)}</td></tr>
                  <tr><th scope="row">Core subscriptions</th><td className="num">{compactInr(m.core)}</td></tr>
                  <tr><th scope="row">Private fees</th><td className="num">{compactInr(m.privateTotal)}</td></tr>
                  <tr><th scope="row">Running costs</th><td className="num loss">{compactInr(-m.burn)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="micro muted" style={{ marginTop: 16 }}>Assumes ₹13.04 Lakh average core capital, ₹1.2 Cr average private capital, a 20% private return and about ₹15,000 a month of base cost plus ₹2,161 per client a year.</p>
        </div>
      </div>
    </section>
  );
}
