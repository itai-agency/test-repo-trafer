import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { LoanProgram } from '@/entities';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X, Download, Check, XCircle } from 'lucide-react';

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

/* ─── Sample programs (shown until CMS loanPrograms collection is populated) */
const SAMPLE_PROGRAMS: LoanProgram[] = [
  {
    _id: 'prog-1',
    title: '$1K Startup Loan Program',
    subtitle: 'For Startups',
    eligibility: 'Must be a US Citizen\nNo felony or malfeasance convictions\nNo bankruptcies in the last 5 years\nNo Tax or Judgment Liens within the last 5 years\nAnnual Sales under $1M\nNo minimum FICO required',
    loanDetails: 'Loan Amount: $1,000\nRate: 0%\nMonthly Payments: $10\nTerm: 7+ years\nNo Prepayment Penalty\nTurnaround Time: 3–4 weeks',
    bestFor: 'Home-based businesses\nStart-ups',
    notFor: 'Established businesses seeking large capital\nBusinesses with complex revenue structures',
    requirements: 'Completed application\nProof of US Citizenship\nBasic business documentation',
    documentation: 'Government-issued ID\nBusiness formation documents\nBank statements (last 3 months)',
    limitations: 'Maximum loan amount: $1,000\nMust maintain active business status',
    financialInstitution: 'Royal Business Bank',
    published: true,
  },
  {
    _id: 'prog-2',
    title: 'SBA Microloan',
    subtitle: 'Working Capital & Equipment',
    eligibility: 'Must be a US Citizen or Permanent Resident\nBusiness must be for-profit\nMust meet SBA size standards\nMinimum FICO: 620',
    loanDetails: 'Loan Amount: Up to $50,000\nRate: 8–13%\nTerm: Up to 6 years\nTurnaround Time: 4–6 weeks',
    bestFor: 'Emerging small businesses\nWomen and minority-owned businesses\nNon-profits with commercial activity',
    notFor: 'Large-scale real estate purchases\nBusinesses in restricted industries',
    financialInstitution: 'SBA-Approved Microlender',
    published: true,
  },
  {
    _id: 'prog-3',
    title: 'Business Line of Credit',
    subtitle: 'Revolving Working Capital',
    eligibility: 'Minimum 1 year in business\nMinimum annual revenue: $120,000\nMinimum FICO: 650\nNo major derogatory credit events in last 2 years',
    loanDetails: 'Credit Limit: $10K–$250K\nRate: Prime + 2–6%\nRevolving credit line\nTurnaround Time: 1–2 weeks',
    bestFor: 'Seasonal businesses\nCompanies managing cash flow gaps\nFreelancers and contractors',
    notFor: 'Start-ups under 1 year\nBusinesses with annual revenue under $120K',
    financialInstitution: 'Multiple Financial Partners',
    published: true,
  },
  {
    _id: 'prog-4',
    title: 'Equipment Financing',
    subtitle: 'Asset-Backed Lending',
    eligibility: 'Minimum 2 years in business\nMinimum FICO: 630\nEquipment must be for business use\nNo recent bankruptcies',
    loanDetails: 'Loan Amount: Up to $500,000\nRate: 5–15%\nTerm: 2–7 years\nTurnaround Time: 5–10 business days',
    bestFor: 'Construction companies\nManufacturers\nRestaurants and food service\nHealthcare providers',
    notFor: 'Purely speculative purchases\nPersonal-use equipment',
    financialInstitution: 'Multiple Equipment Lenders',
    published: true,
  },
  {
    _id: 'prog-5',
    title: 'Commercial Real Estate',
    subtitle: 'Property Purchase & Refinance',
    eligibility: 'Must be a US Citizen or Permanent Resident\nMinimum FICO: 680\nDebt Service Coverage Ratio ≥ 1.25\nMinimum 20% down payment',
    loanDetails: 'Loan Amount: $500K–$5M\nRate: 5.5–8.5%\nTerm: 10–25 years\nTurnaround Time: 6–10 weeks',
    bestFor: 'Business property purchases\nOwner-occupied commercial buildings\nInvestment properties',
    notFor: 'Residential properties\nShort-term flipping strategies',
    financialInstitution: 'Hanmi Bank / Eagle Community Credit Union',
    published: true,
  },
  {
    _id: 'prog-6',
    title: 'Invoice Factoring',
    subtitle: 'Accounts Receivable Financing',
    eligibility: 'Must have outstanding B2B invoices\nNo minimum FICO required\nInvoices must be from creditworthy customers\nMinimum invoice value: $10,000',
    loanDetails: 'Advance Rate: 80–95% of invoice value\nFee: 1–5% per month\nNo fixed repayment term\nTurnaround Time: 24–72 hours',
    bestFor: 'B2B service providers\nManufacturers with net-30/60/90 terms\nFreight and logistics companies',
    notFor: 'B2C businesses\nBusinesses with disputed invoices',
    financialInstitution: 'TMC Community Capital',
    published: true,
  },
  {
    _id: 'prog-7',
    title: 'Merchant Cash Advance',
    subtitle: 'Revenue-Based Financing',
    eligibility: 'Must process credit card sales\nMinimum 6 months in business\nMinimum monthly revenue: $10,000\nNo minimum FICO required',
    loanDetails: 'Advance: $5K–$500K\nFactor Rate: 1.15–1.50\nRepayment: % of daily sales\nTurnaround Time: 1–3 business days',
    bestFor: 'Retail businesses\nRestaurants\nE-commerce stores\nEmergency capital needs',
    notFor: 'Businesses with low card volume\nThose seeking the lowest-cost financing',
    financialInstitution: 'Multiple Merchant Lenders',
    published: true,
  },
];

