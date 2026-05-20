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
function BlogCard({ post, delay = 0, index = 0 }: { post: BlogPost; delay?: number; index?: number }) {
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
            <PlaceholderImage index={index + 1} />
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
        className="group grid md:grid-cols-2 bg-[#0C0C0C] rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_64px_rgba(0,0,0,0.4)]"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] md:aspect-auto bg-gray-900 overflow-hidden min-h-[280px]">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title || ''}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
            />
          ) : (
            <PlaceholderImage index={0} />
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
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
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
              {post.title || 'Untitled'}
            </h2>
            {post.excerpt && (
              <p className="text-white/50 text-base leading-relaxed line-clamp-3 group-hover:text-white/70 transition-colors duration-300">{post.excerpt}</p>
            )}
          </div>
          <div className="flex items-center justify-between mt-8 pt-8 border-t border-white/10">
            <div>
              {post.author && <p className="text-white font-medium text-sm">{post.author}</p>}
              <p className="text-white/30 text-xs mt-0.5">{formatDate(post.publishedDate || post._createdDate)}</p>
            </div>
            <span className="flex items-center gap-2 bg-white/10 group-hover:bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300">
              Read Article <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </AnimatedElement>
  );
}

/* ─── Sample posts shown while CMS is empty ──────────────────────────────── */
const SAMPLE_POSTS: BlogPost[] = [
  {
    _id: 'sample-1',
    title: 'How Small Businesses Can Use Asset-Backed Lending to Grow Faster',
    slug: 'sample-1',
    excerpt: 'Traditional bank loans are slow and hard to qualify for. Asset-backed lending lets you unlock capital tied up in your existing assets — here\'s how it works and when it makes sense.',
    category: 'Business Finance',
    author: 'Yosmel Gonzalez',
    readTime: 6,
    publishedDate: '2026-04-15',
    published: true,
  },
  {
    _id: 'sample-2',
    title: 'Understanding Digital Asset Collateral: A Guide for Entrepreneurs',
    slug: 'sample-2',
    excerpt: 'Crypto and digital assets can now serve as collateral for real business loans. We break down how lenders evaluate digital holdings and what you need to know before applying.',
    category: 'Digital Assets',
    author: 'Yosmel Gonzalez',
    readTime: 5,
    publishedDate: '2026-04-02',
    published: true,
  },
  {
    _id: 'sample-3',
    title: '5 Financial Mistakes New Business Owners Make (And How to Avoid Them)',
    slug: 'sample-3',
    excerpt: 'From mixing personal and business finances to ignoring cash flow forecasting — these five common mistakes can derail even the most promising startups. Learn how to sidestep them early.',
    category: 'Financial Education',
    author: 'Yosmel Gonzalez',
    readTime: 4,
    publishedDate: '2026-03-20',
    published: true,
  },
  {
    _id: 'sample-4',
    title: 'Why Your Credit Score Isn\'t the Whole Picture When Seeking Business Funding',
    slug: 'sample-4',
    excerpt: 'Lenders look at far more than your FICO score. Revenue trends, collateral, industry risk, and cash flow all play a role. Here\'s how to present your business in the best light.',
    category: 'Business Finance',
    author: 'Yosmel Gonzalez',
    readTime: 7,
    publishedDate: '2026-03-05',
    published: true,
  },
];

/* ─── Placeholder card image ─────────────────────────────────────────────── */
const CARD_GRADIENTS = [
  'from-red-500 to-red-800',
  'from-gray-700 to-gray-900',
  'from-red-700 to-gray-900',
  'from-gray-500 to-gray-800',
];

function PlaceholderImage({ index, className = '' }: { index: number; className?: string }) {
  return (
    <div className={`w-full h-full bg-gradient-to-br ${CARD_GRADIENTS[index % CARD_GRADIENTS.length]} flex items-center justify-center ${className}`}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-10 h-10 text-white/20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    BaseCrudService.getAll<BlogPost>('blogPosts')
      .then(res => {
        const live = (res.items || []).filter(p => p.published !== false);
        setPosts(live.length > 0 ? live : SAMPLE_POSTS);
      })
      .catch(() => setPosts(SAMPLE_POSTS))
      .finally(() => setLoading(false));
  }, []);

  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-paragraph overflow-x-hidden">
      <Header forceDark />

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
                    <BlogCard key={post._id} post={post} delay={i * 80} index={i} />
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
