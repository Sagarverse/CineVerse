'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { projects } from '@/data/mock';

export default function InvestPage() {
  const [filter, setFilter] = useState('all');

  const investableProjects = filter === 'all'
    ? projects
    : projects.filter(p => {
        if (filter === 'funding') return p.raised < p.budget;
        if (filter === 'funded') return p.raised >= p.budget;
        return p.genre.some(g => g.toLowerCase().includes(filter.toLowerCase()));
      });

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div className="container">
          <span className="section-label">Pillar 4</span>
          <h1 className="section-title">Investment Engine</h1>
          <p className="section-subtitle">
            Back the stories you believe in. Micro-invest from ₹500 and earn proportional revenue share from YouTube, OTT, festivals, and merchandise.
          </p>

          <div className={styles.headerStats}>
            <div className={styles.headerStat}>
              <span className={styles.headerStatValue}>₹12.4Cr</span>
              <span className={styles.headerStatLabel}>Total Invested</span>
            </div>
            <div className={styles.headerStat}>
              <span className={styles.headerStatValue}>847</span>
              <span className={styles.headerStatLabel}>Projects Funded</span>
            </div>
            <div className={styles.headerStat}>
              <span className={styles.headerStatValue}>23%</span>
              <span className={styles.headerStatLabel}>Avg ROI</span>
            </div>
            <div className={styles.headerStat}>
              <span className={styles.headerStatValue}>100%</span>
              <span className={styles.headerStatLabel}>Transparent</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.filters}>
            {['all', 'funding', 'funded', 'drama', 'sci-fi', 'horror', 'documentary'].map(f => (
              <button
                key={f}
                className={`tag ${filter === f ? 'tag-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All Projects' : f === 'funding' ? '🟢 Open for Funding' : f === 'funded' ? '✅ Fully Funded' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className={styles.projectGrid}>
            {investableProjects.map((project) => {
              const percent = Math.round((project.raised / project.budget) * 100);
              const isFunded = percent >= 100;

              return (
                <Link key={project.id} href={`/invest/${project.id}`} className={styles.investCard}>
                  <div className={styles.cardPoster} style={{ background: project.posterGradient }}>
                    <div className={styles.cardPosterOverlay}>
                      <span className={styles.cardPosterTitle}>{project.title}</span>
                    </div>
                    {isFunded && <div className={styles.fundedBadge}>✅ Funded</div>}
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.cardGenres}>
                      {project.genre.map(g => <span key={g} className="tag">{g}</span>)}
                    </div>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <p className={styles.cardTagline}>{project.tagline}</p>

                    {/* Funding Ring */}
                    <div className={styles.fundingSection}>
                      <div className={styles.fundingRing}>
                        <svg viewBox="0 0 80 80" className={styles.fundingRingSvg}>
                          <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                          <circle
                            cx="40" cy="40" r="34" fill="none"
                            stroke={isFunded ? '#4ecdc4' : '#f5a623'}
                            strokeWidth="6"
                            strokeDasharray={`${(percent / 100) * 213.6} 213.6`}
                            strokeDashoffset="0"
                            strokeLinecap="round"
                            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                          />
                        </svg>
                        <span className={styles.fundingPercent}>{Math.min(percent, 100)}%</span>
                      </div>
                      <div className={styles.fundingInfo}>
                        <div className={styles.fundingAmount}>
                          <span className={styles.fundingRaised}>₹{(project.raised / 100000).toFixed(1)}L</span>
                          <span className={styles.fundingOf}>of ₹{(project.budget / 100000).toFixed(0)}L</span>
                        </div>
                        <div className={styles.fundingDetails}>
                          <span>{project.investors} investors</span>
                          {project.daysLeft > 0 && <span>· {project.daysLeft} days left</span>}
                        </div>
                      </div>
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.cardTeam}>
                        {project.team.slice(0, 3).map((m, i) => (
                          <div key={i} className="avatar avatar-sm" style={{ marginLeft: i > 0 ? '-8px' : 0, zIndex: 3 - i }}>
                            {m.avatar}
                          </div>
                        ))}
                      </div>
                      <span className={styles.cardMinInvest}>Min ₹500</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