const CARD_GRADIENTS = [
  'from-red-600 via-red-800 to-gray-900',
  'from-gray-700 via-gray-900 to-black',
  'from-red-800 via-gray-900 to-black',
  'from-gray-600 via-red-800 to-gray-900',
  'from-red-900 via-gray-800 to-gray-900',
  'from-gray-800 via-red-900 to-black',
  'from-red-700 via-gray-800 to-black',
];

/* ─── Program Modal ──────────────────────────────────────────────────────── */
function ProgramModal({ program, onClose }: { program: LoanProgram; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const Section = ({ title, items, icon }: { title: string; items: string[]; icon: 'check' | 'x' }) => (
    items.length === 0 ? null : (
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">{title}</h4>
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
              {icon === 'check'
                ? <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                : <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              }
              {item}
            </li>
          ))}
        </ul>
      </div>
    )
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-white w-full md:max-w-2xl max-h-[92vh] md:rounded-3xl rounded-t-3xl overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-start justify-between z-10">
          <div>
            {program.subtitle && <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-1">{program.subtitle}</p>}
            <h3 className="text-xl font-bold text-gray-900 leading-tight">{program.title}</h3>
          </div>
          <button onClick={onClose} className="ml-4 flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <Section title="Eligibility" items={parseList(program.eligibility)} icon="check" />
          <Section title="Loan Details" items={parseList(program.loanDetails)} icon="check" />

          {parseList(program.bestFor).length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Best For</h4>
              <ul className="space-y-2">
                {parseList(program.bestFor).map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Section title="Not For" items={parseList(program.notFor)} icon="x" />
          <Section title="Requirements" items={parseList(program.requirements)} icon="check" />
          <Section title="Possible Documentation" items={parseList(program.documentation)} icon="check" />
          <Section title="Limitations" items={parseList(program.limitations)} icon="x" />

          {program.financialInstitution && (
            <div className="mb-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Financial Institution</p>
              <p className="text-gray-900 font-semibold">{program.financialInstitution}</p>
            </div>
          )}

          {/* Assistance CTA */}
          <div className="border-t border-gray-100 pt-6">
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Need help navigating your options? Our lending specialists will guide you through the application process.
            </p>
            <a
              href={program.paymentLink || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full bg-gray-900 hover:bg-red-600 text-white px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group"
            >
              <span>Need Help Navigating Options  $50 Loan Assistance Fee</span>
              <ArrowRight className="w-5 h-5 flex-shrink-0 ml-3 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Program Card ───────────────────────────────────────────────────────── */
function ProgramCard({ program, index, onViewDetails }: { program: LoanProgram; index: number; onViewDetails: () => void }) {
  return (
    <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="aspect-[3/4] relative">
          {program.coverImage ? (
            <Image src={program.coverImage} alt={program.title || ''} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${CARD_GRADIENTS[index % CARD_GRADIENTS.length]} flex flex-col items-start justify-end p-6`}>
              <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">{program.subtitle}</span>
              <h3 className="text-white text-xl font-bold leading-tight">{program.title}</h3>
              {parseList(program.loanDetails).slice(0, 2).map((d, i) => (
                <p key={i} className="text-white/50 text-xs mt-1">{d}</p>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white border border-t-0 border-gray-100 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600 mb-0.5">{program.subtitle}</p>
          <p className="text-gray-900 font-bold text-sm mb-3 leading-snug">{program.title}</p>
          <button
            onClick={onViewDetails}
            className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-red-600 text-white text-xs font-semibold py-2.5 rounded-full transition-all duration-300"
          >
            View Program Details <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function ServicesPage() {
  const [programs, setPrograms] = useState<LoanProgram[]>([]);
  const [loadingPrograms, setLoadingPrograms] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState<LoanProgram | null>(null);
  const [industryPrograms, setIndustryPrograms] = useState<any[]>([]);
  const [loadingIndustry, setLoadingIndustry] = useState(true);
  const [selectedIndustryProgram, setSelectedIndustryProgram] = useState<any>(null);
  const [heroReady, setHeroReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* Auto-advance every 3 seconds  stop at last scrollable index, then loop */
  useEffect(() => {
    if (isPaused || programs.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndex(prev => {
        const container = carouselRef.current;
        const maxScroll = container ? container.scrollWidth - container.clientWidth : Infinity;
        const lastScrollable = cardRefs.current.findLastIndex(
          c => c && c.offsetLeft <= maxScroll
        );
        const limit = lastScrollable >= 0 ? lastScrollable : programs.length - 1;
        return prev >= limit ? 0 : prev + 1;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, programs.length]);

  /* Scroll to active card  clamp so we never scroll past the last real card */
  useEffect(() => {
    const container = carouselRef.current;
    const card = cardRefs.current[activeIndex];
    if (!card || !container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const target = Math.min(card.offsetLeft, maxScroll);
    container.scrollTo({ left: target, behavior: 'smooth' });
  }, [activeIndex]);

  useEffect(() => {
    BaseCrudService.getAll('industryalignedprograms')
      .then(res => setIndustryPrograms(res.items || []))
      .catch(() => setIndustryPrograms([]))
      .finally(() => setLoadingIndustry(false));
  }, []);

  useEffect(() => {
    BaseCrudService.getAll<LoanProgram>('loanPrograms')
      .then(res => {
        const live = (res.items || []).filter(p => p.published !== false && p.title);
        setPrograms(live.length > 0 ? live : SAMPLE_PROGRAMS);
      })
      .catch(() => setPrograms(SAMPLE_PROGRAMS))
      .finally(() => setLoadingPrograms(false));
  }, []);

  const heroItem = (delay: number): React.CSSProperties => ({
    transition: 'opacity 900ms ease-out, transform 900ms ease-out',
    transitionDelay: heroReady ? `${delay}ms` : '0ms',
    opacity: heroReady ? 1 : 0,
    transform: heroReady ? 'translateY(0)' : 'translateY(24px)',
  });

  const scrollCarousel = (dir: 'left' | 'right') => {
    setActiveIndex(prev =>
      dir === 'right'
        ? (prev + 1) % programs.length
        : (prev - 1 + programs.length) % programs.length
    );
  };

  return (
    <div className="min-h-screen bg-white font-paragraph overflow-x-hidden">
      <Header />

      {/* ── 1. HERO ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#0C0C0C] min-h-[90vh] flex items-center overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-red-600 blur-[120px]" />
          <div className="absolute bottom-20 right-40 w-64 h-64 rounded-full bg-red-800 blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-32">
          <div className="max-w-3xl">
            <div style={heroItem(0)}>
              <span className="inline-block text-red-500 text-xs font-bold uppercase tracking-widest border border-red-500/30 px-4 py-1.5 rounded-full mb-8">
                GeeGoals Services
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-8" style={heroItem(120)}>
              Become a Business<br />
              <span className="text-white/40">Banks Want to</span><br />
              <span className="text-red-500">Lend To</span>
            </h1>
            <p className="text-white/60 text-base md:text-lg font-normal leading-relaxed max-w-2xl mb-10" style={heroItem(240)}>
              Growth depends on structure, not just access to capital. Better structure creates better lending opportunities. That's why we believe small businesses deserve financial partners who understand their industry, operational realities, and long-term goals.
            </p>
            <div style={heroItem(360)}>
              <a
                href="/documents/lendability-report-sample.pdf"
                download
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 shadow-xl shadow-red-600/25"
              >
                <Download className="w-5 h-5" />
                Download our Lendability Report™ sample
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WE HELP SMALL BUSINESSES ─────────────────────────────── */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
              We Help Small Businesses
            </h2>
          </AnimatedElement>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Card 1  Improve Cash Flow */}
            <AnimatedElement direction="up" delay={0} className="h-full">
              <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-white border border-gray-100 shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300">
                <div className="mb-6 mt-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-16 h-16 text-gray-900 mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M384 160c-17.7 0-32-14.3-32-32s14.3-32 32-32l160 0c17.7 0 32 14.3 32 32l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-82.7L342.6 374.6c-12.5 12.5-32.8 12.5-45.3 0L192 269.3 54.6 406.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l160-160c12.5-12.5 32.8-12.5 45.3 0L320 306.7 466.7 160 384 160z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Improve Cash Flow</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We identify and close the gaps in your cash cycle so lenders see a business that can confidently service debt  and so you can operate without the stress of unpredictable income.
                </p>
              </div>
            </AnimatedElement>

            {/* Card 2  Increase Lending Capacity */}
            <AnimatedElement direction="up" delay={120} className="h-full">
              <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-red-600 hover:shadow-xl hover:shadow-red-300/40 hover:-translate-y-1 transition-all duration-300">
                <div className="mb-6 mt-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 text-white mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M271.9 20.2c-9.8-5.6-21.9-5.6-31.8 0l-224 128c-12.6 7.2-18.8 22-15.1 36S17.5 208 32 208l32 0 0 208 0 0-51.2 38.4C4.7 460.4 0 469.9 0 480 0 497.7 14.3 512 32 512l448 0c17.7 0 32-14.3 32-32 0-10.1-4.7-19.6-12.8-25.6l-51.2-38.4 0-208 32 0c14.5 0 27.2-9.8 30.9-23.8s-2.5-28.8-15.1-36l-224-128zM400 208l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zM256 96a32 32 0 1 1 0 64 32 32 0 1 1 0-64z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Increase Lending Capacity</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  We restructure your financials and documentation to qualify for higher loan amounts, better rates, and more favorable terms  giving you leverage that scales with your ambition.
                </p>
              </div>
            </AnimatedElement>

            {/* Card 3  Strengthen Operations */}
            <AnimatedElement direction="up" delay={240} className="h-full">
              <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-white border border-gray-100 shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300">
                <div className="mb-6 mt-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 text-gray-900 mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Strengthen Business Operations</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We align your operational structure with what lenders actually look for  from expense management to revenue diversification  making your business more bankable and more resilient.
                </p>
              </div>
            </AnimatedElement>


          </div>

          {/* CTA */}
          <AnimatedElement className="flex justify-center">
            <a
              href="#"
              className="inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
            >
              Book a Strategic Lending Consultation
              <ArrowRight className="w-5 h-5" />
            </a>
          </AnimatedElement>
        </div>
      </section>

      {/* ── 3. PLATFORM CTA ──────────────────────────────────────────── */}
      <section className="py-24 bg-red-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedElement>
              <span className="inline-block text-white/60 text-xs font-bold uppercase tracking-widest border border-white/20 px-4 py-1.5 rounded-full mb-6">
                GeeGoals Platform
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Need a Faster Lending Solution?
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-10">
                Join the GeeGoals platform to connect with industry-specific financial providers rated by small business owners. Get matched with the right lender  fast.
              </p>
              <a
                href="https://app.geegoals.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 shadow-xl"
              >
                Sign Up Now <ArrowRight className="w-5 h-5" />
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">Book a Free Consultation</h2>
            <p className="text-gray-500 text-lg mt-4 max-w-xl mx-auto">Meet with one of our experts and get personalized guidance for your business.</p>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Consultant 1 — Yos */}
            <AnimatedElement direction="up" delay={0} className="h-full">
              <div className="h-full bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300 flex flex-col">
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
                    className="mt-7 w-full text-center bg-gray-900 hover:bg-red-600 text-white py-3.5 rounded-2xl font-semibold text-sm transition-colors duration-300"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </AnimatedElement>

            {/* Consultant 2 — Marcus */}
            <AnimatedElement direction="up" delay={120} className="h-full">
              <div className="h-full bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300 flex flex-col">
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
                    className="mt-7 w-full text-center bg-gray-900 hover:bg-red-600 text-white py-3.5 rounded-2xl font-semibold text-sm transition-colors duration-300"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* ── 5. LOAN PROGRAMS CAROUSEL ────────────────────────────────── */}
      <section className="py-24 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="flex items-end justify-between mb-12 flex-wrap gap-6">
            <div>
              <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Lending Programs</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 leading-tight">
                Explore Industry-Aligned<br />Lending Programs
              </h2>
            </div>
            {/* Carousel nav */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollCarousel('left')}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-900 hover:border-gray-900 hover:text-white transition-all duration-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-900 hover:border-gray-900 hover:text-white transition-all duration-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </AnimatedElement>

          {loadingPrograms ? (
            <div className="flex gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-72 rounded-2xl bg-gray-200 animate-pulse aspect-[3/4]" />
              ))}
            </div>
          ) : (
            <>
              <style>{`#loan-carousel::-webkit-scrollbar { display: none; }`}</style>
              <div
                id="loan-carousel"
                ref={carouselRef}
                className="flex gap-6 overflow-x-auto pb-4 scroll-smooth"
                style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {programs.map((program, i) => (
                  <div
                    key={program._id}
                    ref={el => { cardRefs.current[i] = el; }}
                    className="flex-shrink-0 w-64 md:w-72 snap-start"
                  >
                    <ProgramCard
                      program={program}
                      index={i}
                      onViewDetails={() => setSelectedProgram(program)}
                    />
                  </div>
                ))}
              </div>

              {/* Dot indicators  only show indices that actually scroll the carousel */}
              <div className="flex justify-center gap-2 mt-6">
                {programs.map((_, i) => {
                  const container = carouselRef.current;
                  const card = cardRefs.current[i];
                  if (container && card) {
                    const maxScroll = container.scrollWidth - container.clientWidth;
                    if (card.offsetLeft > maxScroll) return null;
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`rounded-full transition-all duration-300 ${
                        i === activeIndex ? 'w-6 h-2 bg-red-600' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  );
                })}
              </div>
            </>
          )}

          <AnimatedElement className="mt-12 text-center">
            <p className="text-gray-400 text-sm">
              Programs and eligibility requirements are subject to change. Contact us to confirm current availability.
            </p>
          </AnimatedElement>
        </div>
      </section>

      {/* ── 6. INDUSTRY-ALIGNED LENDING PROGRAMS ────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-end">
              <div>
                <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Explore Opportunities</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                  Industry-Aligned<br />Lending Programs
                </h2>
              </div>
              <div>
                <p className="text-gray-500 text-base leading-relaxed">
                  Discover specialized lending programs tailored to different industries and business needs. Each program is designed to support growth and success in your sector.
                </p>
              </div>
            </div>
          </AnimatedElement>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {loadingIndustry ? (
              <div className="col-span-full text-center py-12 text-gray-500">Loading programs...</div>
            ) : industryPrograms.length > 0 ? (
              industryPrograms.map((program, i) => (
                <AnimatedElement key={program._id} direction="up" delay={i * 80}>
                  <div className="h-full rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    {program.image && (
                      <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                        <Image src={program.image} alt={program.programTitle} className="w-full h-full object-cover" width={400} height={192} />
                      </div>
                    )}
                    <div className="p-8 flex flex-col flex-grow">
                      {program.category && (
                        <span className="inline-block bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 self-start">
                          {program.category}
                        </span>
                      )}
                      {program.svgIconPath && program.svgIconViewBox && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox={program.svgIconViewBox} className="w-12 h-12 text-red-600 mb-4" fill="currentColor" aria-hidden="true">
                          <path d={program.svgIconPath} />
                        </svg>
                      )}
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{program.programTitle}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow">{program.programDescription}</p>
                      <button
                        onClick={() => setSelectedIndustryProgram(program)}
                        className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold text-sm transition-colors self-start"
                      >
                        View Details <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </AnimatedElement>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500">No programs available yet.</div>
            )}
          </div>
        </div>
      </section>

      <Footer />

      {/* Loan program modal */}
      {selectedProgram && (
        <ProgramModal program={selectedProgram} onClose={() => setSelectedProgram(null)} />
      )}

      {/* Industry program modal */}
      {selectedIndustryProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedIndustryProgram(null)}>
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
              <h2 className="text-2xl font-bold text-gray-900">{selectedIndustryProgram.programTitle}</h2>
              <button onClick={() => setSelectedIndustryProgram(null)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              {selectedIndustryProgram.image && (
                <div className="rounded-2xl overflow-hidden">
                  <Image src={selectedIndustryProgram.image} alt={selectedIndustryProgram.programTitle} className="w-full h-64 object-cover" width={600} height={256} />
                </div>
              )}
              {selectedIndustryProgram.category && (
                <span className="inline-block bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {selectedIndustryProgram.category}
                </span>
              )}
              {selectedIndustryProgram.svgIconPath && selectedIndustryProgram.svgIconViewBox && (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox={selectedIndustryProgram.svgIconViewBox} className="w-16 h-16 text-red-600" fill="currentColor" aria-hidden="true">
                  <path d={selectedIndustryProgram.svgIconPath} />
                </svg>
              )}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Description</h4>
                <p className="text-gray-600 leading-relaxed">{selectedIndustryProgram.programDescription}</p>
              </div>
              {selectedIndustryProgram.callToActionUrl && selectedIndustryProgram.callToActionText && (
                <div className="pt-4 border-t border-gray-200">
                  <a href={selectedIndustryProgram.callToActionUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                    {selectedIndustryProgram.callToActionText} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
