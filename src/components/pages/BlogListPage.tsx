import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BaseCrudService } from '@/integrations';
import { Image } from '@/components/ui/image';
import { Heart, MessageCircle, Eye } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
  category?: string;
  status?: string;
  multireference?: BlogCategory[];
}

export default function BlogListPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasNext, setHasNext] = useState(false);
  const [skip, setSkip] = useState(0);
  const { getInteraction } = useBlogInteractionStore();

  useEffect(() => {
    loadData();
  }, [selectedCategory]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // Load categories
      const categoriesResult = await BaseCrudService.getAll<BlogCategory>('blogcategories', [], { limit: 100 });
      const sortedCategories = (categoriesResult.items || []).sort((a, b) => 
        (a.displayOrder || 0) - (b.displayOrder || 0)
      );
      setCategories(sortedCategories);

      // Load posts with multi-reference categories
      let postsResult;
      if (selectedCategory) {
        postsResult = await BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] }, { limit: 12, skip: 0 });
        postsResult.items = (postsResult.items || []).filter(
          post => post.status === 'Published' && post.multireference?.some(cat => cat.name === selectedCategory)
        );
      } else {
        postsResult = await BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] }, { limit: 12, skip: 0 });
        postsResult.items = (postsResult.items || []).filter(post => post.status === 'Published');
      }

      setPosts(postsResult.items || []);
      setHasNext(postsResult.hasNext || false);
      setSkip(0);
    } catch (error) {
      console.error('Error loading blog data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = async () => {
    try {
      const newSkip = skip + 12;
      let postsResult;
      if (selectedCategory) {
        postsResult = await BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] }, { limit: 12, skip: newSkip });
        postsResult.items = (postsResult.items || []).filter(
          post => post.status === 'Published' && post.multireference?.some(cat => cat.name === selectedCategory)
        );
      } else {
        postsResult = await BaseCrudService.getAll<BlogPost>('blogposts', { multiRef: ['multireference'] }, { limit: 12, skip: newSkip });
        postsResult.items = (postsResult.items || []).filter(post => post.status === 'Published');
      }

      setPosts([...posts, ...(postsResult.items || [])]);
      setHasNext(postsResult.hasNext || false);
      setSkip(newSkip);
    } catch (error) {
      console.error('Error loading more posts:', error);
    }
  };

  const mainCategories = categories.slice(0, 3);
  const moreCategories = categories.slice(3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-r from-primary to-accent py-16 md:py-24">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Our Blog
            </h1>
            <p className="font-paragraph text-lg text-white/90">
              Insights, tips, and stories from our team
            </p>
          </div>
        </section>

        {/* Category Navigation */}
        <section className="w-full border-b border-gray-200 sticky top-0 bg-white z-10">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            <div className="flex items-center gap-2 overflow-x-auto py-4">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full whitespace-nowrap font-paragraph text-sm transition-colors ${
                  selectedCategory === null
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-secondary hover:bg-gray-200'
                }`}
              >
                All Posts
              </button>

              {mainCategories.map(cat => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat.name || '')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap font-paragraph text-sm transition-colors ${
                    selectedCategory === cat.name
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-secondary hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}

              {moreCategories.length > 0 && (
                <div className="relative group">
                  <button className="px-4 py-2 rounded-full whitespace-nowrap font-paragraph text-sm bg-gray-100 text-secondary hover:bg-gray-200 transition-colors">
                    More ▼
                  </button>
                  <div className="absolute right-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    {moreCategories.map(cat => (
                      <button
                        key={cat._id}
                        onClick={() => setSelectedCategory(cat.name || '')}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 font-paragraph text-sm first:rounded-t-lg last:rounded-b-lg"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="w-full py-12 md:py-20">
          <div className="max-w-[100rem] mx-auto px-4 md:px-8">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 h-48 rounded-lg mb-4" />
                    <div className="bg-gray-200 h-4 rounded mb-2" />
                    <div className="bg-gray-200 h-4 rounded w-3/4" />
                  </div>
                ))}
              </div>
            ) : posts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {posts.map(post => (
                    <Link
                      key={post._id}
                      to={`/blog/${post.slug}`}
                      className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all hover:shadow-lg"
                    >
                      {/* Featured Image */}
                      {post.featuredImage && (
                        <div className="relative h-48 overflow-hidden bg-gray-100">
                          <Image
                            src={post.featuredImage}
                            alt={post.title || 'Blog post'}
                            width={400}
                            height={200}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}

                      <div className="p-6">
                        {/* Author Info */}
                        <div className="flex items-center gap-3 mb-4">
                          {post.authorPhoto && (
                            <Image
                              src={post.authorPhoto}
                              alt={post.authorName || 'Author'}
                              width={40}
                              height={40}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          )}
                          <div className="flex-1">
                            <p className="font-paragraph text-sm font-semibold text-secondary">
                              {post.authorName}
                            </p>
                            <p className="font-paragraph text-xs text-gray-500">
                              {moment(post.publishedDate).format('MMM DD, YYYY')}
                            </p>
                          </div>
                        </div>

                        {/* Meta Info */}
                        <div className="flex items-center gap-3 mb-3 text-xs text-gray-600 font-paragraph">
                          <span className="flex items-center gap-1">
                            <Eye size={14} />
                            {getInteraction(post._id).views}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle size={14} />
                            {getInteraction(post._id).comments}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart size={14} />
                            {getInteraction(post._id).likes}
                          </span>
                          <span>{post.readingTime || 5} min read</span>
                        </div>

                        {/* Title */}
                        <h3 className="font-heading text-lg font-bold text-secondary mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>

                        {/* Summary */}
                        <p className="font-paragraph text-sm text-gray-600 line-clamp-2 mb-4">
                          {post.summary}
                        </p>

                        {/* Category Badges */}
                        {post.multireference && post.multireference.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {post.multireference.map(cat => (
                              <div key={cat._id} className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-paragraph font-semibold">
                                {cat.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Load More Button */}
                {hasNext && (
                  <div className="flex justify-center">
                    <button
                      onClick={loadMore}
                      className="px-8 py-3 bg-primary text-white rounded-lg font-paragraph font-semibold hover:bg-accent transition-colors"
                    >
                      Load More Posts
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="font-paragraph text-lg text-gray-600">
                  No posts found in this category.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
