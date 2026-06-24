'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';
import { projects } from '@/data/mock';

const scriptContent = [
  { scene: 1, title: 'EXT. LIGHTHOUSE — DAWN', content: 'The first light of day breaks over the Coromandel Coast. A crumbling lighthouse stands sentinel against the orange sky. Waves crash against the rocks below. KUMARAN (68), weathered like the lighthouse itself, climbs the spiral staircase with a lantern in hand.' },
  { scene: 2, title: 'INT. LIGHTHOUSE LAMP ROOM — CONTINUOUS', content: 'Kumaran reaches the top. The massive Fresnel lens catches the dying starlight. He places his lantern down, pulls a worn cloth from his pocket, and begins to clean the lens — a ritual he has performed ten thousand times.' },
  { scene: 3, title: 'INT. LIGHTHOUSE — RADIO ROOM — DAY', content: 'A small room lined with dusty equipment. An ancient radio transmitter. Kumaran switches it on. Static fills the room. He adjusts the frequency — 7.83 MHz — and speaks into the microphone.' },
  { scene: 4, title: 'EXT. FISHING VILLAGE — DAY', content: 'A small coastal village. Fishing boats are hauled onto the sand. CHILDREN play near the water. An OLD WOMAN mends nets. The lighthouse is visible in the distance, standing over the village like a guardian.' },
];

