import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BaseCrudService } from '@/integrations';
import { Image } from '@/components/ui/image';
import { Heart, MessageCircle, Eye, ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import moment from 'moment';
import { useBlogInteractionStore } from '@/stores/blogInteractionStore';

interface BlogCategory {
  _id: string;
  name?: string;
  slug?: string;
  displayOrder?: number;
}

interface BlogPost {
  _id: string;
  title?: string;
  slug?: string;
  featuredImage?: string;
  authorName?: string;
  authorPhoto?: string;
  publishedDate?: Date | string;
  readingTime?: number;
  summary?: string;
  richcontent?: any;
  category?: string;
  status?: string;
  multireference?: BlogCategory[];
}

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

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const { getInteraction, incrementViews } = useBlogInteractionStore();

  useEffect(() => {
    loadPost();
  }, [slug]);

  const loadPost = async () => {
    setIsLoading(true);
    setNotFound(false);
    try {
      // Fetch all posts with multi-reference categories and find by slug
      const result = await BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] }, { limit: 100 });
      const foundPost = (result.items || []).find(p => p.slug === slug && p.status === 'Published');

      if (!foundPost) {
        setNotFound(true);
        setIsLoading(false);
        return;
      }

      setPost(foundPost);
      
      // Increment views for this post
      incrementViews(foundPost._id);

      // Load related posts from same category
      const allPosts = result.items || [];
      const related = allPosts
        .filter(p => p.status === 'Published' && p.multireference?.some(cat => foundPost.multireference?.some(fcat => fcat._id === cat._id)) && p._id !== foundPost._id)
        .slice(0, 3);
      setRelatedPosts(related);
    } catch (error) {
      console.error('Error loading blog post:', error);
      setNotFound(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner />
        </main>
        <Footer />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 w-full">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8 py-20">
            <div className="text-center">
              <h1 className="font-heading text-3xl font-bold text-secondary mb-4">
                Post Not Found
              </h1>
              <p className="font-paragraph text-gray-600 mb-8">
                The blog post you're looking for doesn't exist or has been removed.
              </p>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-paragraph font-semibold hover:bg-accent transition-colors"
              >
                <ArrowLeft size={18} />
                Back to Blog
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Back Button */}
        <div className="w-full border-b border-gray-200">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8 py-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary hover:text-accent font-paragraph font-semibold transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Blog
            </Link>
          </div>
        </div>


        {/* Article Content */}
        <article className="w-full py-12 md:py-20">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary mb-4">
                {post.title}
              </h1>

              {/* Author & Meta Info */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  {post.authorPhoto && (
                    <Image
                      src={post.authorPhoto}
                      alt={post.authorName || 'Author'}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="font-paragraph font-semibold text-secondary">
                      {post.authorName}
                    </p>
                    <p className="font-paragraph text-sm text-gray-600">
                      {moment(post.publishedDate).format('MMMM DD, YYYY')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600 font-paragraph">
                  <span className="flex items-center gap-2">
                    <Eye size={16} />
                    {getInteraction(post._id).views} views
                  </span>
                  <span className="flex items-center gap-2">
                    <MessageCircle size={16} />
                    {getInteraction(post._id).comments} comments
                  </span>
                  <span className="flex items-center gap-2">
                    <Heart size={16} />
                    {getInteraction(post._id).likes} likes
                  </span>
                </div>
              </div>

              {/* Category & Reading Time */}
              <div className="flex items-center gap-4 mt-6 flex-wrap">
                {post.multireference && post.multireference.length > 0 && (
                  <>
                    {post.multireference.map(cat => (
                      <span key={cat._id} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-paragraph font-semibold">
                        {cat.name}
                      </span>
                    ))}
                  </>
                )}
                <span className="text-sm text-gray-600 font-paragraph">
                  {post.readingTime || 5} min read
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="mb-12">
              <div
                className="font-paragraph text-gray-700 leading-relaxed"
              >
                {renderRichContent(post.richcontent)}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-b border-gray-200 py-8 my-12">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-paragraph text-sm text-gray-600 mb-2">Interact with this post</p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => useBlogInteractionStore.getState().incrementLikes(post._id)}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Heart size={20} className="text-primary" />
                    </button>
                    <button 
                      onClick={() => useBlogInteractionStore.getState().incrementComments(post._id)}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <MessageCircle size={20} className="text-primary" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="w-full bg-gray-50 py-12 md:py-20">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8">
              <h2 className="font-heading text-3xl font-bold text-secondary mb-8">
                Related Posts
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map(relatedPost => (
                  <Link
                    key={relatedPost._id}
                    to={`/blog/${relatedPost.slug}`}
                    className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all hover:shadow-lg"
                  >
                    {relatedPost.featuredImage && (
                      <div className="relative h-48 overflow-hidden bg-gray-100">
                        <Image
                          src={relatedPost.featuredImage}
                          alt={relatedPost.title || 'Related post'}
                          width={400}
                          height={200}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="p-6">
                      <h3 className="font-heading text-lg font-bold text-secondary mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {relatedPost.title}
                      </h3>

                      <p className="font-paragraph text-sm text-gray-600 line-clamp-2 mb-4">
                        {relatedPost.summary}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 font-paragraph">
                          {moment(relatedPost.publishedDate).format('MMM DD, YYYY')}
                        </span>
                        <span className="text-xs text-gray-500 font-paragraph">
                          {relatedPost.readingTime || 5} min
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
