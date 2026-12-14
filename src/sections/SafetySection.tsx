import { Icon } from '@/components/ui/Icon';
import styles from './SafetySection.module.css';

const promises = [
  { icon: 'lock', title: 'We never hold your money', body: "Funds sit in your own broker account. We can place trades, but we can't withdraw or transfer anything." },
  { icon: 'limit', title: 'Daily loss limit of 2%', body: "If your account is down 2% in a day, trading stops until tomorrow. On ₹1 Lakh, that's ₹2,000 at most." },
  { icon: 'moon', title: 'Nothing on margin overnight', body: 'Every intraday trade is closed by 15:20. The ₹1 Lakh plan uses cash stocks only, with no futures or options.' },
  { icon: 'shield', title: 'Built to exchange rules', body: "Orders go through your broker's approved route, tagged with an exchange algo ID (NSE/INSP/77559). You don't need a server or a static IP." },
] as const;

/** Navy band of the four safety promises. Sits directly above the Fair fills section. */
export function SafetySection() {
  return (
    <section id="safety" aria-labelledby="safety-title" className="band--navy">
      <div className={`container ${styles.wrap}`}>
        <h2 id="safety-title" className="title-md">Your money stays in your name</h2>
        <ul className={styles.list}>
          {promises.map((p) => (
            <li key={p.title} className={styles.item}>
              <Icon name={p.icon} size={26} style={{ color: 'var(--gold-500)' }} />
              <div className={styles.itemTitle}>{p.title}</div>
              <div className={styles.itemBody}>{p.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
