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
function renderRichContent(content: any): React.ReactNode {
  if (!content) return null;

  // If it's a string, render as HTML
  if (typeof content === 'string') {
    return <div dangerouslySetInnerHTML={{ __html: content }} />;
  }

  // If it's an object with nodes (Wix rich content format)
  if (content.nodes && Array.isArray(content.nodes)) {
    return (
      <div>
        {content.nodes.map((node: any, idx: number) => renderNode(node, idx))}
      </div>
    );
  }

  // If it's an object with blocks (alternative format)
  if (content.blocks && Array.isArray(content.blocks)) {
    return (
      <div>
        {content.blocks.map((block: any, idx: number) => renderNode(block, idx))}
      </div>
    );
  }

  // Fallback: try to render as string
  return <div>{String(content)}</div>;
}

function renderNode(node: any, key: number): React.ReactNode {
  if (!node) return null;

  // Handle text nodes
  if (node.type === 'text' || node.nodeType === 'TEXT') {
    return <span key={key}>{node.text || node.content || ''}</span>;
  }

  // Handle paragraph nodes
  if (node.type === 'paragraph' || node.nodeType === 'PARAGRAPH') {
    return (
      <p key={key} className="my-4">
        {node.children ? node.children.map((child: any, idx: number) => renderNode(child, idx)) : node.text || node.content}
      </p>
    );
  }

  // Handle heading nodes
  if (node.type === 'heading' || node.nodeType === 'HEADING') {
    const level = node.level || 2;
    const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements;
    return (
      <HeadingTag key={key} className={`font-bold my-4 ${level === 1 ? 'text-2xl' : level === 2 ? 'text-xl' : 'text-lg'}`}>
        {node.children ? node.children.map((child: any, idx: number) => renderNode(child, idx)) : node.text || node.content}
      </HeadingTag>
    );
  }

  // Handle list nodes
  if (node.type === 'list' || node.nodeType === 'LIST') {
    const ListTag = node.style === 'ordered' ? 'ol' : 'ul';
    return (
      <ListTag key={key} className={`my-4 ${node.style === 'ordered' ? 'list-decimal' : 'list-disc'} pl-6`}>
        {node.children ? node.children.map((child: any, idx: number) => renderNode(child, idx)) : null}
      </ListTag>
    );
  }

  // Handle list item nodes
  if (node.type === 'list_item' || node.nodeType === 'LIST_ITEM') {
    return (
      <li key={key}>
        {node.children ? node.children.map((child: any, idx: number) => renderNode(child, idx)) : node.text || node.content}
      </li>
    );
  }

  // Handle image nodes
  if (node.type === 'image' || node.nodeType === 'IMAGE') {
    return (
      <div key={key} className="my-6">
        <Image
          src={node.src || node.url || ''}
          alt={node.alt || 'Image'}
          width={600}
          height={400}
          className="rounded-lg max-w-full h-auto"
        />
      </div>
    );
  }

  // Handle blockquote nodes
  if (node.type === 'blockquote' || node.nodeType === 'BLOCKQUOTE') {
    return (
      <blockquote key={key} className="border-l-4 border-primary pl-4 italic text-gray-600 my-4">
        {node.children ? node.children.map((child: any, idx: number) => renderNode(child, idx)) : node.text || node.content}
      </blockquote>
    );
  }

  // Handle code nodes
  if (node.type === 'code' || node.nodeType === 'CODE') {
    return (
      <pre key={key} className="bg-gray-100 p-4 rounded-lg overflow-x-auto my-4">
        <code>{node.text || node.content || ''}</code>
      </pre>
    );
  }

  // Handle divider/hr nodes
  if (node.type === 'divider' || node.nodeType === 'DIVIDER') {
    return <hr key={key} className="my-6 border-gray-300" />;
  }

  // Handle formatted text (bold, italic, etc.)
  if (node.text && node.marks) {
    let element: React.ReactNode = node.text;
    node.marks.forEach((mark: any) => {
      if (mark.type === 'bold') {
        element = <strong key={`${key}-bold`}>{element}</strong>;
      } else if (mark.type === 'italic') {
        element = <em key={`${key}-italic`}>{element}</em>;
      } else if (mark.type === 'underline') {
        element = <u key={`${key}-underline`}>{element}</u>;
      } else if (mark.type === 'link') {
        element = (
          <a key={`${key}-link`} href={mark.href} className="text-primary hover:underline">
            {element}
          </a>
        );
      }
    });
    return element;
  }

  // Fallback for unknown node types
  if (node.children) {
    return (
      <div key={key}>
        {node.children.map((child: any, idx: number) => renderNode(child, idx))}
      </div>
    );
  }

  return null;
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
