import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface GeeEventAddress {
  formatted?: string;
  city?: string;
  country?: string;
  streetAddress?: { name?: string; number?: string };
  [key: string]: any;
}

interface GeeEventItem {
  _id: string;
  title?: string;
  datetime?: Date | string;
  address?: GeeEventAddress | string;
  eventInfo?: string;
  eventContent?: string;
  imageEvent?: string;
}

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
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); obs.unobserve(el); } },
      { threshold: 0.08, rootMargin: '50px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  const hidden = { up: 'opacity-0 translate-y-10', left: 'opacity-0 -translate-x-10', right: 'opacity-0 translate-x-10' }[direction];
  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out will-change-transform ${visible ? 'opacity-100 translate-y-0 translate-x-0' : hidden} ${className}`}>
      {children}
    </div>
  );
};

function formatAddress(addr?: GeeEventAddress | string): string {
  if (!addr) return '';
  if (typeof addr === 'string') return addr;
  return addr.formatted ?? addr.city ?? '';
}

function formatEventDate(date?: Date | string) {
  if (!date) return '';
  try {
    const d = new Date(date as string);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  } catch { return ''; }
}

export default function EventsPage() {
  const [events, setEvents] = useState<GeeEventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    BaseCrudService.getAll<GeeEventItem>('GeeEvents', undefined, { limit: 100 })
      .then(r => {
        const sorted = (r.items || []).sort((a, b) =>
          new Date(a.datetime as string || 0).getTime() - new Date(b.datetime as string || 0).getTime()
        );
        setEvents(sorted);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white font-paragraph overflow-x-hidden">
      <Header />

      {/* HERO */}
      <section className="relative bg-[#0C0C0C] min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-red-600/10 blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* Left: text */}
            <div>
              <AnimatedElement delay={0}>
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-10">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-white/60 text-sm tracking-widest uppercase">GeeGoals Events</span>
                </div>
              </AnimatedElement>

              <AnimatedElement delay={120}>
                <h1 className="font-black text-white leading-tight tracking-tight mb-8">
                  <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">Synergy</span>
                  <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-red-500">Exchange</span>
                </h1>
              </AnimatedElement>

              <AnimatedElement delay={240}>
                <p className="text-white/60 text-lg sm:text-xl leading-relaxed">
                  For businesses that care about their <span className="text-white font-semibold">Cash Flow</span>,{' '}
                  <span className="text-white font-semibold">Customer</span>, and{' '}
                  <span className="text-white font-semibold">Community</span>. We bring together go-getters like you and
                  reliable capital sources to help you grow sustainably.
                </p>
              </AnimatedElement>
            </div>

            {/* Right: video */}
            <AnimatedElement delay={300} direction="right">
              <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <div className="aspect-video bg-gray-900">
                  <iframe
                    src="https://www.youtube.com/embed/H7GRGyuUa2g?rel=0&modestbranding=1"
                    title="Synergy Exchange"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-16 md:py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedElement className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Upcoming <span className="text-red-600">Events</span></h2>
          </AnimatedElement>

          {loading ? (
            <div className="flex justify-center py-16"><LoadingSpinner /></div>
          ) : events.length === 0 ? (
            <p className="text-center text-gray-400 py-16">No upcoming events at this time.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, i) => (
                <AnimatedElement key={event._id} delay={i * 80}>
                  <div className="flex flex-col border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 h-full bg-white">
                    {event.imageEvent && (
                      <div className="aspect-video bg-gray-100 overflow-hidden">
                        <Image src={event.imageEvent} alt={event.title || 'Event'} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex flex-col flex-1 p-6 gap-3">
                      <h3 className="text-xl font-bold text-gray-900 text-center leading-tight">{event.title}</h3>
                      {(event.datetime || event.address) && (
                        <p className="text-sm text-center text-gray-500">
                          {event.datetime && <span className="font-medium text-gray-700">{formatEventDate(event.datetime)}</span>}
                          {event.datetime && event.address && <span> | </span>}
                          {event.address && <span className="text-red-600">{formatAddress(event.address)}</span>}
                        </p>
                      )}
                      {event.eventInfo && (
                        <a href={event.eventInfo} target="_blank" rel="noopener noreferrer"
                          className="text-sm text-center underline text-gray-700 hover:text-red-600 transition-colors">
                          More info
                        </a>
                      )}
                      <div className="mt-auto pt-4">
                        <Link to={`/events/${event._id}`}
                          className="block w-full text-center bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition-colors duration-300">
                          Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </AnimatedElement>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