export default function StudioDetailPage() {
  const params = useParams();
  const project = projects.find(p => p.id === params.id) || projects[0];
  const [activeTab, setActiveTab] = useState('script');
  const [activeScene, setActiveScene] = useState(0);

  const tabs = [
    { id: 'script', label: '📝 Script Room', count: project.scriptPages },
    { id: 'media', label: '🖼️ Media Vault', count: project.mediaCount },
    { id: 'board', label: '📋 Production Board', count: project.tasks.length },
  ];

  const kanbanColumns = [
    { id: 'pre-production', title: 'Pre-Production', emoji: '📋', tasks: project.tasks.filter(t => t.stage === 'pre-production') },
    { id: 'shoot', title: 'Shoot', emoji: '🎥', tasks: project.tasks.filter(t => t.stage === 'shoot') },
    { id: 'post', title: 'Post-Production', emoji: '🎞️', tasks: project.tasks.filter(t => t.stage === 'post') },
    { id: 'release', title: 'Release', emoji: '🚀', tasks: project.tasks.filter(t => t.stage === 'release') },
  ];

  return (
    <div className={styles.page}>
      {/* Project Header */}
      <section className={styles.projectHeader}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/studio" className={styles.breadcrumbLink}>Studio</Link>
            <span className={styles.breadcrumbSep}>/</span>
            <span className={styles.breadcrumbCurrent}>{project.title}</span>
          </div>

          <div className={styles.headerContent}>
            <div className={styles.headerPoster} style={{ background: project.posterGradient }}>
              <span className={styles.headerPosterText}>{project.title.charAt(0)}</span>
            </div>
            <div className={styles.headerInfo}>
              <div className={styles.headerTop}>
                <h1 className={styles.headerTitle}>{project.title}</h1>
                <span className={`badge ${
                  project.status === 'shooting' ? 'badge-success' :
                  project.status === 'post-production' ? 'badge-info' :
                  project.status === 'completed' ? 'badge-accent' :
                  'badge-warning'
                }`}>
                  {project.status.replace('-', ' ')}
                </span>
              </div>
              <p className={styles.headerTagline}>{project.tagline}</p>
              <div className={styles.headerMeta}>
                <span>Dir. {project.director.name}</span>
                <span>·</span>
                <span>{project.genre.join(', ')}</span>
                <span>·</span>
                <span>{project.team.length} team members</span>
              </div>
              <div className={styles.headerTeam}>
                {project.team.map((member, i) => (
                  <div key={i} className="avatar avatar-sm" title={member.name} style={{ marginLeft: i > 0 ? '-8px' : 0, zIndex: project.team.length - i }}>
                    {member.avatar}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className={styles.tabSection}>
        <div className="container">
          <div className="tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'tab-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label} <span className={styles.tabCount}>{tab.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className={styles.tabContent}>
        <div className="container">
          {/* Script Room */}
          {activeTab === 'script' && (
            <div className={styles.scriptRoom}>
              <div className={styles.scriptSidebar}>
                <h3 className={styles.scriptSidebarTitle}>Scenes</h3>
                {scriptContent.map((scene, i) => (
                  <button
                    key={i}
                    className={`${styles.sceneItem} ${activeScene === i ? styles.sceneItemActive : ''}`}
                    onClick={() => setActiveScene(i)}
                  >
                    <span className={styles.sceneNumber}>Scene {scene.scene}</span>
                    <span className={styles.sceneTitle}>{scene.title}</span>
                  </button>
                ))}
                <div className={styles.scriptVersions}>
                  <h4 className={styles.versionsTitle}>Version History</h4>
                  <div className={styles.versionItem}>
                    <span className={styles.versionDot} />
                    <div>
                      <div className={styles.versionLabel}>Draft 3 (current)</div>
                      <div className={styles.versionMeta}>by Priya · 2 days ago</div>
                    </div>
                  </div>
                  <div className={styles.versionItem}>
                    <span className={`${styles.versionDot} ${styles.versionDotOld}`} />
                    <div>
                      <div className={styles.versionLabel}>Draft 2</div>
                      <div className={styles.versionMeta}>by Priya · 2 weeks ago</div>
                    </div>
                  </div>
                  <div className={styles.versionItem}>
                    <span className={`${styles.versionDot} ${styles.versionDotOld}`} />
                    <div>
                      <div className={styles.versionLabel}>Draft 1</div>
                      <div className={styles.versionMeta}>by Priya · 1 month ago</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.scriptEditor}>
                <div className={styles.editorToolbar}>
                  <span className={styles.editorScene}>{scriptContent[activeScene].title}</span>
                  <div className={styles.editorActions}>
                    <button className="btn btn-ghost btn-sm">💬 Comments</button>
                    <button className="btn btn-ghost btn-sm">📋 Export</button>
                  </div>
                </div>
                <div className={styles.editorBody}>
                  <div className={styles.sceneHeading}>{scriptContent[activeScene].title}</div>
                  <div className={styles.sceneAction}>{scriptContent[activeScene].content}</div>
                  <div className={styles.sceneDialogue}>
                    <div className={styles.characterName}>KUMARAN</div>
                    <div className={styles.parenthetical}>(into the microphone, softly)</div>
                    <div className={styles.dialogueText}>This is Kumaran. Lighthouse keeper, station 47. I don&apos;t know who can hear this... but I have a story to tell. And I think it&apos;s time.</div>
                  </div>
                  <div className={styles.editorCursor} />
                </div>
              </div>
            </div>
          )}

          {/* Media Vault */}
          {activeTab === 'media' && (
            <div className={styles.mediaVault}>
              <div className={styles.mediaHeader}>
                <h3>Media Vault — {project.mediaCount} files</h3>
                <button className="btn btn-primary btn-sm">📤 Upload</button>
              </div>
              <div className={styles.mediaGrid}>
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className={styles.mediaCard}>
                    <div className={styles.mediaThumbnail} style={{
                      background: `linear-gradient(${135 + i * 30}deg, ${project.posterColor}44, ${project.posterColor}11)`,
                    }}>
                      <span className={styles.mediaType}>
                        {i < 3 ? '📸' : i < 5 ? '🎥' : i < 7 ? '🎵' : '📄'}
                      </span>
                    </div>
                    <div className={styles.mediaInfo}>
                      <span className={styles.mediaName}>
                        {i < 3 ? `Location Scout ${i + 1}.jpg` : i < 5 ? `Rough Cut ${i - 2}.mp4` : i < 7 ? `Score Sketch ${i - 4}.wav` : 'Storyboard.pdf'}
                      </span>
                      <span className={styles.mediaSize}>
                        {i < 3 ? `${(Math.random() * 5 + 1).toFixed(1)} MB` : i < 5 ? `${(Math.random() * 500 + 100).toFixed(0)} MB` : `${(Math.random() * 20 + 5).toFixed(1)} MB`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Production Board */}
          {activeTab === 'board' && (
            <div className={styles.kanban}>
              {kanbanColumns.map((col) => (
                <div key={col.id} className={styles.kanbanColumn}>
                  <div className={styles.kanbanColumnHeader}>
                    <span>{col.emoji} {col.title}</span>
                    <span className={styles.kanbanCount}>{col.tasks.length}</span>
                  </div>
                  <div className={styles.kanbanCards}>
                    {col.tasks.map((task) => (
                      <div key={task.id} className={styles.kanbanCard}>
                        <div className={styles.kanbanCardTitle}>{task.title}</div>
                        <div className={styles.kanbanCardMeta}>
                          <span className={`badge ${
                            task.priority === 'high' ? 'badge-error' :
                            task.priority === 'medium' ? 'badge-warning' :
                            'badge-neutral'
                          }`} style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                            {task.priority}
                          </span>
                          <span className={styles.kanbanAssignee}>{task.assignee.split(' ')[0]}</span>
                        </div>
                      </div>
                    ))}
                    {col.tasks.length === 0 && (
                      <div className={styles.kanbanEmpty}>No tasks yet</div>
                    )}
                    <button className={styles.kanbanAdd}>+ Add task</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
