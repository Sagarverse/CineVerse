'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { projects, platformStats } from '@/data/mock';

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return;
    let start: number;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);
  return { count, ref };
}

const pillars = [
  { kn: 'ಸಮುದಾಯ', en: 'Community', desc: 'Genre & role-based groups. Share WIPs, pitch ideas, discover collaborators.', descKn: 'ಪ್ರಕಾರ ಮತ್ತು ಪಾತ್ರ-ಆಧಾರಿತ ಗುಂಪುಗಳು', link: '/community', num: 'I' },
  { kn: 'ಸೃಷ್ಟಿ ಸ್ಟುಡಿಯೋ', en: 'Creation Studio', desc: 'Script rooms, media vaults, asset libraries, and Kanban boards.', descKn: 'ಸ್ಕ್ರಿಪ್ಟ್ ಕೊಠಡಿಗಳು, ಮಾಧ್ಯಮ ಭಂಡಾರಗಳು', link: '/studio', num: 'II' },
  { kn: 'ಪ್ರತಿಭಾ ಮಾರುಕಟ್ಟೆ', en: 'Talent Marketplace', desc: 'Paid & equity roles across all filmmaking disciplines.', descKn: 'ಎಲ್ಲಾ ಚಲನಚಿತ್ರ ನಿರ್ಮಾಣ ವಿಭಾಗಗಳಲ್ಲಿ ಪಾತ್ರಗಳು', link: '/talent', num: 'III' },
  { kn: 'ಹೂಡಿಕೆ ಯಂತ್ರ', en: 'Investment Engine', desc: 'Micro-invest ₹500+ and earn proportional revenue share.', descKn: 'ಸೂಕ್ಷ್ಮ-ಹೂಡಿಕೆ ₹500+ ಮತ್ತು ಆದಾಯ ಪಾಲು', link: '/invest', num: 'IV' },
  { kn: 'ವಿತರಣೆ', en: 'Distribution', desc: 'YouTube, OTT, festivals & CineVerse native screening room.', descKn: 'YouTube, OTT, ಉತ್ಸವಗಳು ಮತ್ತು ಸ್ಕ್ರೀನಿಂಗ್', link: '/distribution', num: 'V' },
];

const testimonials = [
  { quote: 'CineVerse ನನಗೆ ಕೇರಳದಲ್ಲಿ ಸಂಗೀತಗಾರ, ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸಂಪಾದಕ, ಮತ್ತು 342 ಹೂಡಿಕೆದಾರರನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡಿತು.', quoteEn: 'CineVerse helped me find a composer in Kerala, an editor in Bangalore, and 342 investors who believed in a lighthouse story.', name: 'Priya Sharma', role: 'ನಿರ್ದೇಶಕಿ — Director', avatar: 'PS' },
  { quote: 'ನಾನು ಕಳೆದ ವರ್ಷ CineVerse ಮೂಲಕ ನನ್ನ ಚಲನಚಿತ್ರಕ್ಕೆ ಹಣಕಾಸು ಒದಗಿಸಿದೆ.', quoteEn: 'I funded my film through CineVerse last year.', name: 'Aditi V', role: 'ಬರಹಗಾರ್ತಿ — Writer', avatar: 'AV' }
];

