import { faq } from '@/data/faq';
import styles from './Faq.module.css';

export function Faq() {
  return (
    <section id="faq" className={`container ${styles.wrap}`}>
      <h2 className={`title-md ${styles.title}`}>Questions people ask first</h2>
      <div className={styles.list}>
        {faq.map((item, i) => (
          <details key={item.q} className={styles.item} open={i === 0}>
            <summary className={styles.q}>{item.q}</summary>
            <p className={styles.a}>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
