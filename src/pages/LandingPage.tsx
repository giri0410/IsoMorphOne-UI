import { LinkButton } from '@/components/ui/Button';
import { CtaBanner } from '@/components/ui/CtaBanner';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PodLedger } from '@/sections/PodLedger';
import { ParticleField } from '@/components/ui/ParticleField';
import { LivePodSection } from '@/sections/LivePodSection';
import { HowItTradesSection } from '@/sections/HowItTradesSection';
import { SafetySection } from '@/sections/SafetySection';
import { FairFillsSection } from '@/sections/FairFillsSection';
import { DailyCheckInSection } from '@/sections/DailyCheckInSection';
import { PlanFinder } from '@/sections/PlanFinder';
import { InvestorsSection } from '@/sections/InvestorsSection';
import { Faq } from '@/sections/Faq';
import { brokers } from '@/data/strategies';
import { anchors } from '@/data/routes';
import { heroProof } from '@/data/hero';
import styles from './LandingPage.module.css';

const steps = [
  { title: 'Connect your broker', body: "Link Dhan, Zerodha, Upstox, Fyers or Nuvama in about two minutes. You approve access on your broker's own page." },
  { title: 'Choose your capital', body: 'Start with ₹1 Lakh. More strategies switch on as your capital grows, up to all nine from ₹10 Lakh.' },
  { title: 'Check in once a day', body: 'At 08:15, one tap confirms your broker login. After that the pod trades on its own and reports back at 23:45.' },
];

/**
 * The whole site is one landing page. Order: what it is → see it → how it works → is it safe →
 * your day → price → investors → questions. Each section has an id the header links to.
 */
export function LandingPage() {
  return (
    <>
      <section id="top" className={styles.heroBand}>
        <ParticleField />
        <div className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <h1 className="title-xl">
            A <span className={styles.nowrap}>9-strategy</span> quant fund that trades inside your own broker account.
          </h1>
          <p className={`lead ${styles.sub}`}>
            Automated trading on NSE, BSE and MCX from ₹1 Lakh. Your money stays in your Dhan, Zerodha or Upstox account,
            and every trade is explained in plain English.
          </p>
          <div className={styles.cta}>
            <div className="row" style={{ gap: 12 }}>
              <LinkButton href={anchors.pricing} variant="gold" size="lg">Start with ₹1 Lakh</LinkButton>
              <LinkButton href={anchors.livePod} variant="outline" size="lg">See a live pod</LinkButton>
            </div>
            <p className="small muted">₹799 a month. Pause any time.</p>
          </div>
          <dl className={styles.proof}>
            {heroProof.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd className={`num ${styles.proofValue} ${p.tone === 'profit' ? 'profit' : ''}`}>{p.value}</dd>
                <dd className={styles.proofNote}>{p.note}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.brokers}>
            <span className="muted">Works with</span>
            {brokers.map((b) => <span key={b} className={styles.broker}>{b}</span>)}
          </p>
        </div>
        <PodLedger />
        </div>
      </section>

      <section id="how" aria-labelledby="steps-title" className="container section">
        <SectionHeading id="steps-title" title="Three steps, then it runs itself" lead="No servers, no code, no screen-watching. You stay in control of your account the whole time." />
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={`num ${styles.stepNum}`}>{i + 1}</span>
              <h3 className="title-sm">{s.title}</h3>
              <p className="muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="band--sand"><LivePodSection /></div>
      <HowItTradesSection />
      <SafetySection />
      <FairFillsSection />
      <DailyCheckInSection />

      <section id="pricing" aria-labelledby="pricing-title" className="container section">
        <SectionHeading id="pricing-title" title="Pick your starting capital" lead="Your price and strategies depend on how much you put in. Start small and add more whenever you like." />
        <PlanFinder />
      </section>

      <div className="band--sand"><InvestorsSection /></div>

      <div style={{ paddingTop: 'var(--section-y)' }}><Faq /></div>

      <section className="container" style={{ paddingBottom: 'var(--section-y)' }}>
        <CtaBanner
          title="9 battle-tested strategies. Zero custody. Built for India's next 100,000 quant investors."
          body="Start with ₹1 Lakh. Connect your broker today and your first check-in is tomorrow at 08:15."
          actions={<>
            <LinkButton href={anchors.pricing} variant="gold" size="lg">Start with ₹1 Lakh</LinkButton>
            <LinkButton href={anchors.livePod} variant="outlineOnDark" size="lg">See a live pod</LinkButton>
          </>}
        />
      </section>
    </>
  );
}
