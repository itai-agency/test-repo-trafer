import { useState, useEffect } from 'react';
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

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="w-full h-96 md:h-[500px] overflow-hidden bg-gray-100">
            <Image
              src={post.featuredImage}
              alt={post.title || 'Blog post'}
              width={1200}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
        )}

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
            <div className="prose prose-lg max-w-none mb-12">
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
