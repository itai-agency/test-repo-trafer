import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { BlogPost } from '@/entities';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';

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

/* ─── Rich text renderer ─────────────────────────────────────────────────── */
function RichContent({ content }: { content: string }) {
  return (
    <div
      className="prose prose-lg max-w-none
        prose-headings:font-bold prose-headings:text-gray-900 prose-headings:leading-tight
        prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
        prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
        prose-p:text-gray-600 prose-p:leading-relaxed prose-p:my-4
        prose-a:text-red-600 prose-a:no-underline hover:prose-a:underline
        prose-strong:text-gray-900 prose-strong:font-semibold
        prose-ul:text-gray-600 prose-ol:text-gray-600
        prose-li:my-1
        prose-blockquote:border-l-4 prose-blockquote:border-red-600 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-500
        prose-img:rounded-2xl prose-img:shadow-lg"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}

/* ─── Skeleton ───────────────────────────────────────────────────────────── */
function Skeleton() {
  return (
    <div className="animate-pulse space-y-8 max-w-3xl mx-auto">
      <div className="h-8 bg-gray-200 rounded-full w-1/3" />
      <div className="h-12 bg-gray-200 rounded-2xl w-full" />
      <div className="h-6 bg-gray-200 rounded-full w-1/2" />
      <div className="aspect-video bg-gray-200 rounded-3xl" />
      <div className="space-y-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`h-4 bg-gray-200 rounded-full ${i % 3 === 2 ? 'w-3/4' : 'w-full'}`} />
        ))}
      </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    if (!slug) { navigate('/blog', { replace: true }); return; }

    BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] })
      .then(res => {
        const all = res.items || [];
        const found = all.find(p => (p.slug || p._id) === slug && p.status === 'Published');
        if (found) {
          setPost(found);
          setTimeout(() => setHeroReady(true), 100);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug, navigate]);

  const heroStyle = (delay: number): React.CSSProperties => ({
    transition: 'opacity 900ms ease-out, transform 900ms ease-out',
    transitionDelay: heroReady ? `${delay}ms` : '0ms',
    opacity: heroReady ? 1 : 0,
    transform: heroReady ? 'translateY(0)' : 'translateY(20px)',
  });

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-paragraph overflow-x-hidden">
      <Header forceDark />

      <main className="pt-24">
        {loading ? (
          <div className="max-w-3xl mx-auto px-6 py-16">
            <Skeleton />
          </div>
        ) : notFound || !post ? (
          <div className="max-w-3xl mx-auto px-6 py-32 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Post not found</h2>
            <p className="text-gray-500 mb-8">This article may have been moved or removed.</p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-red-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
          </div>
        ) : (
          <>
            {/* ── HERO ──────────────────────────────────────────────────── */}
            <section className="bg-white border-b border-gray-100 pb-12">
              <div className="max-w-3xl mx-auto px-6 pt-12">

                {/* Back link */}
                <div style={heroStyle(0)}>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-8"
                  >
                    <ArrowLeft className="w-4 h-4" /> All articles
                  </Link>
                </div>

                {/* Category + read time */}
                <div className="flex items-center gap-3 mb-5" style={heroStyle(80)}>
                  {post.category && (
                    <span className="bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  )}
                  {post.readTime && (
                    <span className="text-gray-400 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime} min read
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6" style={heroStyle(160)}>
                  {post.title || 'Untitled'}
                </h1>

                {/* Excerpt */}
                {post.excerpt && (
                  <p className="text-xl text-gray-500 leading-relaxed mb-8" style={heroStyle(240)}>
                    {post.excerpt}
                  </p>
                )}

                {/* Meta row */}
                <div className="flex items-center gap-6 text-sm text-gray-400 pb-10 border-b border-gray-100" style={heroStyle(300)}>
                  {post.author && (
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.publishedDate || post._createdDate)}
                  </span>
                </div>
              </div>
            </section>

            {/* ── COVER IMAGE ───────────────────────────────────────────── */}
            {post.coverImage && (
              <div className="max-w-5xl mx-auto px-6 -mt-0 pt-10">
                <AnimatedElement direction="up">
                  <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-gray-300/40">
                    <Image
                      src={post.coverImage}
                      alt={post.title || ''}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </AnimatedElement>
              </div>
            )}

            {/* ── BODY ──────────────────────────────────────────────────── */}
            <article className="max-w-3xl mx-auto px-6 py-16">
              <AnimatedElement direction="up" delay={100}>
                {post.richcontent ? (
                  <RichContent content={post.richcontent} />
                ) : (
                  <div className="py-16 text-center">
                    <p className="text-gray-400 text-sm">No content available for this article yet.</p>
                  </div>
                )}
              </AnimatedElement>
            </article>

            {/* ── BACK CTA ──────────────────────────────────────────────── */}
            <div className="max-w-3xl mx-auto px-6 pb-24">
              <AnimatedElement direction="up">
                <div className="border-t border-gray-200 pt-10 flex items-center justify-between">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back to Blog
                  </Link>
                  <span className="text-xs text-gray-400">{formatDate(post.publishedDate || post._createdDate)}</span>
                </div>
              </AnimatedElement>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
