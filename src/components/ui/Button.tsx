import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'gold' | 'outline' | 'outlineOnDark' | 'quiet' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface StyleProps { variant?: ButtonVariant; size?: ButtonSize; block?: boolean; }

function cls({ variant = 'primary', size = 'md', block }: StyleProps, extra = '') {
  return [styles.button, styles[variant], styles[size], block ? styles.block : '', extra].join(' ');
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleProps;

/** An action on the page (toggle, submit, run). */
export function Button({ variant, size, block, className = '', type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={cls({ variant, size, block }, className)} {...rest} />;
}

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & StyleProps & { href: string };

/** Navigation styled as a button, e.g. href="#pricing". */
export function LinkButton({ variant, size, block, className = '', ...rest }: LinkButtonProps) {
  return <a className={cls({ variant, size, block }, className)} {...rest} />;
}
