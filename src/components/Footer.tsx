import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Film Strip Divider */}
      <div className={styles.filmStrip}>
        <div className={styles.sprocketRow}>
          {Array.from({ length: 40 }, (_, i) => (
            <div key={i} className={styles.sprocket} />
          ))}
        </div>
        <div className={styles.stripContent}>
          <div className={styles.marquee}>
            <span>ಸಿನೆವರ್ಸ್ ✦ CineVerse ✦ ಸ್ವತಂತ್ರ ಸಿನಿಮಾ ✦ Independent Cinema ✦ ಚಂದನವನ ✦ Sandalwood ✦ ಸೃಜನಶೀಲ ಆರ್ಥಿಕತೆ ✦ Creative Economy ✦&nbsp;</span>
            <span>ಸಿನೆವರ್ಸ್ ✦ CineVerse ✦ ಸ್ವತಂತ್ರ ಸಿನಿಮಾ ✦ Independent Cinema ✦ ಚಂದನವನ ✦ Sandalwood ✦ ಸೃಜನಶೀಲ ಆರ್ಥಿಕತೆ ✦ Creative Economy ✦&nbsp;</span>
          </div>
        </div>
        <div className={styles.sprocketRow}>
          {Array.from({ length: 40 }, (_, i) => (
            <div key={i} className={styles.sprocket} />
          ))}
        </div>
      </div>

      {/* End Credits Section */}
      <div className={styles.credits}>
        <div className="container">
          <div className={styles.creditsLayout}>
            {/* Brand Column — Styled as "Produced By" */}
            <div className={styles.brandCol}>
              <div className={styles.creditLabel}>ನಿರ್ಮಾಣ — PRODUCED BY</div>
              <Link href="/" className={styles.brandLogo}>
                <span className={styles.brandName}>CineVerse</span>
                <span className={styles.brandKn}>ಸಿನೆವರ್ಸ್</span>
              </Link>
              <p className={styles.brandDesc}>
                ಸ್ವತಂತ್ರ ಸಿನಿಮಾಕ್ಕಾಗಿ ಮುಕ್ತ ಸೃಜನಶೀಲ ಆರ್ಥಿಕತೆ
              </p>
              <p className={styles.brandDescEn}>
                The open creative economy for independent cinema. Where every storyteller becomes a stakeholder.
              </p>
              <div className={styles.newsletter}>
                <input type="email" placeholder="ನಿಮ್ಮ ಇಮೇಲ್ — your email" className={styles.emailInput} />
                <button className="btn btn-primary btn-sm">ಸೇರಿ</button>
              </div>
            </div>

            {/* Credits Columns — Styled as film credits */}
            <div className={styles.creditCol}>
              <div className={styles.creditLabel}>ವೇದಿಕೆ — PLATFORM</div>
              <Link href="/community" className={styles.creditLink}>ಸಮುದಾಯ <span>Community</span></Link>
              <Link href="/studio" className={styles.creditLink}>ಸ್ಟುಡಿಯೋ <span>Creation Studio</span></Link>
              <Link href="/talent" className={styles.creditLink}>ಪ್ರತಿಭಾ ಮಾರುಕಟ್ಟೆ <span>Talent Marketplace</span></Link>
              <Link href="/invest" className={styles.creditLink}>ಹೂಡಿಕೆ ಯಂತ್ರ <span>Investment Engine</span></Link>
              <Link href="/distribution" className={styles.creditLink}>ವಿತರಣೆ <span>Distribution</span></Link>
            </div>

            <div className={styles.creditCol}>
              <div className={styles.creditLabel}>ಸಂಪನ್ಮೂಲ — RESOURCES</div>
              <Link href="/studio" className={styles.creditLink}>ಆಸ್ತಿ ಗ್ರಂಥಾಲಯ <span>Asset Library</span></Link>
              <Link href="/#how-it-works" className={styles.creditLink}>ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ <span>How It Works</span></Link>
              <Link href="/invest" className={styles.creditLink}>ಹೂಡಿಕೆದಾರರಿಗೆ <span>For Investors</span></Link>
              <Link href="/studio" className={styles.creditLink}>ಚಲನಚಿತ್ರ ನಿರ್ಮಾಪಕರಿಗೆ <span>For Filmmakers</span></Link>
            </div>

            <div className={styles.creditCol}>
              <div className={styles.creditLabel}>ಸಂಸ್ಥೆ — COMPANY</div>
              <Link href="#" className={styles.creditLink}>ನಮ್ಮ ಬಗ್ಗೆ <span>About Us</span></Link>
              <Link href="#" className={styles.creditLink}>ಬ್ಲಾಗ್ <span>Blog</span></Link>
              <Link href="#" className={styles.creditLink}>ವೃತ್ತಿ <span>Careers</span></Link>
              <Link href="#" className={styles.creditLink}>ಸಂಪರ್ಕಿಸಿ <span>Contact</span></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar — "A CineVerse Production" */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <div className={styles.production}>
              <div className={styles.productionLine}>A</div>
              <div className={styles.productionBrand}>ಸಿನೆವರ್ಸ್ — CineVerse</div>
              <div className={styles.productionLine}>Production</div>
              <div className={styles.productionYear}>© MMXXVI</div>
            </div>
            <div className={styles.bottomLinks}>
              <span className={styles.bottomLink}>ನಿಯಮಗಳು Terms</span>
              <span className={styles.bottomSep}>·</span>
              <span className={styles.bottomLink}>ಗೌಪ್ಯತೆ Privacy</span>
              <span className={styles.bottomSep}>·</span>
              <span className={styles.bottomLink}>ಹೂಡಿಕೆ ನಿರಾಕರಣೆ Investment Disclaimer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
