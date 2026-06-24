'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { projects, festivals } from '@/data/mock';

const completedProjects = projects.filter(p => p.status === 'completed' || p.status === 'released' || p.status === 'post-production');

export default function DistributionPage() {
  const [activeProject, setActiveProject] = useState(completedProjects[0]);
  const [activeTab, setActiveTab] = useState('overview');

  const statusColor = (status: string) => {
    switch (status) {
      case 'selected': case 'winner': return 'badge-success';
      case 'submitted': return 'badge-info';
      case 'pending': return 'badge-warning';
      case 'rejected': return 'badge-error';
      default: return 'badge-neutral';
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div className="container">
          <span className="section-label">Pillar 5</span>
          <h1 className="section-title">Distribution</h1>
          <p className="section-subtitle">
            From finished film to worldwide audience. YouTube monetization, OTT pipelines, festival submissions, and the native CineVerse Screen.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          {/* Project Selector */}
          <div className={styles.projectSelector}>
            {completedProjects.map((p) => (
              <button
                key={p.id}
                className={`${styles.projectTab} ${activeProject.id === p.id ? styles.projectTabActive : ''}`}
                onClick={() => setActiveProject(p)}
              >
                <div className={styles.projectTabPoster} style={{ background: p.posterGradient }} />
                <span className={styles.projectTabTitle}>{p.title}</span>
              </button>
            ))}
          </div>

          {/* Dashboard Tabs */}
          <div className="tabs" style={{ marginBottom: 'var(--space-8)' }}>
            {['overview', 'youtube', 'ott', 'festivals', 'screen'].map(tab => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? 'tab-active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'overview' ? '📊 Overview' :
                 tab === 'youtube' ? '▶ YouTube' :
                 tab === 'ott' ? '📺 OTT' :
                 tab === 'festivals' ? '🏆 Festivals' :
                 '🎬 CineVerse Screen'}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className={styles.overviewGrid}>
              <div className={styles.overviewCard}>
                <div className={styles.overviewIcon}>▶</div>
                <h3 className={styles.overviewTitle}>YouTube</h3>
                <div className={styles.overviewStat}>
                  <span className={styles.overviewValue}>₹2.4L</span>
                  <span className={styles.overviewLabel}>Revenue (YTD)</span>
                </div>
                <div className={styles.overviewMeta}>
                  <span className="badge badge-success">Monetized</span>
                  <span>847K views</span>
                </div>
              </div>

              <div className={styles.overviewCard}>
                <div className={styles.overviewIcon}>📺</div>
                <h3 className={styles.overviewTitle}>OTT Platforms</h3>
                <div className={styles.overviewStat}>
                  <span className={styles.overviewValue}>2</span>
                  <span className={styles.overviewLabel}>Active Submissions</span>
                </div>
                <div className={styles.overviewMeta}>
                  <span className="badge badge-info">In Review</span>
                  <span>MUBI, SonyLIV</span>
                </div>
              </div>

              <div className={styles.overviewCard}>
                <div className={styles.overviewIcon}>🏆</div>
                <h3 className={styles.overviewTitle}>Festivals</h3>
                <div className={styles.overviewStat}>
                  <span className={styles.overviewValue}>3 / 8</span>
                  <span className={styles.overviewLabel}>Selected / Submitted</span>
                </div>
                <div className={styles.overviewMeta}>
                  <span className="badge badge-accent">1 Winner 🏆</span>
                  <span>Cannes 2026</span>
                </div>
              </div>

              <div className={styles.overviewCard}>
                <div className={styles.overviewIcon}>🎬</div>
                <h3 className={styles.overviewTitle}>CineVerse Screen</h3>
                <div className={styles.overviewStat}>
                  <span className={styles.overviewValue}>12.3K</span>
                  <span className={styles.overviewLabel}>Screenings</span>
                </div>
                <div className={styles.overviewMeta}>
                  <span className="badge badge-success">Live</span>
                  <span>124 investor early-access</span>
                </div>
              </div>

              {/* Revenue Chart Placeholder */}
              <div className={styles.revenueChart}>
                <h3 className={styles.chartTitle}>Revenue Breakdown</h3>
                <div className={styles.chartBars}>
                  {[
                    { label: 'YouTube', value: 240000, color: '#ff0000' },
                    { label: 'OTT Licensing', value: 180000, color: '#6c9fff' },
                    { label: 'Festival Prizes', value: 150000, color: '#f5a623' },
                    { label: 'Merchandise', value: 30000, color: '#a55eea' },
                  ].map((item) => (
                    <div key={item.label} className={styles.chartBarRow}>
                      <span className={styles.chartBarLabel}>{item.label}</span>
                      <div className={styles.chartBarTrack}>
                        <div
                          className={styles.chartBarFill}
                          style={{ width: `${(item.value / 240000) * 100}%`, background: item.color }}
                        />
                      </div>
                      <span className={styles.chartBarValue}>₹{(item.value / 1000).toFixed(0)}K</span>
                    </div>
                  ))}
                </div>
                <div className={styles.chartTotal}>
                  <span>Total Revenue</span>
                  <span className={styles.chartTotalValue}>₹6.0L</span>
                </div>
              </div>
            </div>
          )}

          {/* YouTube Tab */}
          {activeTab === 'youtube' && (
            <div className={styles.youtubeSection}>
              <div className={styles.ytStatus}>
                <div className={styles.ytStatusCard}>
                  <h3>Upload Status</h3>
                  <span className="badge badge-success">✓ Published</span>
                  <p className={styles.ytUrl}>youtube.com/watch?v=cineverse_{activeProject.id}</p>
                </div>
                <div className={styles.ytStatusCard}>
                  <h3>Monetization</h3>
                  <span className="badge badge-success">✓ Enabled</span>
                  <p className={styles.ytMeta}>AdSense connected · Revenue split active</p>
                </div>
              </div>

              <div className={styles.ytAnalytics}>
                <h3 className={styles.ytAnalyticsTitle}>Analytics (30 days)</h3>
                <div className={styles.ytStatsGrid}>
                  <div className={styles.ytStat}>
                    <span className={styles.ytStatValue}>847K</span>
                    <span className={styles.ytStatLabel}>Views</span>
                  </div>
                  <div className={styles.ytStat}>
                    <span className={styles.ytStatValue}>42.3K</span>
                    <span className={styles.ytStatLabel}>Hours Watched</span>
                  </div>
                  <div className={styles.ytStat}>
                    <span className={styles.ytStatValue}>98.2%</span>
                    <span className={styles.ytStatLabel}>Likes</span>
                  </div>
                  <div className={styles.ytStat}>
                    <span className={styles.ytStatValue}>₹2.4L</span>
                    <span className={styles.ytStatLabel}>Revenue</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* OTT Tab */}
          {activeTab === 'ott' && (
            <div className={styles.ottSection}>
              <div className={styles.ottPipeline}>
                {[
                  { platform: 'MUBI', status: 'In Review', date: 'Submitted Jun 10', logo: '🎥' },
                  { platform: 'SonyLIV', status: 'In Review', date: 'Submitted Jun 15', logo: '📺' },
                  { platform: 'Netflix', status: 'Preparing Submission', date: 'Target Jul 1', logo: '🅽' },
                  { platform: 'Amazon Prime', status: 'Not Started', date: '—', logo: '📦' },
                ].map((ott, i) => (
                  <div key={i} className={styles.ottCard}>
                    <div className={styles.ottLogo}>{ott.logo}</div>
                    <div className={styles.ottInfo}>
                      <h4 className={styles.ottName}>{ott.platform}</h4>
                      <p className={styles.ottDate}>{ott.date}</p>
                    </div>
                    <span className={`badge ${
                      ott.status === 'In Review' ? 'badge-info' :
                      ott.status === 'Preparing Submission' ? 'badge-warning' :
                      'badge-neutral'
                    }`}>{ott.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Festivals Tab */}
          {activeTab === 'festivals' && (
            <div className={styles.festivalSection}>
              <div className={styles.festivalTable}>
                <div className={styles.festivalHeader}>
                  <span>Festival</span>
                  <span>Location</span>
                  <span>Category</span>
                  <span>Deadline</span>
                  <span>Status</span>
                </div>
                {festivals.map((f) => (
                  <div key={f.id} className={styles.festivalRow}>
                    <span className={styles.festivalName}>{f.name}</span>
                    <span className={styles.festivalLocation}>{f.location}</span>
                    <span className={styles.festivalCategory}>{f.category}</span>
                    <span className={styles.festivalDeadline}>{f.deadline}</span>
                    <span className={`badge ${statusColor(f.status)}`}>
                      {f.status === 'winner' ? '🏆 Winner' : f.status.charAt(0).toUpperCase() + f.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CineVerse Screen Tab */}
          {activeTab === 'screen' && (
            <div className={styles.screenSection}>
              <div className={styles.screenPlayer}>
                <div className={styles.playerWindow}>
                  <div className={styles.playerContent} style={{ background: activeProject.posterGradient }}>
                    <div className={styles.playButton}>▶</div>
                    <div className={styles.playerTitle}>{activeProject.title}</div>
                    <div className={styles.playerMeta}>Dir. {activeProject.director.name} · {activeProject.genre.join(', ')}</div>
                  </div>
                  <div className={styles.playerControls}>
                    <div className={styles.playerProgress}>
                      <div className={styles.playerProgressFill} style={{ width: '35%' }} />
                    </div>
                    <div className={styles.playerControlBar}>
                      <div className={styles.playerLeft}>
                        <button className={styles.controlBtn}>⏮</button>
                        <button className={`${styles.controlBtn} ${styles.controlBtnPlay}`}>▶</button>
                        <button className={styles.controlBtn}>⏭</button>
                        <span className={styles.playerTime}>12:34 / 35:20</span>
                      </div>
                      <div className={styles.playerRight}>
                        <span className="badge badge-accent">🎫 Investor Early Access</span>
                        <button className={styles.controlBtn}>⛶</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.screenInfo}>
                  <div className={styles.screenStat}>
                    <span className={styles.screenStatValue}>12,340</span>
                    <span className={styles.screenStatLabel}>Total Screenings</span>
                  </div>
                  <div className={styles.screenStat}>
                    <span className={styles.screenStatValue}>124</span>
                    <span className={styles.screenStatLabel}>Investor Viewers</span>
                  </div>
                  <div className={styles.screenStat}>
                    <span className={styles.screenStatValue}>4.8/5</span>
                    <span className={styles.screenStatLabel}>Audience Rating</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
