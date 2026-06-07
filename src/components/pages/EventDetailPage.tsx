import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, ExternalLink } from 'lucide-react';

interface GeeEventAddress {
  formatted?: string;
  city?: string;
  country?: string;
  streetAddress?: { name?: string; number?: string };
  [key: string]: any;
}

interface GeeEventDetail {
  _id: string;
  title?: string;
  datetime?: Date | string;
  address?: GeeEventAddress | string;
  eventInfo?: string;
  eventContent?: any;
  imageEvent?: string;
}

const AnimatedElement: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); obs.unobserve(el); } },
      { threshold: 0.05, rootMargin: '60px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}>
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
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  } catch { return ''; }
}

function formatEventTime(date?: Date | string) {
  if (!date) return '';
  try {
    const d = new Date(date as string);
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  } catch { return ''; }
}

function isUrl(str: string): boolean {
  return /^https?:\/\//i.test(str.trim());
}

function renderEventContent(content?: any): React.ReactNode {
  if (!content) return null;

  // Already a Ricos object
  if (typeof content === 'object' && content.nodes) {
    return renderRicosDoc(content);
  }

  // JSON string containing Ricos
  if (typeof content === 'string') {
    try {
      const parsed = JSON.parse(content);
      if (parsed?.nodes) return renderRicosDoc(parsed);
    } catch {}

    // Plain text with line breaks
    const paragraphs = content.split(/\n{2,}/);
    return (
      <>
        {paragraphs.map((para: string, i: number) => {
          const trimmed = para.trim();
          if (!trimmed) return null;
          const lines = trimmed.split('\n');
          return (
            <p key={i} className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              {lines.map((line: string, li: number) => (
                <React.Fragment key={li}>
                  {line}
                  {li < lines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          );
        })}
      </>
    );
  }

  return null;
}

function renderRicosDoc(doc: any): React.ReactNode {
  const nodes: any[] = doc.nodes || [];
  return <>{nodes.map((n, i) => renderRicosNode(n, i))}</>;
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
        <p key={key} className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
          {children.map((c, i) => renderRicosNode(c, i))}
        </p>
      );
    case 'HEADING': {
      const level = node.headingData?.level ?? 2;
      const Tag = `h${level}` as keyof JSX.IntrinsicElements;
      const sizeClass = ({ 1: 'text-3xl', 2: 'text-2xl', 3: 'text-xl', 4: 'text-xl', 5: 'text-lg', 6: 'text-base' } as Record<number, string>)[level] ?? 'text-2xl';
      return (
        <Tag key={key} className={`${sizeClass} font-bold text-gray-900 mt-10 mb-4 leading-tight`}>
          {children.map((c, i) => renderRicosNode(c, i))}
        </Tag>
      );
    }
    case 'BULLETED_LIST':
      return (
        <ul key={key} className="mb-5 space-y-2">
          {children.map((c, i) => renderRicosNode(c, i))}
        </ul>
      );
    case 'ORDERED_LIST':
      return (
        <ol key={key} className="mb-5 space-y-2 list-decimal list-inside">
          {children.map((c, i) => renderRicosNode(c, i))}
        </ol>
      );
    case 'LIST_ITEM':
      return (
        <li key={key} className="flex items-start gap-2 text-gray-700 text-base sm:text-lg leading-relaxed">
          <span className="text-red-500 flex-shrink-0 mt-1">•</span>
          <span>{children.map((c, i) => renderRicosNode(c, i))}</span>
        </li>
      );
    case 'LIST_ITEM_INNER':
      return (
        <span key={key}>{children.map((c, i) => renderRicosNode(c, i))}</span>
      );
    case 'IMAGE': {
      const src = node.imageData?.image?.src?.url || node.imageData?.src?.url;
      if (!src) return null;
      return (
        <div key={key} className="my-8 rounded-2xl overflow-hidden">
          <Image src={src} alt="" className="w-full" />
        </div>
      );
    }
    case 'MAP': {
      const settings = node.mapData?.mapSettings || {};
      const address = settings.address || '';
      const lat = settings.lat;
      const lng = settings.lng;
      const src = lat && lng
        ? `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`
        : `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
      return (
        <div key={key} className="my-8 rounded-2xl overflow-hidden shadow-md ring-1 ring-gray-200">
          <iframe
            src={src}
            title={address || 'Map'}
            className="w-full h-72 sm:h-96 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          {address && (
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
              <a
                href={`https://maps.google.com/maps?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-red-600 hover:underline font-medium"
              >
                {address}
              </a>
            </div>
          )}
        </div>
      );
    }
    case 'HTML':
    case 'html': {
      const html = node.htmlData?.html || node.htmlData?.url || '';
      if (!html) return null;
      if (html.startsWith('<')) {
        return (
          <div key={key} className="my-8 rounded-2xl overflow-hidden shadow-md ring-1 ring-gray-200 w-full [&_iframe]:!w-full [&_iframe]:!min-h-72 [&_iframe]:block [&_iframe]:border-0">
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        );
      }
      return (
        <div key={key} className="my-8 rounded-2xl overflow-hidden shadow-md ring-1 ring-gray-200">
          <iframe src={html} className="w-full h-72 sm:h-96 border-0" loading="lazy" allowFullScreen />
        </div>
      );
    }
    case 'DIVIDER':
      return <hr key={key} className="my-8 border-gray-200" />;
    default:
      if (process.env.NODE_ENV !== 'production') {
        console.log('[Ricos] unhandled node type:', node.type, node);
      }
      if (children.length) return <>{children.map((c, i) => renderRicosNode(c, i))}</>;
      return null;
  }
}

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<GeeEventDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    if (!id) return;
    BaseCrudService.getAll<GeeEventDetail>('GeeEvents', undefined, { limit: 100 })
      .then(r => {
        const found = (r.items || []).find(e => e._id === id);
        setEvent(found ?? null);
        setTimeout(() => setHeroReady(true), 80);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const heroStyle = (delay: number): React.CSSProperties => ({
    transition: 'opacity 800ms ease-out, transform 800ms ease-out',
    transitionDelay: heroReady ? `${delay}ms` : '0ms',
    opacity: heroReady ? 1 : 0,
    transform: heroReady ? 'translateY(0)' : 'translateY(18px)',
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0C0C0C]">
      <LoadingSpinner />
    </div>
  );

  if (!event) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white">
      <p className="text-gray-400 text-lg">Event not found.</p>
      <Link to="/events" className="inline-flex items-center gap-2 text-sm text-red-600 hover:underline font-semibold">
        <ArrowLeft className="w-4 h-4" /> Back to Events
      </Link>
    </div>
  );

  const dateStr = formatEventDate(event.datetime);
  const timeStr = formatEventTime(event.datetime);
  const addressStr = formatAddress(event.address);
  const eventInfoIsUrl = event.eventInfo ? isUrl(event.eventInfo) : false;

  return (
    <div className="min-h-screen bg-white font-paragraph overflow-x-hidden">
      <Header forceDark />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative bg-[#0C0C0C] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[120px] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-6">
          <div style={heroStyle(0)}>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-white/40 hover:text-white/80 transition-colors text-sm mb-10"
            >
              <ArrowLeft className="w-4 h-4" /> All events
            </Link>
          </div>

          {/* Title */}
          <div style={heroStyle(140)}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight mb-8">
              {event.title}
            </h1>
          </div>

          {/* Date + Location */}
          {(dateStr || addressStr) && (
            <div style={heroStyle(220)} className="flex flex-wrap items-center gap-4 mb-8">
              {dateStr && (
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <Calendar className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{dateStr}{timeStr && ` · ${timeStr}`}</span>
                </div>
              )}
              {addressStr && (
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{addressStr}</span>
                </div>
              )}
            </div>
          )}

          {/* eventInfo */}
          {event.eventInfo && (
            <div style={heroStyle(300)}>
              {eventInfoIsUrl ? (
                <a
                  href={event.eventInfo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-2xl transition-colors duration-300 text-sm"
                >
                  Register / More Info <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl">
                  {event.eventInfo}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── EVENT IMAGE ──────────────────────────────────────────── */}
      {event.imageEvent && (
        <div className="max-w-3xl mx-auto px-6 -mt-10 relative z-10 mb-12">
          <AnimatedElement>
            <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-200">
              <Image
                src={event.imageEvent}
                alt={event.title || 'Event'}
                className="w-full aspect-video object-cover"
              />
            </div>
          </AnimatedElement>
        </div>
      )}

      {/* ── EVENT CONTENT ───────────────────────────────────────── */}
      <main className="max-w-3xl mx-auto px-6 pb-24">
        {event.eventContent && (
          <AnimatedElement delay={80}>
            <div className="prose-like">
              {renderEventContent(event.eventContent)}
            </div>
          </AnimatedElement>
        )}

        {/* Back link at bottom */}
        <AnimatedElement delay={160} className="pt-12 border-t border-gray-100 mt-16">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-red-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to all events
          </Link>
        </AnimatedElement>
      </main>

      <Footer />
    </div>
  );
}
