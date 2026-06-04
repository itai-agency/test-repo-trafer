import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { BlogPosts as BlogPost } from '@/entities';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';
import { Image } from '@/components/ui/image';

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

/* ─── Wix Ricos renderer ─────────────────────────────────────────────────── */
function renderRicosNode(node: any, key: number | string): React.ReactNode {
  if (!node) return null;
  const children: any[] = node.nodes || [];

  switch (node.type) {
    case 'TEXT': {
      const { text = '', decorations = [] } = node.textData || {};
      if (!text) return null;
      let el: React.ReactNode = text;
      decorations.forEach((dec: any, di: number) => {
        switch (dec.type) {
          case 'BOLD': el = <strong key={di}>{el}</strong>; break;
          case 'ITALIC': el = <em key={di}>{el}</em>; break;
          case 'UNDERLINE': el = <u key={di}>{el}</u>; break;
          case 'LINK': {
            const href = dec.linkData?.link?.url || '#';
            el = <a key={di} href={href} className="text-red-600 hover:underline" target="_blank" rel="noopener noreferrer">{el}</a>;
            break;
          }
        }
      });
      return <React.Fragment key={key}>{el}</React.Fragment>;
    }
    case 'PARAGRAPH':
      return (
        <p key={key} className="mb-5 text-gray-700 leading-relaxed text-lg">
          {children.map((c, i) => renderRicosNode(c, i))}
        </p>
      );
    case 'HEADING': {
      const level = node.headingData?.level ?? 2;
      const Tag = `h${level}` as keyof JSX.IntrinsicElements;
      const sizeClass = ({ 1: 'text-4xl', 2: 'text-3xl', 3: 'text-2xl', 4: 'text-2xl', 5: 'text-xl', 6: 'text-lg' } as Record<number, string>)[level] ?? 'text-2xl';
      return (
        <Tag key={key} className={`${sizeClass} font-bold text-gray-900 mt-10 mb-4 leading-tight`}>
          {children.map((c, i) => renderRicosNode(c, i))}
        </Tag>
      );
    }
    case 'ORDERED_LIST':
      return (
        <div key={key} style={{ paddingLeft: '2.5rem', marginBottom: '1.25rem' }}>
          <ol style={{ listStyleType: 'decimal', listStylePosition: 'outside', paddingLeft: '1.25rem' }} className="space-y-2 text-gray-700 text-lg">
            {children.map((c, i) => renderRicosNode(c, i))}
          </ol>
        </div>
      );
    case 'UNORDERED_LIST':
    case 'BULLETED_LIST':
    case 'BULLET_LIST':
      return (
        <div key={key} style={{ paddingLeft: '2.5rem', marginBottom: '1.25rem' }}>
          <ul style={{ listStyleType: 'disc', listStylePosition: 'outside', paddingLeft: '1.25rem' }} className="space-y-2 text-gray-700 text-lg">
            {children.map((c, i) => renderRicosNode(c, i))}
          </ul>
        </div>
      );
    case 'LIST_ITEM':
      return (
        <li key={key} style={{ lineHeight: '1.75' }}>
          {children.map((child: any, i: number) =>
            child?.type === 'PARAGRAPH'
              ? <React.Fragment key={i}>{(child.nodes || []).map((c: any, j: number) => renderRicosNode(c, `${i}-${j}`))}</React.Fragment>
              : renderRicosNode(child, i)
          )}
        </li>
      );
    case 'BLOCKQUOTE':
      return (
        <blockquote key={key} className="border-l-4 border-red-600 pl-6 italic text-gray-600 my-6 text-lg">
          {children.map((c, i) => renderRicosNode(c, i))}
        </blockquote>
      );
    case 'CODE_BLOCK':
      return (
        <pre key={key} className="bg-gray-100 rounded-xl p-4 overflow-x-auto my-6 text-sm font-mono">
          <code>{children.map((c, i) => renderRicosNode(c, i))}</code>
        </pre>
      );
    case 'DIVIDER':
      return <hr key={key} className="my-8 border-gray-200" />;
    case 'IMAGE': {
      const imgSrc = node.imageData?.image?.src;
      const src = imgSrc?.url
        || (imgSrc?.id ? `https://static.wixstatic.com/media/${imgSrc.id}` : '')
        || node.imageData?.src || '';
      const alt = node.imageData?.altText || node.imageData?.image?.captions?.plainText || '';
      const caption = node.imageData?.caption || node.imageData?.image?.captions?.plainText || '';
      return src ? (
        <figure key={key} className="my-8">
          <Image src={src} alt={alt} className="w-full h-auto rounded-2xl" loading="lazy" style={{ display: 'block' }} />
          {caption && (
            <figcaption className="text-sm text-gray-400 text-center mt-2 italic">{caption}</figcaption>
          )}
        </figure>
      ) : null;
    }
    default:
      if (node.type) console.log('[Ricos unknown type]', node.type, node);
      return children.length > 0
        ? <div key={key}>{children.map((c, i) => renderRicosNode(c, i))}</div>
        : null;
  }
}

function renderRichContent(content: any): React.ReactNode {
  if (!content) return null;
  if (typeof content === 'string') {
    try { return renderRichContent(JSON.parse(content)); }
    catch { return <div dangerouslySetInnerHTML={{ __html: content }} />; }
  }
  const nodes: any[] = content.nodes || content.document?.nodes || [];
  if (nodes.length === 0) return null;
  return <>{nodes.map((node, i) => renderRicosNode(node, i))}</>;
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
                  {post.readingTime && (
                    <span className="text-gray-400 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readingTime} min read
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6" style={heroStyle(160)}>
                  {post.title || 'Untitled'}
                </h1>

                {/* Excerpt */}
                {post.summary && (
                  <p className="text-xl text-gray-500 leading-relaxed mb-8" style={heroStyle(240)}>
                    {post.summary}
                  </p>
                )}

                {/* Meta row */}
                <div className="flex items-center gap-6 text-sm text-gray-400 pb-10 border-b border-gray-100" style={heroStyle(300)}>
                  {post.authorName && (
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {post.authorName}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.publishedDate || post._createdDate)}
                  </span>
                </div>
              </div>
            </section>


            {/* ── BODY ──────────────────────────────────────────────────── */}
            <article className="max-w-3xl mx-auto px-6 py-16">
              <AnimatedElement direction="up" delay={100}>
                {post.richcontent ? (
                  renderRichContent(post.richcontent)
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
