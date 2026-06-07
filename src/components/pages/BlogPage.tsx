import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { BlogPosts as BlogPost, BlogCategories } from '@/entities';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ChevronDown, Eye, MessageCircle, Heart, SlidersHorizontal, X } from 'lucide-react';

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

function getCategory(post: BlogPost): string | undefined {
  return (post as any).multireference?.[0]?.name || post.category;
}

/* ─── Blog card  grid item ──────────────────────────────────────────────── */
function BlogCard({ post, delay = 0, index = 0 }: { post: BlogPost; delay?: number; index?: number }) {
  const cat = getCategory(post);
  return (
    <AnimatedElement direction="up" delay={delay} className="h-full">
      <Link to={postUrl(post)} className="group h-full flex flex-col bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/60">

        {/* Cover image */}
        <div className="aspect-[16/9] bg-gray-100 overflow-hidden flex-shrink-0">
          {post.featuredImage ? (
            <Image src={post.featuredImage} alt={post.title || ''} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <PlaceholderImage index={index + 1} />
          )}
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-3 sm:p-6">

          {/* Author row */}
          <div className="flex items-center gap-2 mb-2 sm:mb-4">
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
              {post.authorPhoto ? (
                <Image src={post.authorPhoto} alt={post.authorName || ''} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-bold text-gray-500">
                  {(post.authorName || 'G').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight truncate">{post.authorName || 'GeeGoals'}</p>
              <p className="text-[10px] sm:text-xs text-gray-400 truncate">{formatDate(post.publishedDate || post._createdDate)}</p>
            </div>
          </div>

          {/* Engagement metrics — hidden on mobile */}
          <div className="hidden sm:flex items-center gap-4 mb-4 text-xs text-gray-400">
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {post.viewsCount ?? 0}</span>
            <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {post.commentsCount ?? 0}</span>
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" /> {post.likesCount ?? 0}</span>
            {post.readingTime && (
              <span className="flex items-center gap-1 ml-auto"><Clock className="w-3.5 h-3.5" /> {post.readingTime} min read</span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xs sm:text-base font-bold text-gray-900 mb-1 sm:mb-2 leading-snug group-hover:text-red-600 transition-colors duration-200 line-clamp-2">
            {post.title || 'Untitled'}
          </h3>

          {/* Summary — hidden on mobile */}
          {post.summary && (
            <p className="hidden sm:block text-gray-400 text-sm leading-relaxed line-clamp-2 flex-1 mb-4">{post.summary}</p>
          )}

          {/* Footer: category pill + read */}
          <div className="flex items-center justify-between pt-2 sm:pt-4 border-t border-gray-100 mt-auto gap-1">
            {cat ? (
              <span className="min-w-0 truncate bg-red-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wide px-2 sm:px-3 py-0.5 sm:py-1 rounded-full max-w-[55%]">{cat}</span>
            ) : <span />}
            <span className="flex-shrink-0 text-red-600 text-xs sm:text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
              Read <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
          </div>

        </div>
      </Link>
    </AnimatedElement>
  );
}

/* ─── Featured card  full width ─────────────────────────────────────────── */
function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <AnimatedElement direction="up">
      <Link
        to={postUrl(post)}
        className="group grid md:grid-cols-2 bg-[#0C0C0C] rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_64px_rgba(0,0,0,0.2)] border border-gray-100"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] md:aspect-auto bg-gray-900 overflow-hidden min-h-[280px]">
          {post.featuredImage ? (
            <Image
              src={post.featuredImage}
              alt={post.title || ''}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
            />
          ) : (
            <PlaceholderImage index={0} />
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-between p-6 md:p-10 lg:p-12 bg-white">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {getCategory(post) || 'Featured'}
              </span>
              {post.readingTime && (
                <span className="text-gray-400 text-xs flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.readingTime} min
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
              {post.title || 'Untitled'}
            </h2>
            {post.summary && (
              <p className="text-gray-500 text-base leading-relaxed line-clamp-3">{post.summary}</p>
            )}
          </div>
          <div className="flex items-center justify-between mt-8 pt-8 border-t border-gray-100">
            <div>
              {post.authorName && <p className="text-gray-900 font-medium text-sm">{post.authorName}</p>}
              <p className="text-gray-400 text-xs mt-0.5">{formatDate(post.publishedDate || post._createdDate)}</p>
            </div>
            <span className="flex items-center gap-2 bg-gray-900 group-hover:bg-gray-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300">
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
    summary: 'Traditional bank loans are slow and hard to qualify for. Asset-backed lending lets you unlock capital tied up in your existing assets  here\'s how it works and when it makes sense.',
    category: 'Business Finance',
    authorName: 'Yosmel Gonzalez',
    readingTime: 6,
    publishedDate: '2026-04-15',
    status: 'Published',
  },
  {
    _id: 'sample-2',
    title: 'Understanding Digital Asset Collateral: A Guide for Entrepreneurs',
    slug: 'sample-2',
    summary: 'Crypto and digital assets can now serve as collateral for real business loans. We break down how lenders evaluate digital holdings and what you need to know before applying.',
    category: 'Digital Assets',
    authorName: 'Yosmel Gonzalez',
    readingTime: 5,
    publishedDate: '2026-04-02',
    status: 'Published',
  },
  {
    _id: 'sample-3',
    title: '5 Financial Mistakes New Business Owners Make (And How to Avoid Them)',
    slug: 'sample-3',
    summary: 'From mixing personal and business finances to ignoring cash flow forecasting  these five common mistakes can derail even the most promising startups. Learn how to sidestep them early.',
    category: 'Financial Education',
    authorName: 'Yosmel Gonzalez',
    readingTime: 4,
    publishedDate: '2026-03-20',
    status: 'Published',
  },
  {
    _id: 'sample-4',
    title: 'Why Your Credit Score Isn\'t the Whole Picture When Seeking Business Funding',
    slug: 'sample-4',
    summary: 'Lenders look at far more than your FICO score. Revenue trends, collateral, industry risk, and cash flow all play a role. Here\'s how to present your business in the best light.',
    category: 'Business Finance',
    authorName: 'Yosmel Gonzalez',
    readingTime: 7,
    publishedDate: '2026-03-05',
    status: 'Published',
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
  const [activeCategory, setActiveCategory] = useState('All Posts');
  const [allCategories, setAllCategories] = useState<string[]>([]);
  const [showMore, setShowMore] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledDown(window.scrollY > 180);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    Promise.all([
      BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] }),
      BaseCrudService.getAll<BlogCategories>('blogcategories'),
    ]).then(([postsRes, catsRes]) => {
      const live = (postsRes.items || []).filter(p => p.status === 'Published');
      setPosts(live.length > 0 ? live : SAMPLE_POSTS);
      const cats = (catsRes.items || [])
        .filter(c => c.name)
        .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99))
        .map(c => c.name as string);
      setAllCategories(cats.length > 0 ? cats : Array.from(new Set((live.length > 0 ? live : SAMPLE_POSTS).map(getCategory).filter(Boolean) as string[])));
    }).catch(() => {
      setPosts(SAMPLE_POSTS);
      setAllCategories(Array.from(new Set(SAMPLE_POSTS.map(getCategory).filter(Boolean) as string[])));
    }).finally(() => setLoading(false));
  }, []);

  const categories = ['All Posts', ...allCategories];

  const filtered = activeCategory === 'All Posts' ? posts : posts.filter(p => getCategory(p) === activeCategory);
  const featured = activeCategory === 'All Posts' ? filtered[0] ?? null : null;
  const rest = activeCategory === 'All Posts' ? filtered.slice(1) : filtered;

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-paragraph overflow-x-hidden">
      <Header forceDark />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-white pt-24 sm:pt-28 md:pt-32 pb-10 md:pb-16 border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">

            {/* Text */}
            <AnimatedElement direction="left" className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-white/70 text-xs tracking-widest uppercase font-semibold">Lending Insights</span>
              </div>
              <h1 className="text-5xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Lending<br />
                <span className="text-gray-400 font-normal">Educational Articles.</span>
              </h1>
              <p className="text-gray-500 text-lg mt-6 max-w-xl leading-relaxed">
                Welcome to our resource hub on mastering Business Debt. We believe that knowledge is your strongest ally in navigating financial challenges.
              </p>
            </AnimatedElement>

            {/* Newspaper illustration */}
            <AnimatedElement direction="right" className="flex-shrink-0 w-48 sm:w-64 md:w-80 lg:w-96">
              <style>{`
                @keyframes newspaper-float {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-14px); }
                }
                .newspaper-float { animation: newspaper-float 4s ease-in-out infinite; }
              `}</style>
              <div className="newspaper-float">
              <div className="relative select-none">
                {/* Shadow paper behind */}
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-gray-200/70" style={{ transform: 'rotate(4deg) translate(10px, 8px)' }} />
                {/* Main newspaper */}
                <div className="relative bg-white border border-gray-200 rounded-lg shadow-xl p-5 pt-4" style={{ transform: 'rotate(-2deg)' }}>
                  {/* Masthead */}
                  <div className="border-b-2 border-gray-800 pb-2 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="h-1.5 bg-gray-300 rounded w-16" />
                      <div className="h-1.5 bg-gray-300 rounded w-16" />
                    </div>
                    <h3 className="text-center text-2xl font-black tracking-widest text-gray-900 font-serif">NEWS</h3>
                    <div className="flex items-center justify-between mt-1">
                      <div className="h-1 bg-gray-200 rounded w-20" />
                      <div className="h-1 bg-gray-200 rounded w-20" />
                    </div>
                  </div>
                  {/* Headline */}
                  <div className="mb-3">
                    <div className="h-2 bg-gray-800 rounded w-full mb-1" />
                    <div className="h-2 bg-gray-800 rounded w-5/6 mb-1" />
                    <div className="h-2 bg-gray-700 rounded w-4/6" />
                  </div>
                  {/* Two columns */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* Left col  image placeholder + text */}
                    <div>
                      <div className="bg-gray-200 rounded aspect-square mb-2 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                        </svg>
                      </div>
                      {[1,0.9,0.8,0.7,0.6].map((w,i) => (
                        <div key={i} className="h-1.5 bg-gray-200 rounded mb-1" style={{ width: `${w * 100}%` }} />
                      ))}
                    </div>
                    {/* Right col  text lines */}
                    <div className="space-y-1 pt-1">
                      {[1,0.9,1,0.85,0.7,1,0.9,0.8,1,0.6].map((w,i) => (
                        <div key={i} className="h-1.5 rounded" style={{ width: `${w * 100}%`, backgroundColor: i < 3 ? '#9ca3af' : '#d1d5db' }} />
                      ))}
                      {/* Mini bar chart */}
                      <div className="flex items-end gap-0.5 pt-2 h-8">
                        {[40,65,50,80,60,90,70].map((h,i) => (
                          <div key={i} className="flex-1 bg-gray-400 rounded-sm" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Footer text lines */}
                  <div className="mt-3 pt-2 border-t border-gray-100 grid grid-cols-2 gap-2">
                    {[1, 0.7, 0.9, 0.6].map((w, i) => (
                      <div key={i} className="h-1.5 bg-gray-200 rounded" style={{ width: `${w * 100}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              </div>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* ── CATEGORY FILTER BAR ──────────────────────────────────────── */}
      {!loading && (
        <div className="bg-white border-b border-gray-100 sticky top-[64px] z-30">
          <div className="max-w-7xl mx-auto px-6">

            {/* Mobile: solo All Posts + More */}
            <div className="flex md:hidden items-center gap-2 py-3">
              <button
                onClick={() => setActiveCategory('All Posts')}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === 'All Posts' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All Posts
              </button>
              {allCategories.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowMore(v => !v)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                      activeCategory !== 'All Posts' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {activeCategory !== 'All Posts' ? 'Filtered' : 'More'} <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {showMore && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)} />
                      <div className="absolute top-full left-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 z-50 w-[min(320px,calc(100vw-3rem))] grid grid-cols-1 gap-1">
                        {allCategories.map((cat: string) => (
                          <button
                            key={cat}
                            onClick={() => { setActiveCategory(cat); setShowMore(false); }}
                            className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors hover:bg-gray-50 ${
                              activeCategory === cat ? 'text-red-600 font-semibold bg-red-50' : 'text-gray-700'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Desktop: primeras 4 + More para el resto */}
            <div className="hidden md:flex items-center gap-2 py-3 flex-wrap">
              {categories.slice(0, 4).map((cat: string) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
              {categories.length > 4 && (
                <div className="relative">
                  <button
                    onClick={() => setShowMore(v => !v)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                      categories.slice(4).includes(activeCategory) ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    More <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {showMore && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)} />
                      <div className="absolute top-full left-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl p-2 z-50 w-[min(420px,calc(100vw-3rem))] grid grid-cols-1 sm:grid-cols-2 gap-1">
                        {categories.slice(4).map((cat: string) => (
                          <button
                            key={cat}
                            onClick={() => { setActiveCategory(cat); setShowMore(false); }}
                            className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors hover:bg-gray-50 ${
                              activeCategory === cat ? 'text-red-600 font-semibold bg-red-50' : 'text-gray-700'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ── FLOATING FILTER BUTTON (móvil, aparece al hacer scroll) ── */}
      {!loading && (
        <div className={`fixed bottom-6 right-5 z-40 md:hidden transition-all duration-300 ${scrolledDown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
          <button
            onClick={() => setShowMobileFilter(true)}
            className="flex items-center gap-2 bg-gray-900 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl font-semibold text-sm"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {activeCategory !== 'All Posts' ? 'Filtered' : 'Filter'}
          </button>
        </div>
      )}

      {/* ── MOBILE FILTER BOTTOM SHEET ───────────────────────────────── */}
      {showMobileFilter && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setShowMobileFilter(false)} />
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl md:hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Filter by Category</h3>
              <button onClick={() => setShowMobileFilter(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[60vh]">
              {categories.map((cat: string) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setShowMobileFilter(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors mb-1 ${
                    activeCategory === cat ? 'text-red-600 font-semibold bg-red-50' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="h-6" />
          </div>
        </>
      )}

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
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No posts in this category yet.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured (only when showing all posts) */}
              {featured && <FeaturedCard post={featured} />}

              {/* Grid */}
              {rest.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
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
