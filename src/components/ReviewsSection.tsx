import { useEffect, useState } from 'react';
import { BaseCrudService } from '@/integrations';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Image } from '@/components/ui/image';
import { Star } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Review {
  _id: string;
  rating?: number;
  reviewerName?: string;
  reviewContent?: string;
  reviewDate?: Date | string;
  isApproved?: boolean;
  reviewerPhoto?: string;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setIsLoading(true);
      const result = await BaseCrudService.getAll<Review>('reviews');
      
      // Filter approved reviews and sort by date (newest first)
      const approvedReviews = (result.items || [])
        .filter(review => review.isApproved !== false)
        .sort((a, b) => {
          const dateA = new Date(a.reviewDate || 0).getTime();
          const dateB = new Date(b.reviewDate || 0).getTime();
          return dateB - dateA;
        });
      
      setReviews(approvedReviews);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderStars = (rating?: number) => {
    if (!rating) return null;
    const stars = Array.from({ length: 5 }, (_, i) => i < rating);
    
    return (
      <div className="flex gap-1">
        {stars.map((filled, i) => (
          <Star
            key={i}
            size={16}
            className={filled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  const formatDate = (date?: Date | string) => {
    if (!date) return '';
    try {
      return format(new Date(date), 'dd MMM yyyy', { locale: es });
    } catch {
      return '';
    }
  };

  if (isLoading) {
    return (
      <section className="w-full py-16 px-4 bg-white">
        <div className="max-w-[100rem] mx-auto">
          <div className="flex justify-center">
            <LoadingSpinner />
          </div>
        </div>
      </section>
    );
  }

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section id="reviews" className="w-full py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-[100rem] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-secondary mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="font-paragraph text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre las experiencias y testimonios de quienes han confiado en nosotros
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              {/* Rating Stars */}
              <div className="mb-3">
                {renderStars(review.rating)}
              </div>

              {/* Review Content */}
              <p className="font-paragraph text-gray-700 mb-4 line-clamp-4">
                "{review.reviewContent}"
              </p>

              {/* Reviewer Info */}
              <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                {review.reviewerPhoto && (
                  <Image
                    src={review.reviewerPhoto}
                    alt={review.reviewerName || 'Reviewer'}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                  />
                )}
                <div>
                  <p className="font-heading font-semibold text-secondary mb-1">
                    {review.reviewerName}
                  </p>
                  <p className="font-paragraph text-sm text-gray-500">
                    {formatDate(review.reviewDate)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CMS Management Notice */}
        <div className="mt-12 text-center">
          <p className="font-paragraph text-sm text-gray-500">
            ✏️ Gestiona los reviews desde el{' '}
            <a
              href="https://manage.wix.com/dashboard/8af104ed-4296-4c0d-9937-31a55cba7b48/database"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              CMS
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
