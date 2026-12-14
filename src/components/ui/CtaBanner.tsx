import type { ReactNode } from 'react';
import styles from './CtaBanner.module.css';

/** Navy closing banner with the brand growth line. */
export function CtaBanner({ title, body, actions }: { title: ReactNode; body?: ReactNode; actions: ReactNode }) {
  return (
    <div className={styles.banner}>
      <svg className={styles.line} width="420" height="200" viewBox="0 0 420 200" fill="none" aria-hidden="true">
        <path d="M0 190L110 120L160 140L420 10" stroke="var(--gold-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className={styles.text}>
        <h2 className="title-md">{title}</h2>
        {body && <p className={styles.body}>{body}</p>}
      </div>
      <div className={styles.actions}>{actions}</div>
    </div>
  );
}
