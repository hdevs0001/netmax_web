'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import Link from 'next/link';
import { api } from '@/components/admin/blog/api';
import { formatDate } from '@/lib/blog/content';
import {
  type PastelKey,
  type PostRangeFilter,
  type RecentBlogPost,
} from '@/data/admin-placeholder';
import { ADMIN_MOTION } from '@/lib/admin-nav';

const RANGE_OPTIONS: PostRangeFilter[] = ['Today', 'This week', 'All'];

const PASTEL_MAP: Record<PastelKey, string> = {
  yellow: '#F6D869',
  pink: '#F5B9DB',
  olive: '#9CAD6B',
  blue: '#B6CCEB',
};

function PostRowIcon({ kind }: { kind: RecentBlogPost['iconKind'] }) {
  const cls = 'h-4 w-4 text-[#111111]';
  switch (kind) {
    case 'code':
      return <Code2 className={cls} strokeWidth={1.8} />;
    case 'cpu':
      return <Cpu className={cls} strokeWidth={1.8} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.8} />;
    case 'terminal':
      return <Terminal className={cls} strokeWidth={1.8} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.8} />;
  }
}

interface ApiPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorName: string;
  status: 'DRAFT' | 'PUBLISHED';
  updatedAt: string;
}

const ICONS: RecentBlogPost['iconKind'][] = ['code', 'layers', 'terminal', 'cpu', 'sparkles'];
const COLORS: PastelKey[] = ['yellow', 'blue', 'olive', 'pink'];

function toPanelPost(post: ApiPost, index: number): RecentBlogPost {
  const updated = new Date(post.updatedAt);
  const today = updated.toDateString() === new Date().toDateString();
  const thisWeek = Date.now() - updated.getTime() < 7 * 86_400_000;
  return {
    id: post.id,
    title: post.title,
    category: `${post.status === 'DRAFT' ? 'Draft' : 'Published'}${post.category ? `, ${post.category}` : ''}`,
    time: today
      ? updated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      : formatDate(updated),
    range: [...(today ? ['Today' as const] : []), ...(thisWeek ? ['This week' as const] : []), 'All'],
    author: post.authorName,
    date: formatDate(updated),
    tags: post.tags,
    summary: post.excerpt || 'No excerpt yet.',
    iconBg: COLORS[index % COLORS.length],
    iconKind: ICONS[index % ICONS.length],
  };
}

interface RecentBlogPostsPanelProps {
  searchQuery: string;
}

export function RecentBlogPostsPanel({ searchQuery }: RecentBlogPostsPanelProps) {
  const [range, setRange] = useState<PostRangeFilter>('All');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [posts, setPosts] = useState<RecentBlogPost[]>([]);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    api<{ posts: ApiPost[] }>('/api/admin/blog')
      .then((data) => {
        setPosts(data.posts.map(toPanelPost));
        setLoadState('ready');
      })
      .catch(() => setLoadState('error'));
  }, []);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (!post.range.includes(range)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, range, searchQuery]);

  const selectedPost = useMemo(() => {
    return visiblePosts.find((p) => p.id === selectedId) ?? visiblePosts[0] ?? null;
  }, [visiblePosts, selectedId]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handlePointer = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [dropdownOpen]);

  return (
    <section aria-labelledby="recent-posts-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="recent-posts-heading"
          className="font-display text-xl font-semibold tracking-tight text-[var(--admin-text)]"
        >
          Recent blog posts
        </h2>

        {/* Today dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            className="flex h-9 items-center gap-1.5 rounded-full bg-[var(--admin-surface)] px-4 text-xs font-medium text-[var(--admin-text)] transition-colors hover:bg-[var(--admin-surface-alt)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB]"
          >
            <span>{range}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-[var(--admin-muted)] transition-transform duration-150 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={1.8}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.ul
                role="listbox"
                aria-label="Filter posts by date range"
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.14, ease: ADMIN_MOTION.easeOut }}
                style={{ transformOrigin: 'top right' }}
                className="absolute right-0 z-20 mt-1.5 w-36 overflow-hidden rounded-[14px] border border-[var(--admin-border)] bg-[var(--admin-surface)] p-1"
              >
                {RANGE_OPTIONS.map((option) => (
                  <li key={option}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={range === option}
                      onClick={() => {
                        setRange(option);
                        setDropdownOpen(false);
                      }}
                      className={`flex w-full items-center rounded-full px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                        range === option
                          ? 'bg-[var(--admin-primary-bg)] text-[var(--admin-primary-fg)]'
                          : 'text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)]'
                      }`}
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Connected split view: selected pink row seamlessly joins pink Post details panel */}
      {visiblePosts.length === 0 ? (
        <div className="rounded-[18px] bg-[var(--admin-surface)] px-5 py-8 text-center text-sm text-[var(--admin-muted)]">
          {loadState === 'loading'
            ? 'Loading articles…'
            : loadState === 'error'
              ? 'Articles could not be loaded. Refresh to try again.'
              : posts.length === 0
                ? 'No articles yet.'
                : 'No posts match your current search and range filter.'}{' '}
          <Link href="/admin/blog" className="underline">Open Blog</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-0">
          {/* Left post list */}
          <ul
            role="listbox"
            aria-label="Recent blog posts"
            className="flex flex-col gap-2.5 lg:pr-0"
          >
            {visiblePosts.map((post) => {
              const isSelected = selectedPost?.id === post.id;

              return (
                <li key={post.id} className="lg:pr-0">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(post.id)}
                    className={`flex w-full items-center gap-3.5 p-3.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B9DB] ${
                      isSelected
                        ? 'rounded-[18px] bg-[#F5B9DB] text-[#111111] lg:rounded-r-none'
                        : 'rounded-[18px] bg-[var(--admin-surface)] text-[var(--admin-text)] hover:bg-[var(--admin-surface-alt)] lg:mr-3'
                    }`}
                  >
                    <span
                      style={{
                        backgroundColor: isSelected ? '#FFFFFF' : PASTEL_MAP[post.iconBg],
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    >
                      <PostRowIcon kind={post.iconKind} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold leading-snug">
                        {post.title}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? 'text-[#111111]/70' : 'text-[var(--admin-muted)]'
                        }`}
                      >
                        {post.category}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium tabular-nums whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#111111] text-white'
                          : 'bg-[var(--admin-chip-bg)] text-[var(--admin-text)]'
                      }`}
                    >
                      {post.time}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right pink Post details panel */}
          <div className="flex flex-col rounded-[18px] bg-[#F5B9DB] p-5 text-[#111111] sm:p-6">
            <AnimatePresence mode="wait">
              {selectedPost && (
                <motion.div
                  key={selectedPost.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: ADMIN_MOTION.easeOut }}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-3">
                    <p className="text-xs font-semibold tracking-[0.02em] text-[#111111]/60">
                      Post details
                    </p>
                    <h3 className="font-display text-xl font-bold leading-snug text-[#111111] text-balance">
                      {selectedPost.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {selectedPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#111111]/10 px-3 py-1 text-xs font-medium text-[#111111]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#111111]/85">
                    {selectedPost.summary}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/12 pt-4 text-xs font-medium text-[#111111]/75">
                    <span>
                      Author:{' '}
                      <strong className="font-semibold text-[#111111]">
                        {selectedPost.author}
                      </strong>
                    </span>
                    <span className="tabular-nums">{selectedPost.date}</span>
                    <Link href={`/admin/blog/${selectedPost.id}/edit`} className="font-semibold underline">
                      Edit article
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </section>
  );
}
