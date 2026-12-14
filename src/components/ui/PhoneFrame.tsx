import type { ReactNode } from 'react';
import styles from './PhoneFrame.module.css';

/** Device outline for app-screen mockups. Deliberately no fake status bar. */
export function PhoneFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className={styles.frame} role="group" aria-label={label}>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}
