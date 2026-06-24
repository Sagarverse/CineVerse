'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';
import { projects } from '@/data/mock';

export default function InvestDetailPage() {
  const params = useParams();
  const project = projects.find(p => p.id === params.id) || projects[0];
  const percent = Math.round((project.raised / project.budget) * 100);
  const [investAmount, setInvestAmount] = useState(5000);
  const [showModal, setShowModal] = useState(false);

  const investorShare = (investAmount / project.budget) * 100;

  const amounts = [500, 1000, 5000, 10000, 25000, 50000];

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} style={{ background: project.posterGradient }}>
        <div className={styles.heroOverlay}>
          <div className="container">
            <Link href="/invest" className={styles.backLink}>← Back to Projects</Link>
            <div className={styles.heroContent}>
              <div className={styles.heroInfo}>
                <div className={styles.heroGenres}>
                  {project.genre.map(g => <span key={g} className="badge badge-neutral">{g}</span>)}
                </div>
                <h1 className={styles.heroTitle}>{project.title}</h1>
                <p className={styles.heroTagline}>{project.tagline}</p>
                <div className={styles.heroMeta}>
                  <span>Dir. {project.director.name}</span>
                  <span>·</span>
                  <span className={`badge ${
                    project.status === 'shooting' ? 'badge-success' :
                    project.status === 'post-production' ? 'badge-info' :
                    'badge-warning'
                  }`}>{project.status.replace('-', ' ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.content}>
        <div className="container">
          <div className={styles.layout}>
            {/* Left Column — Project Info */}
            <div className={styles.mainCol}>
              {/* Synopsis */}
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Synopsis</h2>
                <p className={styles.synopsis}>{project.synopsis}</p>
              </div>

              {/* Team */}
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Team</h2>
                <div className={styles.teamGrid}>
                  {project.team.map((member, i) => (
                    <div key={i} className={styles.teamMember}>
                      <div className="avatar">{member.avatar}</div>
                      <div>
                        <div className={styles.teamName}>{member.name}</div>
                        <div className={styles.teamRole}>{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Split Ledger */}
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>💎 Revenue Split Ledger</h2>
                <p className={styles.sectionDesc}>Every rupee of revenue is split transparently. Here&apos;s exactly how earnings are divided.</p>

                <div className={styles.ledger}>
                  <div className={styles.ledgerHeader}>
                    <span>Stakeholder</span>
                    <span>Role</span>
                    <span>Contribution</span>
                    <span>Equity</span>
                  </div>
                  {project.equity.map((entry, i) => (
                    <div key={i} className={styles.ledgerRow}>
                      <span className={styles.ledgerName}>
                        <span className={styles.ledgerDot} style={{
                          background: entry.type === 'creator' ? '#f5a623' :
                            entry.type === 'contributor' ? '#6c9fff' :
                            entry.type === 'investor' ? '#00b894' :
                            '#a55eea'
                        }} />
                        {entry.name}
                      </span>
                      <span className={styles.ledgerRole}>{entry.role}</span>
                      <span className={styles.ledgerContrib}>{entry.contribution}</span>
                      <span className={styles.ledgerEquity}>{entry.equityPercent}%</span>
                    </div>
                  ))}
                </div>

                <div className={styles.ledgerVisual}>
                  <div className={styles.ledgerBar}>
                    {project.equity.map((entry, i) => (
                      <div
                        key={i}
                        className={styles.ledgerSegment}
                        style={{
                          width: `${entry.equityPercent}%`,
                          background: i === 0 ? '#f5a623' :
                            i === 1 ? '#6c9fff' :
                            i === 2 ? '#00b894' :
                            i === 3 ? '#a55eea' :
                            i === 4 ? '#4ecdc4' :
                            i === 5 ? '#ff6b6b' :
                            '#fdcb6e',
                        }}
                        title={`${entry.name}: ${entry.equityPercent}%`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column — Investment Widget */}
            <aside className={styles.investCol}>
              <div className={styles.investCard}>
                {/* Funding Progress */}
                <div className={styles.fundingProgress}>
                  <div className={styles.fundingRing}>
                    <svg viewBox="0 0 120 120" className={styles.fundingRingSvg}>
                      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                      <circle
                        cx="60" cy="60" r="52" fill="none"
                        stroke={percent >= 100 ? '#4ecdc4' : '#f5a623'}
                        strokeWidth="8"
                        strokeDasharray={`${(Math.min(percent, 100) / 100) * 326.7} 326.7`}
                        strokeLinecap="round"
                        style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                      />
                    </svg>
                    <div className={styles.fundingCenter}>
                      <span className={styles.fundingPercentText}>{Math.min(percent, 100)}%</span>
                      <span className={styles.fundingLabel}>funded</span>
                    </div>
                  </div>
                  <div className={styles.fundingStats}>
                    <div className={styles.fundingStat}>
                      <span className={styles.fundingStatValue}>₹{(project.raised / 100000).toFixed(1)}L</span>
                      <span className={styles.fundingStatLabel}>raised of ₹{(project.budget / 100000).toFixed(0)}L</span>
                    </div>
                    <div className={styles.fundingStatRow}>
                      <div className={styles.fundingStat}>
                        <span className={styles.fundingStatValue}>{project.investors}</span>
                        <span className={styles.fundingStatLabel}>investors</span>
                      </div>
                      <div className={styles.fundingStat}>
                        <span className={styles.fundingStatValue}>{project.daysLeft > 0 ? project.daysLeft : '—'}</span>
                        <span className={styles.fundingStatLabel}>days left</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.investDivider} />

                {/* Investment Amount */}
                <div className={styles.investSection}>
                  <h3 className={styles.investTitle}>Invest in this Film</h3>
                  <p className={styles.investDesc}>Min ₹500 · Max ₹50,000</p>

                  <div className={styles.amountGrid}>
                    {amounts.map(a => (
                      <button
                        key={a}
                        className={`${styles.amountBtn} ${investAmount === a ? styles.amountBtnActive : ''}`}
                        onClick={() => setInvestAmount(a)}
                      >
                        ₹{a >= 1000 ? `${a / 1000}K` : a}
                      </button>
                    ))}
                  </div>

                  <div className={styles.projectedReturn}>
                    <div className={styles.projectedLabel}>Your projected share</div>
                    <div className={styles.projectedValue}>{investorShare.toFixed(3)}% of revenue</div>
                    <div className={styles.projectedNote}>
                      Based on ₹{investAmount.toLocaleString()} investment in a ₹{(project.budget / 100000).toFixed(0)}L project
                    </div>
                  </div>

                  <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setShowModal(true)}>
                    Invest ₹{investAmount.toLocaleString()} →
                  </button>

                  <p className={styles.disclaimer}>
                    Investment involves risk. Returns depend on project revenue. Read our investment disclaimer.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Investment Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirm Investment</h3>
              <button onClick={() => setShowModal(false)} style={{ fontSize: '1.5rem', opacity: 0.5 }}>×</button>
            </div>
            <div className="modal-body">
              <div className={styles.modalProject}>
                <div className={styles.modalPoster} style={{ background: project.posterGradient }} />
                <div>
                  <div className={styles.modalProjectTitle}>{project.title}</div>
                  <div className={styles.modalProjectDir}>Dir. {project.director.name}</div>
                </div>
              </div>

              <div className={styles.modalDetails}>
                <div className={styles.modalRow}>
                  <span>Investment Amount</span>
                  <span className={styles.modalValue}>₹{investAmount.toLocaleString()}</span>
                </div>
                <div className={styles.modalRow}>
                  <span>Revenue Share</span>
                  <span className={styles.modalValue}>{investorShare.toFixed(3)}%</span>
                </div>
                <div className={styles.modalRow}>
                  <span>Platform Fee (7%)</span>
                  <span className={styles.modalValue}>₹{Math.round(investAmount * 0.07).toLocaleString()}</span>
                </div>
                <div className={`${styles.modalRow} ${styles.modalTotal}`}>
                  <span>Total</span>
                  <span className={styles.modalValue}>₹{Math.round(investAmount * 1.07).toLocaleString()}</span>
                </div>
              </div>

              <p className={styles.modalNote}>
                Revenue payouts are automatic when the film earns from YouTube, OTT licensing, festivals, or merchandise.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>Confirm Investment ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
