'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { projects, assets } from '@/data/mock';

export default function StudioPage() {
  const [filter, setFilter] = useState<string>('all');
  const [activeView, setActiveView] = useState<'projects' | 'assets'>('projects');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.status === filter);

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div className="container">
          <span className="section-label">Pillar 2</span>
          <h1 className="section-title">Creation Studio</h1>
          <p className="section-subtitle">
            Your collaborative workspace for filmmaking. Script rooms, media vaults, asset libraries, and production boards — everything you need to bring stories to life.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.controls}>
            <div className={styles.viewSwitch}>
              <button
                className={`${styles.viewBtn} ${activeView === 'projects' ? styles.viewBtnActive : ''}`}
                onClick={() => setActiveView('projects')}
              >
                🎬 Projects
              </button>
              <button
                className={`${styles.viewBtn} ${activeView === 'assets' ? styles.viewBtnActive : ''}`}
                onClick={() => setActiveView('assets')}
              >
                📦 Asset Library
              </button>
            </div>

            {activeView === 'projects' && (
              <div className={styles.filters}>
                {['all', 'pre-production', 'shooting', 'post-production', 'completed'].map((f) => (
                  <button
                    key={f}
                    className={`tag ${filter === f ? 'tag-active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {f === 'all' ? 'All Projects' : f.replace('-', ' ')}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeView === 'projects' ? (
            <div className={styles.projectGrid}>
              {filteredProjects.map((project) => (
                <Link key={project.id} href={`/studio/${project.id}`} className={styles.projectCard}>
                  <div className={styles.projectPoster} style={{ background: project.posterGradient }}>
                    <div className={styles.posterOverlay}>
                      <span className={styles.posterTitle}>{project.title}</span>
                    </div>
                    <span className={`badge ${
                      project.status === 'shooting' ? 'badge-success' :
                      project.status === 'post-production' ? 'badge-info' :
                      project.status === 'completed' ? 'badge-accent' :
                      'badge-warning'
                    } ${styles.statusBadge}`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                  <div className={styles.projectBody}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectTagline}>{project.tagline}</p>
                    <div className={styles.projectStats}>
                      <div className={styles.projectStat}>
                        <span className={styles.statIcon}>📄</span>
                        <span>{project.scriptPages} pages</span>
                      </div>
                      <div className={styles.projectStat}>
                        <span className={styles.statIcon}>🖼️</span>
                        <span>{project.mediaCount} files</span>
                      </div>
                      <div className={styles.projectStat}>
                        <span className={styles.statIcon}>👥</span>
                        <span>{project.team.length} team</span>
                      </div>
                    </div>
                    <div className={styles.projectGenres}>
                      {project.genre.map(g => (
                        <span key={g} className="tag">{g}</span>
                      ))}
                    </div>
                    <div className={styles.projectTeam}>
                      <div className={styles.teamAvatars}>
                        {project.team.slice(0, 4).map((member, i) => (
                          <div key={i} className="avatar avatar-sm" style={{ marginLeft: i > 0 ? '-8px' : 0, zIndex: 4 - i }}>
                            {member.avatar}
                          </div>
                        ))}
                      </div>
                      <span className={styles.teamDirector}>Dir. {project.director.name}</span>
                    </div>
                  </div>
                </Link>
              ))}

              {/* Create New Project Card */}
              <div className={styles.createCard}>
                <div className={styles.createIcon}>+</div>
                <h3 className={styles.createTitle}>Start a New Project</h3>
                <p className={styles.createDesc}>Create a workspace for your next film</p>
                <button className="btn btn-primary btn-sm">Create Project</button>
              </div>
            </div>
          ) : (
            /* Asset Library */
            <div className={styles.assetSection}>
              <div className={styles.assetCategories}>
                {['All', 'Music', 'SFX', 'Templates', 'Motion Graphics'].map((cat) => (
                  <button key={cat} className={`tag ${cat === 'All' ? 'tag-active' : ''}`}>{cat}</button>
                ))}
              </div>
              <div className={styles.assetGrid}>
                {assets.map((asset) => (
                  <div key={asset.id} className={styles.assetCard}>
                    <div className={styles.assetIcon}>
                      {asset.type === 'music' ? '🎵' : asset.type === 'sfx' ? '🔊' : asset.type === 'template' ? '🎨' : '✨'}
                    </div>
                    <div className={styles.assetInfo}>
                      <h4 className={styles.assetTitle}>{asset.title}</h4>
                      <div className={styles.assetMeta}>
                        <span className={styles.assetCategory}>{asset.category}</span>
                        {asset.duration && <span>· {asset.duration}</span>}
                      </div>
                      <div className={styles.assetFooter}>
                        <span className="badge badge-neutral">{asset.license}</span>
                        <span className={styles.assetDownloads}>⬇ {asset.downloads.toLocaleString()}</span>
                      </div>
                    </div>
                    <button className="btn btn-ghost btn-sm">↓</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
