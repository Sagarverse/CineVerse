'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/community', label: 'ಸಮುದಾಯ', sublabel: 'Community' },
  { href: '/studio', label: 'ಸ್ಟುಡಿಯೋ', sublabel: 'Studio' },
  { href: '/talent', label: 'ಪ್ರತಿಭೆ', sublabel: 'Talent' },
  { href: '/invest', label: 'ಹೂಡಿಕೆ', sublabel: 'Invest' },
  { href: '/distribution', label: 'ವಿತರಣೆ', sublabel: 'Distribute' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        {/* Sprocket holes top */}
        <div className={styles.sprocketTrack}>
          {Array.from({ length: 30 }, (_, i) => (
            <div key={i} className={styles.sprocket} />
          ))}
        </div>

        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            <div className={styles.reelIcon}>
              <div className={styles.reelOuter}>
                <div className={styles.reelInner} />
                <div className={styles.reelSpoke} />
                <div className={`${styles.reelSpoke} ${styles.reelSpoke2}`} />
                <div className={`${styles.reelSpoke} ${styles.reelSpoke3}`} />
              </div>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoEn}>CineVerse</span>
              <span className={styles.logoKn}>ಸಿನೆವರ್ಸ್</span>
            </div>
          </Link>

          <div className={styles.navLinks}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
              return (
                <Link key={link.href} href={link.href} className={`${styles.navLink} ${isActive ? styles.active : ''}`}>
                  <span className={styles.linkKn}>{link.label}</span>
                  <span className={styles.linkEn}>{link.sublabel}</span>
                  {isActive && <div className={styles.activeDot} />}
                </Link>
              );
            })}
          </div>

          <div className={styles.actions}>
            <button className={`btn btn-ghost ${styles.signIn}`}>Sign In</button>
            <button className="btn btn-primary">
              <span>ಪ್ರಾರಂಭಿಸಿ</span>
              <span className={styles.btnSubtext}>Get Started</span>
            </button>
          </div>

          <button
            className={`${styles.burger} ${mobileOpen ? styles.burgerOpen : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Sprocket holes bottom */}
        <div className={styles.sprocketTrack}>
          {Array.from({ length: 30 }, (_, i) => (
            <div key={i} className={styles.sprocket} />
          ))}
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className={styles.mobileBackdrop} onClick={() => setMobileOpen(false)} />
      )}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ''}`}>
        <div className={styles.mobileContent}>
          <div className={styles.mobileHeader}>
            <span className={styles.mobileHeaderKn}>ಮೆನು</span>
            <span className={styles.mobileHeaderEn}>MENU</span>
          </div>
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.mobileLink} ${pathname === link.href ? styles.active : ''}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className={styles.mobileLinkNum}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <span className={styles.mobileLinkKn}>{link.label}</span>
                <span className={styles.mobileLinkEn}>{link.sublabel}</span>
              </div>
            </Link>
          ))}
          <div className={styles.mobileActions}>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }}>ಪ್ರಾರಂಭಿಸಿ — Get Started</button>
          </div>
        </div>
      </div>
    </>
  );
}
