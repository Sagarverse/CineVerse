'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { genreGroups, roleGroups, communityPosts } from '@/data/mock';
import { Heart, MessageCircle, Share2, Bookmark, Flame, Image as ImageIcon, Video, FileText, PlusCircle } from 'lucide-react';

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'genres' | 'roles'>('genres');
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

  const filteredPosts = selectedGroup
    ? communityPosts.filter(p => p.group === selectedGroup || p.tags.includes(selectedGroup))
    : communityPosts;

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <div className="container">
          <span className="section-label">Pillar 1</span>
          <h1 className="section-title">Community</h1>
          <p className="section-subtitle">
            Join genre and role-based groups. Share your work, pitch ideas, find collaborators, and be part of the indie cinema movement.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.layout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.tabSwitch}>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'genres' ? styles.tabBtnActive : ''}`}
                  onClick={() => { setActiveTab('genres'); setSelectedGroup(null); }}
                >
                  Genres
                </button>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'roles' ? styles.tabBtnActive : ''}`}
                  onClick={() => { setActiveTab('roles'); setSelectedGroup(null); }}
                >
                  Roles
                </button>
              </div>

              {activeTab === 'genres' ? (
                <div className={styles.groupList}>
                  {genreGroups.map((group) => (
                    <button
                      key={group.name}
                      className={`${styles.groupItem} ${selectedGroup === group.name ? styles.groupItemActive : ''}`}
                      onClick={() => setSelectedGroup(selectedGroup === group.name ? null : group.name)}
                    >
                      <span className={styles.groupIcon}>{group.icon}</span>
                      <div className={styles.groupInfo}>
                        <span className={styles.groupName}>{group.name}</span>
                        <span className={styles.groupMeta}>{(group.members / 1000).toFixed(1)}K members</span>
                      </div>
                      <span className={styles.groupPosts} style={{ color: group.color }}>
                        {(group.posts / 1000).toFixed(1)}K
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.groupList}>
                  {roleGroups.map((group) => (
                    <button
                      key={group.name}
                      className={`${styles.groupItem} ${selectedGroup === group.name ? styles.groupItemActive : ''}`}
                      onClick={() => setSelectedGroup(selectedGroup === group.name ? null : group.name)}
                    >
                      <span className={styles.groupIcon}>{group.icon}</span>
                      <div className={styles.groupInfo}>
                        <span className={styles.groupName}>{group.name}</span>
                        <span className={styles.groupMeta}>{(group.members / 1000).toFixed(1)}K members</span>
                      </div>
                      <span className={styles.groupActive}>{group.active} active</span>
                    </button>
                  ))}
                </div>
              )}

              <div className={styles.trendingSection}>
                <h3 className={styles.trendingTitle}>
                  <Flame size={18} className={styles.trendingIcon} /> Trending Topics
                </h3>
                <div className={styles.trendingTags}>
                  {['#IndieRevival', '#OpenSourceCinema', '#MonsooonShoots', '#VFXBreakdown', '#ScriptTips', '#BudgetFilmmaking'].map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Feed */}
            <div className={styles.feed}>
              <div className={styles.feedHeader}>
                <h2 className={styles.feedTitle}>
                  {selectedGroup ? `${selectedGroup} Feed` : 'Community Feed'}
                </h2>
                <button className="btn btn-primary btn-sm flex-center gap-2">
                  <PlusCircle size={16} /> New Post
                </button>
              </div>

              <div className={styles.postList}>
                {filteredPosts.map((post, index) => (
                  <article 
                    key={post.id} 
                    className={styles.postCard}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={styles.postHeader}>
                      <div className="avatar">{post.author.avatar}</div>
                      <div className={styles.postAuthorInfo}>
                        <div className={styles.postAuthorName}>{post.author.name}</div>
                        <div className={styles.postAuthorMeta}>
                          {post.author.role} · {post.timeAgo} · <span className={styles.postGroup}>{post.group}</span>
                        </div>
                      </div>
                      <span className={`badge ${
                        post.type === 'wip' ? 'badge-accent' :
                        post.type === 'pitch' ? 'badge-success' :
                        post.type === 'bts' ? 'badge-info' :
                        post.type === 'discussion' ? 'badge-neutral' :
                        'badge-warning'
                      }`}>
                        {post.type.toUpperCase()}
                      </span>
                    </div>

                    <h3 className={styles.postTitle}>{post.title}</h3>
                    <p className={styles.postContent}>{post.content}</p>

                    {post.mediaType && (
                      <div className={`${styles.postMedia} ${styles[`media_${post.mediaType}`]}`}>
                        <div className={styles.postMediaPlaceholder}>
                          <div className={styles.mediaIconWrapper}>
                            {post.mediaType === 'image' && <ImageIcon size={32} />}
                            {post.mediaType === 'video' && <Video size={32} />}
                            {post.mediaType === 'script' && <FileText size={32} />}
                          </div>
                          <span>
                            {post.mediaType === 'image' && 'Image Preview'}
                            {post.mediaType === 'video' && 'Video Preview'}
                            {post.mediaType === 'script' && 'Script Preview'}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className={styles.postTags}>
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>

                    <div className={styles.postActions}>
                      <button className={styles.postAction}>
                        <Heart size={16} /> {post.likes}
                      </button>
                      <button className={styles.postAction}>
                        <MessageCircle size={16} /> {post.comments}
                      </button>
                      <button className={styles.postAction}>
                        <Share2 size={16} /> Share
                      </button>
                      <button className={styles.postAction}>
                        <Bookmark size={16} /> Save
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
