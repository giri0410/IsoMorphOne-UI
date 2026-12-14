import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { scenarios, type Screen, type Tone } from '@/data/checkIn';
import styles from './DailyCheckInSection.module.css';

const screenChrome: Record<Screen, { app: string; sub: string; icon: string }> = {
  whatsapp: { app: 'Isomorph One', sub: 'WhatsApp', icon: 'I1' },
  broker: { app: 'Your broker', sub: 'Secure login', icon: 'B' },
  app: { app: 'Isomorph One', sub: 'Your pod', icon: 'I1' },
};

const toneClass = (t?: Tone) => (t && t !== 'default' ? styles[t] : '');

export function DailyCheckInSection() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [index, setIndex] = useState(0);
  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[0];
  const checkInSteps = scenario.steps;
  const total = checkInSteps.length;
  const step = checkInSteps[Math.min(index, total - 1)];
  const chooseScenario = (id: string) => { setScenarioId(id); setIndex(0); };
  const chrome = screenChrome[step.screen];
  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  return (
    <section id="daily-check-in" aria-labelledby="check-in-title" className="band">
      <div className="container stack" style={{ gap: 12, paddingTop: 'var(--section-y)', paddingBottom: 40 }}>
        <h2 id="check-in-title" className="title-lg" style={{ maxWidth: '15em' }}>Your day, from a 10-second check-in at 08:15 to midnight</h2>
        <p className="lead">One tap in the morning is the only thing you do. Step through the day, or see what happens when things don't go to plan.</p>
        <div className={styles.scenarios}>
          <SegmentedControl label="Scenario" value={scenarioId} onChange={chooseScenario}
            options={scenarios.map((s) => ({ value: s.id, label: s.label }))} />
          <p className="small muted" aria-live="polite">{scenario.intro}</p>
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        <ol className={styles.steps}>
          {checkInSteps.map((s, i) => {
            const state = i === index ? styles.current : i < index ? styles.done : '';
            return (
              <li key={`${scenario.id}-${i}`}>
                <button type="button" className={`${styles.step} ${state}`} aria-current={i === index ? 'step' : undefined} onClick={() => setIndex(i)}>
                  <span className={`num ${styles.time}`}>{s.time}</span>
                  <span className="stack" style={{ gap: 4 }}>
                    <span className={styles.stepTitle}>{s.title}</span>
                    <span className="small muted">{s.description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className={styles.device}>
          <PhoneFrame label={`Phone screen at ${step.time}: ${step.title}`}>
            <div className={`${styles.screen} ${styles[step.screen]}`} aria-live="polite">
              <div className={styles.bar}>
                <span className={styles.icon}>{chrome.icon}</span>
                <span className="stack"><span className={styles.appName}>{chrome.app}</span><span className={styles.sub}>{chrome.sub}</span></span>
              </div>
              <div className={styles.body}>
                <div className={styles.message}>
                  <p className={styles.heading}>{step.heading}</p>
                  {step.lines.map((l) => (
                    <div key={l.label} className={styles.line}><span>{l.label}</span><span className={`num ${toneClass(l.tone)}`}>{l.value}</span></div>
                  ))}
                </div>
                <p className={`${styles.note} ${toneClass(step.noteTone)}`}>{step.note}</p>
              </div>
              <div className={styles.footer}>
                <button type="button" className={styles.action} onClick={next}>{step.action}</button>
              </div>
            </div>
          </PhoneFrame>
          <div className={styles.pager}>
            <Button variant="quiet" onClick={prev}>Back</Button>
            <span className="num small muted">{index + 1} of {total}</span>
            <Button onClick={next}>Next</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
