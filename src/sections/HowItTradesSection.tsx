import { useEffect, useState } from 'react';
import { aiExample, keyFacts, sessions, strategyGroups } from '@/data/strategies';
import { anchors } from '@/data/routes';
import styles from './HowItTradesSection.module.css';

type Session = (typeof sessions)[number];

/** Current time in India, as minutes after midnight. */
function istMinutes(): number {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return get('hour') * 60 + get('minute');
}

/** Which session owns a moment of the day. Gaps between sessions belong to the next one. */
function sessionAt(min: number): Session['id'] {
  if (min >= 9 * 60 + 15 && min < 15 * 60 + 30) return 'nse';
  if (min >= 15 * 60 + 30 && min < 23 * 60 + 30) return 'mcx';
  return 'core';
}

function useIstClock(): number {
  const [now, setNow] = useState(istMinutes);
  useEffect(() => {
    const t = window.setInterval(() => setNow(istMinutes()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const HOUR_LABELS: [string, number, number][] = [['00:00', 120, 14], ['06:00', 226, 124], ['12:00', 120, 236], ['18:00', 14, 124]];

/** 24-hour dial. The active session's arc is gold and thicker; its name and hours sit in the centre. */
function SessionClock({ active, now }: { active: Session; now: number }) {
  const angle = (now / 1440) * 2 * Math.PI;
  const nx = 120 + 90 * Math.sin(angle);
  const ny = 120 - 90 * Math.cos(angle);
  return (
    <svg viewBox="0 0 240 240" className={styles.clock} role="img" aria-label={`24-hour clock. ${active.name}, ${active.hours}.`}>
      <circle cx="120" cy="120" r="90" stroke="var(--line-soft)" strokeWidth="18" fill="none" />
      {sessions.map((s) => {
        const on = s.id === active.id;
        return <path key={s.id} d={s.arc} fill="none" strokeLinecap="round"
          stroke={on ? 'var(--gold-600)' : 'var(--navy-200)'} strokeWidth={on ? 18 : 12} className={styles.arc} />;
      })}
      <g className="num" fontSize="10" fill="var(--navy-500)" textAnchor="middle">
        {HOUR_LABELS.map(([t, x, y]) => <text key={t} x={x} y={y}>{t}</text>)}
      </g>
      <circle cx={nx} cy={ny} r="7" fill="var(--white)" stroke="var(--navy-900)" strokeWidth="3" />
      <text x="120" y="114" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="600" fontSize="16" fill="var(--navy-900)">{active.name}</text>
      <text x="120" y="136" textAnchor="middle" className="num" fontSize="12" fill="var(--gold-700)">{active.hours}</text>
    </svg>
  );
}

function GrowthTick() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={styles.tick}>
      <path d="M4 14L8.5 9L11 11L16 5" stroke="var(--gold-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HowItTradesSection() {
  const now = useIstClock();
  const liveId = sessionAt(now);
  const [activeId, setActiveId] = useState<Session['id']>(liveId);
  const active = sessions.find((s) => s.id === activeId) ?? sessions[0];

  return (
    <section id="how-it-trades" aria-labelledby="how-title">
      <div className={`container ${styles.intro}`}>
        <h2 id="how-title" className={`title-lg ${styles.title}`}>One pool of money, working through three sessions a day.</h2>
        <p className="lead">Your capital moves between stocks in the day, commodities in the evening and long-term holdings overnight. Nothing bought with borrowed money is held overnight.</p>
      </div>

      <div className="band" aria-label="Key facts">
        <dl className={`container ${styles.facts}`}>
          {keyFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd className={`num ${f.tone === 'profit' ? 'profit' : ''}`}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`container ${styles.sessions}`}>
        <div className={styles.clockCol}>
          <SessionClock active={active} now={now} />
          <p className={styles.now}><span className={styles.nowDot} aria-hidden="true" />Now <span className="num">{hhmm(now)}</span> IST. Live: {sessions.find((s) => s.id === liveId)?.name}</p>
          <div role="tablist" aria-label="Trading sessions" className={styles.tabs}>
            {sessions.map((s) => {
              const on = s.id === active.id;
              return (
                <button key={s.id} type="button" role="tab" id={`tab-${s.id}`} aria-selected={on} aria-controls="session-panel"
                  className={`${styles.tab} ${on ? styles.tabOn : ''}`} onClick={() => setActiveId(s.id)}>
                  <span className="num">{s.time}</span> {s.short}{s.id === liveId && <span className={styles.liveTag}>Live</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div role="tabpanel" id="session-panel" aria-labelledby={`tab-${active.id}`} className={styles.panel}>
          <p className={styles.hours}>{active.hours}</p>
          <h3 className={styles.panelTitle}>{active.title}</h3>
          <p className={styles.panelBody}>{active.body}</p>
          <ul className={styles.points}>
            {active.points.map((p) => <li key={p}><GrowthTick /><span>{p}</span></li>)}
          </ul>
        </div>
      </div>

      <div className="band">
        <div className={`container ${styles.groupsWrap}`}>
          <div className={styles.groupsHead}>
            <h3 className="title-md">The four strategy groups</h3>
            <p className="lead">Each group has its own job, its own market hours and a hard limit on how much money it can handle before fills get worse.</p>
          </div>
          <div className={styles.groups}>
            {strategyGroups.map((g) => (
              <article key={g.id} className={styles.group}>
                <div className={styles.groupTop}>
                  <span className={`${styles.groupName} ${styles[g.tone]}`}>{g.group}</span>
                  <span className={`num ${styles.groupStat}`}>{g.stat}</span>
                </div>
                <h4 className={styles.groupTitle}>{g.name}</h4>
                <p className={styles.groupBody}>{g.detail}</p>
                <dl className={styles.meta}>
                  <div><dt>Available from </dt><dd className="num">{g.minCapital}{g.minNote ? ` (${g.minNote})` : ''}</dd></div>
                  <div><dt>Capacity </dt><dd className="num">{g.capacity}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className={`container ${styles.aiWrap}`}>
        <div className={styles.ai}>
          <div className={styles.aiText}>
            <h3 className={styles.aiTitle}>An AI that explains, not just decides</h3>
            <p>It reads exchange filings, trading volume and options positioning as they happen. When it enters, skips or changes an exit, it tells you why in about 15 words.</p>
          </div>
          <figure className={styles.quote}>
            <figcaption><span className="num">{aiExample.time}</span> <strong>{aiExample.title}</strong></figcaption>
            <blockquote>{aiExample.quote}</blockquote>
            <a href={anchors.livePod}>See the full signal feed</a>
          </figure>
        </div>
      </div>
    </section>
  );
}