export default function Home() {
  const s1 = useCountUp(platformStats.projectsFunded);
  const s2 = useCountUp(23400);
  const s3 = useCountUp(1245);
  const s4 = useCountUp(platformStats.filmsDistributed);
  const [activeTesti, setActiveTesti] = useState(0);
  const pillarsVis = useInView();
  const osVis = useInView();

  useEffect(() => {
    const t = setInterval(() => setActiveTesti(p => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={styles.page}>
      {/* ===== LETTERBOX HERO ===== */}
      <section className={styles.hero}>
        {/* Cinematic black bars */}
        <div className={styles.letterboxTop} />
        <div className={styles.letterboxBottom} />

        {/* Projector beam effect */}
        <div className={styles.projectorBeam} />
        <div className={styles.projectorDust} />

        {/* Vignette */}
        <div className={styles.vignette} />

        <div className={styles.heroContent}>
          {/* Clapperboard-style label */}
          <div className={styles.clapLabel}>
            <div className={styles.clapStripes}>
              <span /><span /><span /><span /><span />
            </div>
            <div className={styles.clapText}>
              <span className={styles.clapScene}>SCENE 01</span>
              <span className={styles.clapTake}>TAKE 1</span>
              <span className={styles.clapDate}>24.06.2026</span>
            </div>
          </div>

          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleKn}>ಪ್ರತಿ ಕಥೆಗೂ</span>
            <span className={styles.heroTitleMain}>Every Story</span>
            <span className={styles.heroTitleMain}>Deserves Its</span>
            <span className={styles.heroTitleAccent}>Universe</span>
            <span className={styles.heroTitleKn2}>ತನ್ನದೇ ಬ್ರಹ್ಮಾಂಡ ಅರ್ಹವಾಗಿದೆ</span>
          </h1>

          <p className={styles.heroSub}>
            <span className={styles.heroSubKn}>ಚಲನಚಿತ್ರ ನಿರ್ಮಾಪಕರು, ಕಲಾವಿದರು, ಹೂಡಿಕೆದಾರರು, ಮತ್ತು ಅಭಿಮಾನಿಗಳು — ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ</span>
            Filmmakers, artists, investors, and fans building independent cinema together. Every contributor becomes a stakeholder.
          </p>

          <div className={styles.heroCtas}>
            <Link href="/studio" className="btn btn-primary btn-lg">
              ಅನ್ವೇಷಿಸಿ — Explore Projects
            </Link>
            <Link href="/talent" className="btn btn-secondary btn-lg">
              ಸೃಷ್ಟಿಸಿ — Start Creating
            </Link>
          </div>

          <div className={styles.heroProof}>
            <div className={styles.heroAvatars}>
              {['PS', 'AM', 'KN', 'RK', 'ZK'].map((a, i) => (
                <div key={i} className="avatar" style={{ marginLeft: i > 0 ? '-10px' : 0, zIndex: 5 - i, borderColor: 'var(--film-dark)' }}>{a}</div>
              ))}
            </div>
            <span className={styles.heroProofText}>
              <strong>23,400+</strong> ಸೃಷ್ಟಿಕರ್ತರು — creators on CineVerse
            </span>
          </div>
        </div>


        {/* Reel decoration */}
        <div className={styles.reelDecor}>
          <svg viewBox="0 0 200 200" className={styles.reelSvg}>
            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(232,179,65,0.08)" strokeWidth="2" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(232,179,65,0.05)" strokeWidth="1" />
            <circle cx="100" cy="100" r="30" fill="none" stroke="rgba(232,179,65,0.1)" strokeWidth="2" />
            <circle cx="100" cy="100" r="8" fill="rgba(232,179,65,0.15)" />
            <line x1="100" y1="10" x2="100" y2="30" stroke="rgba(232,179,65,0.06)" strokeWidth="1" />
            <line x1="100" y1="170" x2="100" y2="190" stroke="rgba(232,179,65,0.06)" strokeWidth="1" />
            <line x1="10" y1="100" x2="30" y2="100" stroke="rgba(232,179,65,0.06)" strokeWidth="1" />
            <line x1="170" y1="100" x2="190" y2="100" stroke="rgba(232,179,65,0.06)" strokeWidth="1" />
          </svg>
        </div>
      </section>

      {/* ===== STATS — CLAPPERBOARD STYLE ===== */}
      <section className={styles.statsSection}>
        <div className={styles.statsStrip}>
          <div className={styles.statsStripTop}>
            {Array.from({ length: 50 }, (_, i) => <span key={i} className={i % 2 === 0 ? styles.stripeBlack : styles.stripeGold} />)}
          </div>
          <div className="container">
            <div className={styles.statsGrid}>
              <div className={styles.statBlock} ref={s1.ref}>
                <span className={styles.statValue}>{s1.count}+</span>
                <span className={styles.statLabelKn}>ಯೋಜನೆಗಳು</span>
                <span className={styles.statLabel}>Projects Funded</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statBlock} ref={s2.ref}>
                <span className={styles.statValue}>{(s2.count / 1000).toFixed(1)}K</span>
                <span className={styles.statLabelKn}>ಕೊಡುಗೆದಾರರು</span>
                <span className={styles.statLabel}>Contributors</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statBlock} ref={s3.ref}>
                <span className={styles.statValue}>₹{(s3.count / 100).toFixed(1)}Cr</span>
                <span className={styles.statLabelKn}>ಒಟ್ಟು ಹೂಡಿಕೆ</span>
                <span className={styles.statLabel}>Total Invested</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statBlock} ref={s4.ref}>
                <span className={styles.statValue}>{s4.count}</span>
                <span className={styles.statLabelKn}>ಚಿತ್ರಗಳು</span>
                <span className={styles.statLabel}>Films Released</span>
              </div>
            </div>
          </div>
          <div className={styles.statsStripBottom}>
            {Array.from({ length: 50 }, (_, i) => <span key={i} className={i % 2 === 0 ? styles.stripeBlack : styles.stripeGold} />)}
          </div>
        </div>
      </section>

      {/* ===== 5 PILLARS — SCREENPLAY FORMAT ===== */}
      <section className={styles.pillarsSection} ref={pillarsVis.ref} id="pillars">
        <div className="container">
          <div className={styles.screenplayHeader}>
            <span className={styles.screenplaySlug}>INT. CINEVERSE HEADQUARTERS — THE FIVE PILLARS — DAY</span>
            <p className={styles.screenplayAction}>
              ಐದು ಸ್ತಂಭಗಳು — The platform reveals itself through five interconnected layers. Each pillar supports the others, creating a complete ecosystem for independent cinema.
            </p>
          </div>

          <div className={styles.pillarsStack}>
            {pillars.map((p, i) => (
              <Link key={i} href={p.link} className={`${styles.pillarRow} ${pillarsVis.inView ? styles.animate : ''}`} style={{ animationDelay: `${i * 0.12}s` }}>
                <div className={styles.pillarNum}>
                  <span className={styles.pillarRoman}>{p.num}</span>
                </div>
                <div className={styles.pillarContent}>
                  <div className={styles.pillarTitles}>
                    <h3 className={styles.pillarKn}>{p.kn}</h3>
                    <h4 className={styles.pillarEn}>{p.en}</h4>
                  </div>
                  <p className={styles.pillarDescKn}>{p.descKn}</p>
                  <p className={styles.pillarDesc}>{p.desc}</p>
                </div>
                <div className={styles.pillarArrow}>→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS — THEATER WALL ===== */}
      <section className={styles.projectsSection}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <span className="section-label">ವೈಶಿಷ್ಟ್ಯ ಯೋಜನೆಗಳು — FEATURED PROJECTS</span>
              <h2 className="section-title">ಈಗ ನಿರ್ಮಾಣವಾಗುತ್ತಿರುವ ಕಥೆಗಳು</h2>
              <p className={styles.sectionSubEn}>Stories being built right now</p>
            </div>
            <Link href="/invest" className="btn btn-secondary">ಎಲ್ಲಾ ನೋಡಿ — View All →</Link>
          </div>

          <div className={styles.posterWall}>
            {projects.slice(0, 4).map((project) => {
              const pct = Math.round((project.raised / project.budget) * 100);
              return (
                <Link key={project.id} href={`/invest/${project.id}`} className={styles.posterFrame}>
                  <div className={styles.poster} style={{ background: project.posterGradient }}>
                    <div className={styles.posterOverlay}>
                      <div className={styles.posterTop}>
                        <span className={`badge ${project.status === 'shooting' ? 'badge-success' : project.status === 'post-production' ? 'badge-info' : 'badge-warning'}`}>
                          {project.status.replace('-', ' ')}
                        </span>
                      </div>
                      <div className={styles.posterBottom}>
                        <h3 className={styles.posterTitle}>{project.title}</h3>
                        <p className={styles.posterDirector}>Dir. {project.director.name}</p>
                      </div>
                    </div>
                  </div>
                  <div className={styles.posterInfo}>
                    <p className={styles.posterTagline}>{project.tagline}</p>
                    <div className={styles.posterGenres}>
                      {project.genre.map(g => <span key={g} className="tag">{g}</span>)}
                    </div>
                    <div className={styles.posterFunding}>
                      <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${Math.min(pct, 100)}%` }} />
                      </div>
                      <div className={styles.posterFundRow}>
                        <span>₹{(project.raised / 100000).toFixed(1)}L / ₹{(project.budget / 100000).toFixed(0)}L</span>
                        <span className={styles.posterPct}>{pct}%</span>
                      </div>
                    </div>
                    <div className={styles.posterFooter}>
                      <div className={styles.posterAvatars}>
                        {project.team.slice(0, 3).map((m, i) => (
                          <div key={i} className="avatar avatar-sm" style={{ marginLeft: i > 0 ? '-8px' : 0, zIndex: 3 - i, borderColor: 'var(--film-card)' }}>{m.avatar}</div>
                        ))}
                      </div>
                      <span className={styles.posterInvestors}>{project.investors} ಹೂಡಿಕೆದಾರರು</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== OPEN SOURCE — THE BIG IDEA ===== */}
      <section className={styles.osSection} ref={osVis.ref}>
        <div className="container">
          <div className={styles.osCard}>
            <div className={styles.osGlow} />
            <div className={styles.osContent}>
              <span className="section-label">ಸಿನೆವರ್ಸ್ ವ್ಯತ್ಯಾಸ — THE CINEVERSE DIFFERENCE</span>
              <h2 className={styles.osTitle}>
                <span className={styles.osTitleKn}>ಮುಕ್ತ-ಮೂಲ ಚಲನಚಿತ್ರ ನಿರ್ಮಾಣ</span>
                Open-Source Filmmaking
              </h2>
              <p className={styles.osDesc}>
                GitHub ನ ಮುಕ್ತ-ಮೂಲ ಸಂಸ್ಕೃತಿಯಿಂದ ಪ್ರೇರಿತ — any project can be listed as <em>&ldquo;open for contributions.&rdquo;</em> A composer walks in and scores a film they love. A colorist grades it. An artist designs the poster.
              </p>
              <p className={styles.osDesc}>
                ಪ್ರತಿ ಕೊಡುಗೆಯನ್ನು ಪಾರದರ್ಶಕ ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ. When the film earns revenue — <strong>every contributor gets paid automatically, proportionally, transparently</strong>.
              </p>
              <div className={styles.osHighlights}>
                <div className={styles.osHighlight}>
                  <span className={styles.osHighlightValue}>100%</span>
                  <span className={styles.osHighlightKn}>ಪಾರದರ್ಶಕ</span>
                  <span className={styles.osHighlightLabel}>Transparent Splits</span>
                </div>
                <div className={styles.osHighlight}>
                  <span className={styles.osHighlightValue}>ಸ್ವಯಂ</span>
                  <span className={styles.osHighlightKn}>Auto</span>
                  <span className={styles.osHighlightLabel}>Revenue Payouts</span>
                </div>
                <div className={styles.osHighlight}>
                  <span className={styles.osHighlightValue}>ನ್ಯಾಯ</span>
                  <span className={styles.osHighlightKn}>Fair</span>
                  <span className={styles.osHighlightLabel}>Contributor Equity</span>
                </div>
              </div>
            </div>
            <div className={styles.osVisual}>
              <div className={styles.equityReel}>
                <svg viewBox="0 0 240 240" className={styles.equitySvg}>
                  <circle cx="120" cy="120" r="100" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="24" />
                  <circle cx="120" cy="120" r="100" fill="none" stroke="var(--projector-gold)" strokeWidth="24" strokeDasharray="157 471" strokeDashoffset="0" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                  <circle cx="120" cy="120" r="100" fill="none" stroke="var(--status-info)" strokeWidth="24" strokeDasharray="126 471" strokeDashoffset="-157" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                  <circle cx="120" cy="120" r="100" fill="none" stroke="var(--status-live)" strokeWidth="24" strokeDasharray="94 471" strokeDashoffset="-283" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                  <circle cx="120" cy="120" r="100" fill="none" stroke="#a55eea" strokeWidth="24" strokeDasharray="47 471" strokeDashoffset="-377" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                  <circle cx="120" cy="120" r="100" fill="none" stroke="var(--status-closed)" strokeWidth="24" strokeDasharray="38 471" strokeDashoffset="-424" strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
                  {/* Inner reel hole */}
                  <circle cx="120" cy="120" r="50" fill="var(--film-black)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <circle cx="120" cy="120" r="10" fill="rgba(232,179,65,0.2)" />
                </svg>
                <div className={styles.equityCenter}>
                  <span className={styles.equityCenterKn}>ಆದಾಯ ಹಂಚಿಕೆ</span>
                  <span className={styles.equityCenterEn}>Revenue Split</span>
                </div>
              </div>
              <div className={styles.equityLegend}>
                <div className={styles.legendRow}><span style={{ background: 'var(--projector-gold)' }} />ಸೃಷ್ಟಿಕರ್ತ Creator (25%)</div>
                <div className={styles.legendRow}><span style={{ background: 'var(--status-info)' }} />ಕೊಡುಗೆದಾರರು Contributors (20%)</div>
                <div className={styles.legendRow}><span style={{ background: 'var(--status-live)' }} />ಹೂಡಿಕೆದಾರರು Investors (35%)</div>
                <div className={styles.legendRow}><span style={{ background: '#a55eea' }} />ಮೀಸಲು Reserve (10%)</div>
                <div className={styles.legendRow}><span style={{ background: 'var(--status-closed)' }} />ವೇದಿಕೆ Platform (7%)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS — DIALOGUE FORMAT ===== */}
      <section className={styles.testiSection}>
        <div className="container-narrow">
          <div className={styles.testiHeader}>
            <span className={styles.screenplaySlug}>INT. STORIES BEHIND THE STORIES — CONTINUOUS</span>
          </div>

          <div className={styles.testiStage}>
            {testimonials.map((t, i) => (
              <div key={i} className={`${styles.testiCard} ${i === activeTesti ? styles.testiActive : ''}`}>
                <div className={styles.dialogue}>
                  <div className={styles.characterLine}>{t.name.toUpperCase()}</div>
                  <div className={styles.dialogueKn}>{t.quote}</div>
                  <div className={styles.dialogueEn}>{t.quoteEn}</div>
                </div>
                <div className={styles.testiAuthor}>
                  <div className="avatar avatar-lg">{t.avatar}</div>
                  <div>
                    <div className={styles.testiName}>{t.name}</div>
                    <div className={styles.testiRole}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.testiDots}>
            {testimonials.map((_, i) => (
              <button key={i} className={`${styles.testiDot} ${i === activeTesti ? styles.testiDotActive : ''}`} onClick={() => setActiveTesti(i)} aria-label={`Testimonial ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA — FINAL SCENE ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaBeam} />
            <span className={styles.screenplaySlug}>INT. YOUR STORY BEGINS — NOW</span>
            <h2 className={styles.ctaTitleKn}>ನಿಮ್ಮ ಬ್ರಹ್ಮಾಂಡವನ್ನು ನಿರ್ಮಿಸಲು ಸಿದ್ಧರಾಗಿದ್ದೀರಾ?</h2>
            <h2 className={styles.ctaTitle}>Ready to Build Your Universe?</h2>
            <p className={styles.ctaDesc}>
              ನೀವು ದೃಷ್ಟಿಕೋನವಿರುವ ಚಲನಚಿತ್ರ ನಿರ್ಮಾಪಕರಾಗಿರಲಿ, ಮಧುರವಾಗಿರುವ ಸಂಗೀತಗಾರರಾಗಿರಲಿ — CineVerse ಎಲ್ಲವೂ ಪ್ರಾರಂಭವಾಗುವ ಸ್ಥಳ.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/studio" className="btn btn-primary btn-lg">ನಿಮ್ಮ ಯೋಜನೆ ಪ್ರಾರಂಭಿಸಿ — Start Your Project</Link>
              <Link href="/invest" className="btn btn-secondary btn-lg">ಹೂಡಿಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ — Explore Investments</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
