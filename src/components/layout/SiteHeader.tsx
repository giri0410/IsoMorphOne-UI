import { useEffect, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { LinkButton } from '@/components/ui/Button';
import { anchors, mainNav } from '@/data/routes';
import { useActiveSection } from '@/lib/useActiveSection';
import styles from './SiteHeader.module.css';

const navIds = mainNav.map((n) => n.href.slice(1));

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navIds);

  // Close the mobile menu after a link is chosen or the viewport grows.
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    window.addEventListener('resize', close);
    return () => { window.removeEventListener('hashchange', close); window.removeEventListener('resize', close); };
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />
        <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="site-menu" className={`${styles.menu} ${open ? styles.open : ''}`}>
          <nav aria-label="Main" className={styles.nav}>
            {mainNav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isActive ? 'location' : undefined}
                  className={`${styles.link} ${isActive ? styles.active : ''}`}>
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className={styles.actions}>
            <LinkButton href={anchors.dailyCheckIn} variant="quiet" onClick={() => setOpen(false)}>Daily check-in</LinkButton>
            <LinkButton href={anchors.pricing} onClick={() => setOpen(false)}>Start with ₹1 Lakh</LinkButton>
          </div>
        </div>
      </div>
    </header>
  );
}
