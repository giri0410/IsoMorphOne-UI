import type { ReactNode } from 'react';
import styles from './SectionHeading.module.css';

interface Props {
  title: ReactNode;
  lead?: ReactNode;
  kicker?: ReactNode;
  action?: ReactNode;
  level?: 1 | 2;
  size?: 'xl' | 'lg' | 'md';
  id?: string;
}

/** Title + optional lead paragraph, with an optional action aligned to the right. */
export function SectionHeading({ title, lead, kicker, action, level = 2, size = 'md', id }: Props) {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <div className={styles.wrap}>
      <div className={styles.text}>
        {kicker && <p className="kicker">{kicker}</p>}
        <H id={id} className={`title-${size}`}>{title}</H>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
