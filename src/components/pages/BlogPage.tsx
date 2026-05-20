import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { BlogPost } from '@/entities';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar } from 'lucide-react';

/* ─── Scroll animation ───────────────────────────────────────────────────── */
const AnimatedElement: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}> = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '50px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const hidden = { up: 'opacity-0 translate-y-10', left: 'opacity-0 -translate-x-10', right: 'opacity-0 translate-x-10' }[direction];

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out will-change-transform ${visible ? 'opacity-100 translate-y-0 translate-x-0' : hidden} ${className}`}
    >
      {children}
    </div>
  );
};

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function formatDate(d?: Date | string) {
  if (!d) return '';
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function postUrl(post: BlogPost) {
  return `/blog/${post.slug || post._id}`;
}

/* ─── Blog card — grid item ──────────────────────────────────────────────── */
function BlogCard({ post, delay = 0 }: { post: BlogPost; delay?: number }) {
  return (
    <AnimatedElement direction="up" delay={delay} className="h-full">
      <Link to={postUrl(post)} className="group h-full flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/60">
        {/* Cover image */}
        <div className="aspect-[16/9] bg-gray-100 overflow-hidden flex-shrink-0">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title || ''}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          {/* Category + read time */}
          <div className="flex items-center justify-between mb-3">
            {post.category && (
              <span className="text-xs font-bold uppercase tracking-widest text-red-600">{post.category}</span>
            )}
            {post.readTime && (
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Clock className="w-3 h-3" />
                {post.readTime} min read
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-red-600 transition-colors duration-200 line-clamp-2">
            {post.title || 'Untitled'}
          </h3>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-5 pt-5 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Calendar className="w-3 h-3" />
              {formatDate(post.publishedDate || post._createdDate)}
            </div>
            <span className="text-red-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
              Read <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </AnimatedElement>
  );
}

/* ─── Featured card — full width ─────────────────────────────────────────── */
function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <AnimatedElement direction="up">
      <Link
        to={postUrl(post)}
        className="group grid md:grid-cols-2 bg-[#0C0C0C] rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-black/30"
      >
        {/* Image */}
        <div className="aspect-[4/3] md:aspect-auto bg-gray-900 overflow-hidden min-h-[280px]">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title || ''}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900" />
          )}
        </div>

        {/* Text */}
        <div className="flex flex-col justify-between p-10 md:p-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {post.category || 'Featured'}
              </span>
              {post.readTime && (
                <span className="text-white/30 text-xs flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.readTime} min
                </span>
              )}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4 group-hover:text-red-400 transition-colors duration-300">
              {post.title || 'Untitled'}
            </h2>
            {post.excerpt && (
              <p className="text-white/50 text-base leading-relaxed line-clamp-3">{post.excerpt}</p>
            )}
          </div>
          <div className="flex items-center justify-between mt-8 pt-8 border-t border-white/10">
            <div>
              {post.author && <p className="text-white font-medium text-sm">{post.author}</p>}
              <p className="text-white/30 text-xs mt-0.5">{formatDate(post.publishedDate || post._createdDate)}</p>
            </div>
            <span className="text-red-500 font-semibold text-sm flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200">
              Read Article <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </AnimatedElement>
  );
}

/* ─── Empty state ────────────────────────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="col-span-3 py-24 flex flex-col items-center text-center">
      <div className="w-20 h-20 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">No posts yet</h3>
      <p className="text-gray-500 text-sm max-w-xs">
        Blog posts added through the Wix CMS editor will appear here automatically.
      </p>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    BaseCrudService.getAll<BlogPost>('blogPosts')
      .then(res => setPosts((res.items || []).filter(p => p.published !== false)))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-paragraph overflow-x-hidden">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-white pt-32 pb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement>
            <span className="text-red-600 text-sm font-bold uppercase tracking-widest">GeeGoals Blog</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mt-3 leading-tight">
              Insights on Banking,<br />
              <span className="text-gray-400 font-normal">Business & Growth.</span>
            </h1>
            <p className="text-gray-500 text-lg mt-5 max-w-xl">
              Real stories, practical advice, and financial education for small business owners and entrepreneurs.
            </p>
          </AnimatedElement>
        </div>
      </section>

      {/* ── CONTENT ──────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            /* Skeleton */
            <div className="space-y-8">
              <div className="rounded-3xl bg-gray-200 animate-pulse h-80" />
              <div className="grid md:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="rounded-3xl bg-gray-200 animate-pulse h-72" />
                ))}
              </div>
            </div>
          ) : posts.length === 0 ? (
            <div className="grid md:grid-cols-3">
              <EmptyState />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured */}
              {featured && <FeaturedCard post={featured} />}

              {/* Grid */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((post, i) => (
                    <BlogCard key={post._id} post={post} delay={i * 80} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
