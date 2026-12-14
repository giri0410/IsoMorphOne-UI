import type { HTMLAttributes } from 'react';
import styles from './Card.module.css';

export type CardTone = 'white' | 'ivory' | 'gold' | 'navy' | 'navyRaised' | 'glass';

interface Props extends HTMLAttributes<HTMLElement> {
  tone?: CardTone;
  padding?: 'sm' | 'md' | 'lg';
  radius?: 'md' | 'lg' | 'xl';
  as?: 'div' | 'section' | 'article' | 'li' | 'aside';
  highlighted?: boolean;
}

/** Surface container. Use sparingly: not every block needs a card. */
export function Card({ tone = 'white', padding = 'md', radius = 'lg', as: Tag = 'div', highlighted, className = '', ...rest }: Props) {
  return <Tag className={[styles.card, styles[tone], styles[`p-${padding}`], styles[`r-${radius}`], highlighted ? styles.highlighted : '', className].join(' ')} {...rest} />;
}
