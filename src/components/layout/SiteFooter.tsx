import { Logo } from '@/components/brand/Logo';
import { footerNav } from '@/data/routes';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.about}>
          <Logo size={40} />
          <p className="micro muted">
            Investing in markets carries risk, including loss of capital. COILBREAK™ 1Y (+8.72%) and 3Y (+76.84%, max fall −10.07%) figures come from
            Nifty 500 daily backtests with a 6% LiquidBees sweep. APEX Best Shadow figures come from replays of 114–129 sessions. Multi-asset figures
            apply haircuts of 45%, 32% and 26% a year on the APEX, index and MCX sleeves. None of this guarantees future returns.
          </p>
          <p className="micro muted">Isomorph Quant Labs, {new Date().getFullYear()}</p>
        </div>
        <nav aria-label="Footer" className={styles.nav}>
          {footerNav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
