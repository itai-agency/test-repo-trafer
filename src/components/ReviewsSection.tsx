import { useEffect, useRef, useState, useCallback } from 'react';
import { BaseCrudService } from '@/integrations';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Image } from '@/components/ui/image';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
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
  businessTypeName?: string;
}

const GAP = 20;

function getVisible(w: number) {
  if (w < 640) return 1;
  if (w < 1024) return 2;
  return 3;
}

const AVATAR_GRADIENTS = [
  'from-orange-500 to-red-500',
  'from-purple-500 to-indigo-600',
  'from-blue-500 to-cyan-500',
  'from-emerald-500 to-teal-600',
  'from-pink-500 to-rose-600',
  'from-amber-500 to-orange-600',
];

function getInitials(name?: string) {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function getGradient(name?: string) {
  if (!name) return AVATAR_GRADIENTS[0];
  return AVATAR_GRADIENTS[name.charCodeAt(0) % AVATAR_GRADIENTS.length];
}

function formatDate(date?: Date | string) {
  if (!date) return '';
  try { return format(new Date(date), 'MMM yyyy', { locale: es }); }
  catch { return ''; }
}

function ReviewCard({ review }: { review: Review }) {
  const rating = review.rating ?? 5;
  return (
    <div className="group relative overflow-hidden flex flex-col gap-5 bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-3 hover:scale-[1.01] h-full cursor-pointer">
      <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-red-50/70 pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, s) => (
            <Star key={s} className={`w-4 h-4 ${s < rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-100 text-gray-100'}`} />
          ))}
        </div>
        {review.reviewDate && (
          <span className="text-gray-300 text-xs font-medium">{formatDate(review.reviewDate)}</span>
        )}
      </div>
      <p className="text-gray-700 text-sm font-semibold leading-relaxed flex-1 line-clamp-5 relative z-10">
        "{review.reviewContent}"
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100 relative z-10">
        {review.reviewerPhoto ? (
          <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-gray-100">
            <Image src={review.reviewerPhoto} alt={review.reviewerName || ''} width={36} height={36} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${getGradient(review.reviewerName)} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
            {getInitials(review.reviewerName)}
          </div>
        )}
        <div className="text-gray-900 text-sm font-semibold leading-tight flex-1 group-hover:text-red-600 transition-colors duration-300">{review.reviewerName}</div>
        {review.businessTypeName && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full whitespace-nowrap">
            {review.businessTypeName}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [cardPx, setCardPx] = useState(0);
  const [visible, setVisible] = useState(3);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackIdxRef = useRef(0);
  const slidingRef = useRef(false);
  const stepRef = useRef(0);
  const visibleRef = useRef(3);

  useEffect(() => {
    BaseCrudService.getAll<Review>('reviews')
      .then(result => {
        const approved = (result.items || [])
          .filter(r => r.isApproved !== false)
          .sort((a, b) => new Date(b.reviewDate || 0).getTime() - new Date(a.reviewDate || 0).getTime());
        setReviews(approved);
      })
      .catch(e => console.error('Error loading reviews:', e))
      .finally(() => setIsLoading(false));
  }, []);

  const n = reviews.length;

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.offsetWidth;
      if (w === 0) return;
      const v = getVisible(w);
      visibleRef.current = v;
      setVisible(v);
      const cw = (w - GAP * (v - 1)) / v;
      setCardPx(cw);
      stepRef.current = cw + GAP;
      if (trackRef.current) {
        trackRef.current.style.transition = 'none';
        trackRef.current.style.transform = `translateX(-${trackIdxRef.current * stepRef.current}px)`;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (n === 0 || stepRef.current === 0) return;
    trackIdxRef.current = n;
    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
      trackRef.current.style.transform = `translateX(-${n * stepRef.current}px)`;
    }
  }, [n, cardPx]);

  const go = useCallback((dir: 'left' | 'right') => {
    if (slidingRef.current || n === 0 || stepRef.current === 0) return;
    slidingRef.current = true;

    const newIdx = trackIdxRef.current + (dir === 'right' ? 1 : -1);

    if (trackRef.current) {
      trackRef.current.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
      trackRef.current.style.transform = `translateX(-${newIdx * stepRef.current}px)`;
    }

    setTimeout(() => {
      trackIdxRef.current = newIdx;
      let adjusted = newIdx;
      if (adjusted >= 2 * n) adjusted -= n;
      else if (adjusted < n) adjusted += n;
      if (adjusted !== newIdx && trackRef.current) {
        trackIdxRef.current = adjusted;
        trackRef.current.style.transition = 'none';
        trackRef.current.style.transform = `translateX(-${adjusted * stepRef.current}px)`;
      }
      slidingRef.current = false;
    }, 520);
  }, [n]);

  useEffect(() => {
    if (isPaused || n <= visible) return;
    const id = setInterval(() => go('right'), 4000);
    return () => clearInterval(id);
  }, [isPaused, go, n, visible]);

  const tripled = n > 0 ? [...reviews, ...reviews, ...reviews] : [];
  const ready = !isLoading && n > 0 && cardPx > 0;

  return (
    <section
      id="reviews"
      className="py-16 md:py-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6">

        {ready && (
          <div className="flex items-start justify-between mb-10 flex-wrap gap-6">
            <div>
              <span className="inline-flex items-center text-red-600 text-xs font-bold uppercase tracking-widest border border-red-200 bg-red-50 px-3 py-1 rounded-full mb-4">
                Client Stories
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                Trusted by <span className="text-red-600">Business Owners</span>
              </h2>
              <p className="text-gray-400 text-base mt-2">Focused on Growth.</p>
            </div>
            {n > visible && (
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => go('left')}
                  className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-900 hover:border-gray-900 hover:text-white transition-all duration-200 shadow-sm">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={() => go('right')}
                  className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-900 hover:border-gray-900 hover:text-white transition-all duration-200 shadow-sm">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        <div ref={containerRef} className="py-4" style={{ overflowX: 'clip' }}>
          {isLoading && (
            <div className="py-20 flex justify-center"><LoadingSpinner /></div>
          )}
          {ready && (
            <div
              ref={trackRef}
              style={{ display: 'flex', gap: `${GAP}px`, willChange: 'transform' }}
            >
              {tripled.map((r, i) => (
                <div key={`${i}-${r._id}`} style={{ width: cardPx, flexShrink: 0 }}>
                  <ReviewCard review={r} />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
