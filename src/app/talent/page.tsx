'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { roles, users } from '@/data/mock';

const departments = ['All', 'Acting', 'Camera & Lighting', 'Sound', 'Editing', 'VFX & Animation', 'Music', 'Production Design', 'Post-Production'];
const compTypes = ['All', 'Paid', 'Equity', 'Hybrid'];

export default function TalentPage() {
  const [deptFilter, setDeptFilter] = useState('All');
  const [compFilter, setCompFilter] = useState('All');
  const [view, setView] = useState<'roles' | 'talent'>('roles');

  const filteredRoles = roles.filter(r => {
    if (deptFilter !== 'All' && r.department !== deptFilter) return false;
    if (compFilter !== 'All' && r.type !== compFilter.toLowerCase()) return false;
    return true;
  });

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div className="container">
          <span className="section-label">Pillar 3</span>
          <h1 className="section-title">Talent Marketplace</h1>
          <p className="section-subtitle">
            Every skill finds its project. Browse open roles across all filmmaking disciplines — paid gigs and equity-based collaborations.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.layout}>
            {/* Filters Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.viewSwitch}>
                <button className={`${styles.viewBtn} ${view === 'roles' ? styles.viewBtnActive : ''}`} onClick={() => setView('roles')}>
                  🎬 Open Roles
                </button>
                <button className={`${styles.viewBtn} ${view === 'talent' ? styles.viewBtnActive : ''}`} onClick={() => setView('talent')}>
                  ⭐ Talent
                </button>
              </div>

              {view === 'roles' && (
                <>
                  <div className={styles.filterGroup}>
                    <h3 className={styles.filterTitle}>Department</h3>
                    <div className={styles.filterOptions}>
                      {departments.map(d => (
                        <button
                          key={d}
                          className={`${styles.filterBtn} ${deptFilter === d ? styles.filterBtnActive : ''}`}
                          onClick={() => setDeptFilter(d)}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.filterGroup}>
                    <h3 className={styles.filterTitle}>Compensation</h3>
                    <div className={styles.filterOptions}>
                      {compTypes.map(c => (
                        <button
                          key={c}
                          className={`${styles.filterBtn} ${compFilter === c ? styles.filterBtnActive : ''}`}
                          onClick={() => setCompFilter(c)}
                        >
                          {c}
                          {c === 'Paid' && ' 💵'}
                          {c === 'Equity' && ' 📈'}
                          {c === 'Hybrid' && ' ⚡'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.filterStats}>
                    <div className={styles.filterStat}>
                      <span className={styles.filterStatValue}>{filteredRoles.length}</span>
                      <span className={styles.filterStatLabel}>roles found</span>
                    </div>
                  </div>
                </>
              )}
            </aside>

            {/* Main Content */}
            <div className={styles.main}>
              {view === 'roles' ? (
                <div className={styles.roleList}>
                  {filteredRoles.map((role) => (
                    <div key={role.id} className={styles.roleCard}>
                      <div className={styles.roleHeader}>
                        <div className={styles.roleHeaderLeft}>
                          <h3 className={styles.roleTitle}>{role.title}</h3>
                          <div className={styles.roleProject}>
                            for <span className={styles.roleProjectName}>{role.projectTitle}</span>
                          </div>
                        </div>
                        <span className={`badge ${
                          role.type === 'paid' ? 'badge-success' :
                          role.type === 'equity' ? 'badge-accent' :
                          'badge-info'
                        }`}>
                          {role.type === 'paid' ? '💵 Paid' : role.type === 'equity' ? '📈 Equity' : '⚡ Hybrid'}
                        </span>
                      </div>

                      <p className={styles.roleDesc}>{role.description}</p>

                      <div className={styles.roleMeta}>
                        <div className={styles.roleMetaItem}>
                          <span className={styles.roleMetaIcon}>💰</span>
                          <span>{role.compensation}</span>
                        </div>
                        <div className={styles.roleMetaItem}>
                          <span className={styles.roleMetaIcon}>📍</span>
                          <span>{role.location}</span>
                        </div>
                        <div className={styles.roleMetaItem}>
                          <span className={styles.roleMetaIcon}>🏷️</span>
                          <span>{role.department}</span>
                        </div>
                      </div>

                      <div className={styles.roleFooter}>
                        <div className={styles.roleApplicants}>
                          <span className={styles.roleApplicantCount}>{role.applicants} applicants</span>
                          <span className={styles.rolePosted}>Posted {role.postedDaysAgo}d ago</span>
                        </div>
                        <button className="btn btn-primary btn-sm">Apply Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.talentGrid}>
                  {users.filter(u => u.role !== 'Investor / Producer').map((user) => (
                    <div key={user.id} className={styles.talentCard}>
                      <div className={styles.talentHeader}>
                        <div className="avatar avatar-lg">{user.avatar}</div>
                        <div>
                          <h3 className={styles.talentName}>{user.name}</h3>
                          <span className={styles.talentRole}>{user.role}</span>
                        </div>
                      </div>
                      <p className={styles.talentBio}>{user.bio}</p>
                      <div className={styles.talentSkills}>
                        {user.skills.map(s => (
                          <span key={s} className="tag">{s}</span>
                        ))}
                      </div>
                      <div className={styles.talentFooter}>
                        <div className={styles.talentStats}>
                          <span>{user.credits} credits</span>
                          <span>·</span>
                          <span>{user.location}</span>
                        </div>
                        <button className="btn btn-secondary btn-sm">View Profile</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
