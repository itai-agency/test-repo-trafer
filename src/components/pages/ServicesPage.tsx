import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { IndustryAlignedPrograms } from '@/entities';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Download, Check } from 'lucide-react';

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

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function parseList(text?: string): string[] {
  if (!text) return [];
  return text.split('\n').map(s => s.trim()).filter(Boolean);
}

/* Wix CMS stores rich text as flat TEXT nodes with \n separators inside one PARAGRAPH.
   This function groups them into visual blocks: bold-only lines → section headers, rest → bullet list. */
function renderFlatParagraph(textNodes: any[]): React.ReactNode {
  type Seg = { text: string; bold: boolean };
  // Build lines by splitting on \n TEXT nodes
  const lines: Seg[][] = [[]];
  for (const node of textNodes) {
    if (node.type !== 'TEXT') continue;
    const text: string = node.textData?.text ?? '';
    const bold = (node.textData?.decorations ?? []).some((d: any) => d.type === 'BOLD');
    if (text === '\n') { lines.push([]); continue; }
    if (text.includes('\n')) {
      const parts = text.split('\n');
      parts.forEach((p: string, i: number) => {
        if (p) lines[lines.length - 1].push({ text: p, bold });
        if (i < parts.length - 1) lines.push([]);
      });
    } else {
      lines[lines.length - 1].push({ text, bold });
    }
  }
  // Remove trailing empty lines
  while (lines.length && lines[lines.length - 1].length === 0) lines.pop();

  // Group by blank lines (empty line = section separator)
  const blocks: Seg[][][] = [];
  let cur: Seg[][] = [];
  for (const line of lines) {
    if (line.length === 0) { if (cur.length) { blocks.push(cur); cur = []; } }
    else cur.push(line);
  }
  if (cur.length) blocks.push(cur);

  return (
    <>
      {blocks.map((block, bi) => {
        const first = block[0];
        const isHeader = first.length > 0 && first.every(s => s.bold);
        const items = isHeader ? block.slice(1) : block;
        return (
          <div key={bi} className={bi > 0 ? 'mt-4' : ''}>
            {isHeader && (
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-900 mb-2">
                {first.map((s, i) => <span key={i}>{s.text}</span>)}
              </p>
            )}
            {items.length > 0 && (
              <ul className="space-y-1.5">
                {items.map((line, li) => (
                  <li key={li} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-red-500 flex-shrink-0 mt-0.5 leading-tight">•</span>
                    <span>
                      {line.map((seg, si) =>
                        seg.bold
                          ? <strong key={si} className="text-gray-900">{seg.text}</strong>
                          : <span key={si}>{seg.text}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </>
  );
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
    case 'PARAGRAPH': {
      const allText = children.every(n => n.type === 'TEXT');
      const hasNewlines = children.some(n => (n.textData?.text ?? '').includes('\n'));
      if (allText && hasNewlines) {
        return <div key={key}>{renderFlatParagraph(children)}</div>;
      }
      return (
        <p key={key} className="mb-3 text-gray-700 leading-relaxed text-sm">
          {children.map((c, i) => renderRicosNode(c, i))}
        </p>
      );
    }
    case 'HEADING': {
      const level = node.headingData?.level ?? 2;
      const Tag = `h${level}` as keyof JSX.IntrinsicElements;
      const sizeClass = ({ 1: 'text-lg', 2: 'text-base', 3: 'text-sm', 4: 'text-sm', 5: 'text-xs', 6: 'text-xs' } as Record<number, string>)[level] ?? 'text-sm';
      return (
        <Tag key={key} className={`${sizeClass} font-bold text-gray-900 mt-5 mb-2 uppercase tracking-widest`}>
          {children.map((c, i) => renderRicosNode(c, i))}
        </Tag>
      );
    }
    case 'ORDERED_LIST':
      return (
        <ol key={key} style={{ listStyleType: 'decimal', listStylePosition: 'outside', paddingLeft: '1.25rem' }} className="space-y-1.5 text-gray-700 text-sm mb-3">
          {children.map((c, i) => renderRicosNode(c, i))}
        </ol>
      );
    case 'UNORDERED_LIST':
    case 'BULLETED_LIST':
    case 'BULLET_LIST':
      return (
        <ul key={key} style={{ listStyleType: 'disc', listStylePosition: 'outside', paddingLeft: '1.25rem' }} className="space-y-1.5 text-gray-700 text-sm mb-3">
          {children.map((c, i) => renderRicosNode(c, i))}
        </ul>
      );
    case 'LIST_ITEM':
      return (
        <li key={key} style={{ lineHeight: '1.6' }}>
          {children.map((child: any, i: number) =>
            child?.type === 'PARAGRAPH'
              ? <React.Fragment key={i}>{(child.nodes || []).map((c: any, j: number) => renderRicosNode(c, `${i}-${j}`))}</React.Fragment>
              : renderRicosNode(child, i)
          )}
        </li>
      );
    case 'BLOCKQUOTE':
      return (
        <blockquote key={key} className="border-l-4 border-red-600 pl-4 italic text-gray-500 my-4 text-sm">
          {children.map((c, i) => renderRicosNode(c, i))}
        </blockquote>
      );
    case 'DIVIDER':
      return <hr key={key} className="my-4 border-gray-100" />;
    case 'IMAGE': {
      const imgSrc = node.imageData?.image?.src;
      const src = imgSrc?.url || (imgSrc?.id ? `https://static.wixstatic.com/media/${imgSrc.id}` : '') || node.imageData?.src || '';
      return src ? (
        <img key={key} src={src} alt={node.imageData?.altText || ''} className="w-full h-auto rounded-xl my-4" />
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



const CARD_GRADIENTS = [
  'from-red-600 via-red-800 to-gray-900',
  'from-gray-700 via-gray-900 to-black',
  'from-red-800 via-gray-900 to-black',
  'from-gray-600 via-red-800 to-gray-900',
  'from-red-900 via-gray-800 to-gray-900',
  'from-gray-800 via-red-900 to-black',
  'from-red-700 via-gray-800 to-black',
];



/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function ServicesPage() {
  const [industryPrograms, setIndustryPrograms] = useState<IndustryAlignedPrograms[]>([]);
  const [loadingIndustry, setLoadingIndustry] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<IndustryAlignedPrograms | null>(null);

  // Industry Programs Carousel
  const [activeIndustryIndex, setActiveIndustryIndex] = useState(0);
  const [isIndustryPaused, setIsIndustryPaused] = useState(false);
  const industryCarouselRef = useRef<HTMLDivElement>(null);
  const industryCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* Helper: compute the max scrollable index for a carousel */
  const getMaxIndex = (containerRef: React.RefObject<HTMLDivElement | null>, refs: React.MutableRefObject<(HTMLDivElement | null)[]>, total: number) => {
    const container = containerRef.current;
    if (!container || total === 0) return 0;
    const firstCard = refs.current[0];
    if (!firstCard) return total - 1;
    const cardWidth = firstCard.offsetWidth;
    const gap = 24; // gap-6 = 1.5rem = 24px
    const visibleCards = Math.floor((container.clientWidth + gap) / (cardWidth + gap));
    return Math.max(0, total - visibleCards);
  };

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* Auto-advance every 3 seconds for industry carousel */
  useEffect(() => {
    if (isIndustryPaused || industryPrograms.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndustryIndex(prev => {
        const maxIdx = getMaxIndex(industryCarouselRef, industryCardRefs, industryPrograms.length);
        return prev >= maxIdx ? 0 : prev + 1;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [isIndustryPaused, industryPrograms.length]);

  /* Scroll to active industry card */
  useEffect(() => {
    const container = industryCarouselRef.current;
    if (!container) return;
    if (activeIndustryIndex === 0) {
      container.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    const firstCard = industryCardRefs.current[0];
    if (!firstCard) return;
    const cardWidth = firstCard.offsetWidth;
    const gap = 24;
    const scrollTarget = activeIndustryIndex * (cardWidth + gap);
    const maxScroll = container.scrollWidth - container.clientWidth;
    container.scrollTo({ left: Math.min(scrollTarget, maxScroll), behavior: 'smooth' });
  }, [activeIndustryIndex]);

  useEffect(() => {
    BaseCrudService.getAll('industryalignedprograms')
      .then(res => setIndustryPrograms(res.items || []))
      .catch(() => setIndustryPrograms([]))
      .finally(() => setLoadingIndustry(false));
  }, []);

  const heroItem = (delay: number): React.CSSProperties => ({
    transition: 'opacity 900ms ease-out, transform 900ms ease-out',
    transitionDelay: heroReady ? `${delay}ms` : '0ms',
    opacity: heroReady ? 1 : 0,
    transform: heroReady ? 'translateY(0)' : 'translateY(24px)',
  });

  const scrollIndustryCarousel = (dir: 'left' | 'right') => {
    setActiveIndustryIndex(prev => {
      const maxIdx = getMaxIndex(industryCarouselRef, industryCardRefs, industryPrograms.length);
      if (dir === 'right') return prev >= maxIdx ? 0 : prev + 1;
      return prev <= 0 ? maxIdx : prev - 1;
    });
  };

  return (
    <div className="min-h-screen bg-white font-paragraph overflow-x-hidden">
      <Header />

      {/* ── 1. HERO ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#0C0C0C] min-h-screen flex items-center overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[700px] h-[700px] rounded-full bg-red-600/20 blur-[140px]" />
          <div className="absolute -bottom-20 right-1/3 w-[500px] h-[500px] rounded-full bg-red-900/20 blur-[120px]" />
          <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-red-800/10 blur-[100px]" />
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
          <div className="max-w-4xl">

            {/* Badge */}
            <div style={heroItem(0)}>
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-10">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-white/60 text-sm tracking-widest uppercase">GeeGoals Services</span>
              </div>
            </div>

            {/* H1 */}
            <h1 className="font-black text-white leading-[1.02] mb-8" style={heroItem(120)}>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[6rem]">
                Helping Businesses
              </span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[6rem] mt-1">
                Unlock{' '}
                <span className="text-red-500">
                  Lendable Growth<sup className="text-xl sm:text-2xl md:text-3xl font-black align-super ml-1">™</sup>
                </span>
              </span>
            </h1>

            {/* Divider line */}
            <div className="w-16 h-1 bg-red-600 rounded-full mb-8" style={heroItem(200)} />

            {/* Subtitle */}
            <p className="text-white/55 text-lg md:text-xl leading-relaxed max-w-2xl mb-10" style={heroItem(260)}>
              Most businesses leave capital on the table not because they lack potential, but because their finances aren't structured the way lenders want to see them. We fix that.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4" style={heroItem(360)}>
              <a
                id="download-report"
                href="/documents/lendability-report-sample.pdf"
                download
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:scale-105 shadow-xl shadow-red-600/30 group"
              >
                <Download className="w-5 h-5" />
                Download Lendability Report™
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. WE HELP SMALL BUSINESSES ─────────────────────────────── */}
      <section className="py-14 md:py-20 lg:py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">What We Do</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
              We Help Small Businesses
            </h2>
          </AnimatedElement>

          <div className="grid md:grid-cols-3 gap-8 mb-16">

            {/* Card 1 — Improve Cash Flow */}
            <AnimatedElement direction="up" delay={0} className="h-full">
              <div className="relative bg-white rounded-3xl p-8 h-full flex flex-col gap-5 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300">
                {/* Background icon */}
                <div className="absolute -top-2 -right-2 text-red-500/10 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-36 h-36" fill="currentColor">
                    <path d="M384 160c-17.7 0-32-14.3-32-32s14.3-32 32-32l160 0c17.7 0 32 14.3 32 32l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-82.7L342.6 374.6c-12.5 12.5-32.8 12.5-45.3 0L192 269.3 54.6 406.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l160-160c12.5-12.5 32.8-12.5 45.3 0L320 306.7 466.7 160 384 160z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 leading-snug">Improve Cash Flow</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We identify and close the gaps in your cash cycle so lenders see a business that can confidently service debt — and so you can operate without the stress of unpredictable income.
                </p>
                <ul className="flex flex-col gap-2.5 mt-auto pt-2">
                  {['Identify and close cash flow gaps', 'Reduce debt service stress', 'Build predictable income cycles'].map(b => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedElement>

            {/* Card 2 — Increase Lending Capacity */}
            <AnimatedElement direction="up" delay={120} className="h-full">
              <div className="relative bg-red-600 rounded-3xl p-8 h-full flex flex-col gap-5 overflow-hidden shadow-[0_4px_24px_rgba(220,38,38,0.3)] hover:shadow-[0_12px_40px_rgba(220,38,38,0.45)] hover:-translate-y-2 transition-all duration-300">
                <div className="absolute -top-2 -right-2 text-white/30 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-36 h-36" fill="currentColor">
                    <path d="M271.9 20.2c-9.8-5.6-21.9-5.6-31.8 0l-224 128c-12.6 7.2-18.8 22-15.1 36S17.5 208 32 208l32 0 0 208 0 0-51.2 38.4C4.7 460.4 0 469.9 0 480 0 497.7 14.3 512 32 512l448 0c17.7 0 32-14.3 32-32 0-10.1-4.7-19.6-12.8-25.6l-51.2-38.4 0-208 32 0c14.5 0 27.2-9.8 30.9-23.8s-2.5-28.8-15.1-36l-224-128zM400 208l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zM256 96a32 32 0 1 1 0 64 32 32 0 1 1 0-64z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white leading-snug">Increase Lending Capacity</h3>
                <p className="text-white text-sm leading-relaxed">
                  We restructure your financials and documentation to qualify for higher loan amounts, better rates, and more favorable terms — giving you leverage that scales with your ambition.
                </p>
                <ul className="flex flex-col gap-2.5 mt-auto pt-2">
                  {['Qualify for higher loan amounts', 'Secure better interest rates', 'Negotiate favorable lending terms'].map(b => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-white">
                      <span className="w-2 h-2 rounded-full bg-white flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedElement>

            {/* Card 3 — Strengthen Operations */}
            <AnimatedElement direction="up" delay={240} className="h-full">
              <div className="relative bg-white rounded-3xl p-8 h-full flex flex-col gap-5 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300">
                <div className="absolute -top-2 -right-2 text-red-500/10 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-36 h-36" fill="currentColor">
                    <path d="M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 leading-snug">Strengthen Business Operations</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We align your operational structure with what lenders actually look for — from expense management to revenue diversification — making your business more bankable and more resilient.
                </p>
                <ul className="flex flex-col gap-2.5 mt-auto pt-2">
                  {['Optimize expense management', 'Diversify revenue streams', 'Build a bankable financial structure'].map(b => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedElement>

          </div>

        </div>
      </section>

      {/* ── 3. PLATFORM CTA ──────────────────────────────────────────── */}
      <section className="py-24 bg-red-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedElement>
              <span className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest border border-white/40 px-4 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                GeeGoals Platform — Coming Soon
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                Need a Faster Lending Solution?
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-10">
                A smarter way to get funded is coming. Our MVP is live and <span className="text-white font-semibold">free to use</span> and try it today and be part of what we're building.
              </p>
              <a
                href="https://app.yeegoals.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 shadow-xl"
              >
                Try the Platform — It's Free <ArrowRight className="w-5 h-5" />
              </a>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* ── 4. BOOK A FREE CONSULTATION ──────────────────────────────── */}
      <section id="consultation" className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedElement className="text-center mb-14">
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Free Consultation</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">Book a Free Consultation</h2>
            <p className="text-gray-500 text-lg mt-4 max-w-xl mx-auto">Meet with one of our experts and get personalized guidance for your business.</p>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Consultant 1 — Yos */}
            <AnimatedElement direction="up" delay={0} className="h-full">
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:-translate-y-3 hover:scale-[1.01] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col h-full">
                {/* Dark photo area with gradient name overlay */}
                <div className="relative bg-[#0C0C0C] h-72 flex items-end justify-center overflow-hidden">
                  <Image src="/images/profile-yosmel.png" alt="Yosmel Gutierrez" className="h-full w-auto object-contain object-bottom" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-6 pb-5 pt-16">
                    <p className="text-white font-bold text-lg leading-tight">Yosmel Gutierrez</p>
                    <p className="text-white/60 text-sm mt-0.5">Founder · Licensed Loan Broker, CA</p>
                  </div>
                </div>
                {/* Info */}
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">Business Credit Structure</span>
                    <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">30 min · Free</span>
                  </div>
                  <ul className="space-y-3 flex-1">
                    <li className="flex items-start gap-3 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      Certified Commercial Banking Credit Analyst by Corporate Finance Institute.
                    </li>
                    <li className="flex items-start gap-3 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      Licensed Commercial Loan Broker in CA.
                    </li>
                  </ul>
                  <a
                    href="https://calendly.com/geegoals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 w-full text-center bg-gray-900 hover:bg-gray-700 text-white py-3.5 rounded-2xl font-semibold text-sm transition-colors duration-300"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </AnimatedElement>

            {/* Consultant 2 — Marcus */}
            <AnimatedElement direction="up" delay={120} className="h-full">
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:-translate-y-3 hover:scale-[1.01] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col h-full">
                {/* Dark photo area with gradient name overlay */}
                <div className="relative bg-[#0C0C0C] h-72 flex items-end justify-center overflow-hidden">
                  <Image src="/images/Marcus Shields, Strategic Banking Ally-Photoroom.png" alt="Marcus Shields" className="h-full w-auto object-contain object-bottom" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-6 pb-5 pt-16">
                    <p className="text-white font-bold text-lg leading-tight">Marcus Shields</p>
                    <p className="text-white/60 text-sm mt-0.5">Loan Consultant · US Navy Veteran</p>
                  </div>
                </div>
                {/* Info */}
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">Business Lending Assistance</span>
                    <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">30 min · Free</span>
                  </div>
                  <ul className="space-y-3 flex-1">
                    <li className="flex items-start gap-3 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      Detail-Oriented Loan Consultant with over 10 years in the Financial Services industry.
                    </li>
                    <li className="flex items-start gap-3 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      Former US Navy Veteran, committed to our country and the growth of our Small Businesses.
                    </li>
                  </ul>
                  <a
                    href="https://calendly.com/geegoals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 w-full text-center bg-gray-900 hover:bg-gray-700 text-white py-3.5 rounded-2xl font-semibold text-sm transition-colors duration-300"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* ── 5. INDUSTRY-ALIGNED LENDING PROGRAMS ────────────────────── */}
      <section className="py-16 md:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="flex items-end justify-between mb-12 flex-wrap gap-6">
            <div>
              <span className="text-red-600 text-xs font-bold uppercase tracking-widest">EXPLORE OPPORTUNITIES</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2 leading-tight">
                Industry-Aligned<br />Lending Programs
              </h2>
            </div>
            {/* Carousel nav */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollIndustryCarousel('left')}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-900 hover:border-gray-900 hover:text-white transition-all duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollIndustryCarousel('right')}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-900 hover:border-gray-900 hover:text-white transition-all duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </AnimatedElement>

          {loadingIndustry ? (
            <div className="flex gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-72 rounded-2xl bg-gray-200 animate-pulse aspect-[3/4]" />
              ))}
            </div>
          ) : industryPrograms.length > 0 ? (
            <>
              <style>{`#industry-carousel::-webkit-scrollbar { display: none; }`}</style>
              <div
                id="industry-carousel"
                ref={industryCarouselRef}
                className="flex gap-6 overflow-x-auto pb-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                onMouseEnter={() => setIsIndustryPaused(true)}
                onMouseLeave={() => setIsIndustryPaused(false)}
              >
                {industryPrograms.map((program, i) => (
                  <div
                    key={program._id}
                    ref={el => { industryCardRefs.current[i] = el; }}
                    className="flex-shrink-0 w-64 md:w-72"
                  >
                    <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full text-left">
                      <div className="aspect-[3/4] relative flex-shrink-0 flex flex-col items-start justify-end p-6 overflow-hidden">
                        {program.image ? (
                          <>
                            <Image src={program.image} alt={program.programTitle || ''} className="absolute inset-0 w-full h-full object-cover z-0" />
                            <div className="absolute inset-0 bg-black/45 z-10" />
                          </>
                        ) : (
                          <div className={`absolute inset-0 bg-gradient-to-br ${CARD_GRADIENTS[i % CARD_GRADIENTS.length]} z-0`} />
                        )}
                        <div className="relative z-20 w-full">
                          <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2 block">{program.subtitle || program.category || 'Program'}</span>
                          <h3 className="text-white text-xl font-bold leading-tight mb-2">{program.programTitle || program.title}</h3>
                          {program.loanDetails && parseList(program.loanDetails).slice(0, 2).map((d, idx) => (
                            <p key={idx} className="text-white/50 text-xs mt-1">{d}</p>
                          ))}
                        </div>
                      </div>
                      <div className="bg-white border border-t-0 border-gray-100 p-4 flex flex-col flex-grow justify-between">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-red-600 mb-0.5">{program.subtitle || program.category || 'Program'}</p>
                          <p className="text-gray-900 font-bold text-sm mb-3 leading-snug">{program.programTitle || program.title}</p>
                        </div>
                        <button
                          onClick={() => setSelectedProgram(program)}
                          className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-700 text-white text-xs font-semibold py-2.5 rounded-full transition-all duration-300"
                        >
                          {program.callToActionText} <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dot indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {Array.from({ length: getMaxIndex(industryCarouselRef, industryCardRefs, industryPrograms.length) + 1 }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndustryIndex(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === activeIndustryIndex ? 'w-6 h-2 bg-red-600' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-base">No industry programs available at this time.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* ── PROGRAM MODAL ─────────────────────────────────────────────── */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors z-10"
            >
              ×
            </button>

            <div className="p-7">
              {/* Header */}
              <p className="text-red-600 text-xs font-bold uppercase tracking-widest mb-1">
                {selectedProgram.subtitle || selectedProgram.category}
              </p>
              <h2 className="text-xl font-bold text-gray-900 mb-6 pr-8">
                {selectedProgram.programTitle || selectedProgram.title}
              </h2>

              {/* Rich content */}
              {selectedProgram.richcontent ? (
                <div className="text-gray-600">
                  {renderRichContent(selectedProgram.richcontent)}
                </div>
              ) : (
                <p className="text-gray-400 text-sm italic">No content available.</p>
              )}

              {/* Financial Institution info */}
              {selectedProgram.financialInstitution && (
                <>
                  <div className="mt-6 rounded-2xl border border-gray-100 bg-gray-50 px-5 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Financial Institution</p>
                    <p className="text-sm font-bold text-gray-900">{selectedProgram.financialInstitution}</p>
                  </div>
                  <hr className="my-5 border-gray-100" />
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Need help navigating your options? Our lending specialists will guide you through the application process.
                  </p>
                </>
              )}

              {/* CTA button */}
              {selectedProgram.callToActionUrl ? (
                <a
                  href={selectedProgram.callToActionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSelectedProgram(null)}
                  className="mt-8 w-full block text-center bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3.5 rounded-2xl transition-all duration-300 text-sm"
                >
                  {selectedProgram.buttonTextModal}
                </a>
              ) : (
                <button
                  onClick={() => {
                    setSelectedProgram(null);
                    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-8 w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3.5 rounded-2xl transition-all duration-300 text-sm"
                >
                  {selectedProgram.buttonTextModal}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
