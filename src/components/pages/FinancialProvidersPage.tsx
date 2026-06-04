import Header from '@/components/Header';
import Footer from '@/components/Footer';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { BaseCrudService } from '@/integrations';
import { Image } from '@/components/ui/image';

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

/* ─── Data ───────────────────────────────────────────────────────────────── */
const HERO_BENEFITS = [
  { num: '01', title: 'Zero Tech Overhead', desc: 'No integrations, no IT involvement, no implementation costs.' },
  { num: '02', title: 'Marketing Differentiation', desc: 'Stand out with industry-specific digital visibility.' },
  { num: '03', title: 'Control the Message', desc: 'Promote only Compliance-Approved products your team trusts.' },
  { num: '04', title: 'Pre-Vetted Business Leads', desc: 'Receive qualified, strategic leads that are ready to act.' },
];

const INSTITUTION_TYPES = ['Bank', 'Credit Union', 'CDFI', 'SBA Lender', 'Private Lender', 'Other'];

const INPUT = [
  'w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5',
  'text-sm text-gray-900 placeholder:text-gray-400 outline-none',
  'focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-100',
  'transition-all duration-200',
].join(' ');

const LABEL = 'block text-sm font-medium text-gray-700 mb-2';

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function FinancialProvidersPage() {
  const [heroReady, setHeroReady] = useState(false);
  const [activeBenefit, setActiveBenefit] = useState(0);
  const [benefitZoom, setBenefitZoom] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    bestDate: '', bestTime: '', institutionType: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [features, setFeatures] = useState<any[]>([]);
  const [isLoadingFeatures, setIsLoadingFeatures] = useState(true);
  const [industryPrograms, setIndustryPrograms] = useState<any[]>([]);
  const [isLoadingIndustryPrograms, setIsLoadingIndustryPrograms] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const result = await BaseCrudService.getAll('lendingprograms');
        setFeatures(result.items || []);
      } catch (error) {
        console.error('Failed to fetch lending programs:', error);
        setFeatures([]);
      } finally {
        setIsLoadingFeatures(false);
      }
    };
    fetchFeatures();
  }, []);

  useEffect(() => {
    const fetchIndustryPrograms = async () => {
      try {
        const result = await BaseCrudService.getAll('industryalignedprograms');
        setIndustryPrograms(result.items || []);
      } catch (error) {
        console.error('Failed to fetch industry-aligned programs:', error);
        setIndustryPrograms([]);
      } finally {
        setIsLoadingIndustryPrograms(false);
      }
    };
    fetchIndustryPrograms();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setBenefitZoom(false);
      setTimeout(() => {
        setActiveBenefit(prev => (prev + 1) % HERO_BENEFITS.length);
        setBenefitZoom(true);
      }, 350);
    }, 1600);
    return () => clearInterval(id);
  }, []);

  const heroStyle = (delay: number): React.CSSProperties => ({
    transition: 'opacity 900ms ease-out, transform 900ms ease-out',
    transitionDelay: heroReady ? `${delay}ms` : '0ms',
    opacity: heroReady ? 1 : 0,
    transform: heroReady ? 'translateY(0)' : 'translateY(24px)',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white font-paragraph overflow-x-hidden">
      <Header />

      {/* ── 1. HERO ────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#0C0C0C] min-h-screen flex items-center overflow-hidden">
        {/* Grid texture  matches AboutPage */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-red-600/10 blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* Left  headline */}
            <div>
              <div style={heroStyle(0)}>
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-10">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-white/60 text-sm tracking-widest uppercase">For Financial Providers</span>
                </div>
              </div>

              <div style={heroStyle(150)}>
                <h1 className="font-bold text-white leading-[1.05] tracking-tight mb-6">
                  <span className="block text-5xl md:text-6xl lg:text-7xl">Be Where</span>
                  <span className="block text-5xl md:text-6xl lg:text-7xl text-white/40">Small Businesses</span>
                  <span className="block text-5xl md:text-6xl lg:text-7xl text-red-500 mt-1">Start Their</span>
                  <span className="block text-5xl md:text-6xl lg:text-7xl">Banking Journey</span>
                </h1>
              </div>

              <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-md" style={heroStyle(300)}>
                We are your digital center of influence  growing your visibility, building trust, and delivering qualified leads with zero tech overhead.
              </p>

              <div style={heroStyle(400)}>
                <a
                  href="#become-vendor"
                  className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-2xl shadow-red-600/25"
                >
                  Become a Financial Provider <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right  numbered benefit list */}
            <div style={heroStyle(220)}>
              {HERO_BENEFITS.map((b, i) => {
                const isActive = i === activeBenefit;
                return (
                  <div
                    key={b.num}
                    className={`flex gap-5 py-6 ${i < HERO_BENEFITS.length - 1 ? 'border-b border-white/[0.08]' : ''}`}
                    style={{
                      transform: isActive && benefitZoom ? 'scale(1.04) translateX(6px)' : 'scale(1) translateX(0)',
                      opacity: isActive ? 1 : 0.45,
                      transition: 'transform 350ms ease-in-out, opacity 350ms ease-in-out',
                    }}
                  >
                    <span className="text-red-500 font-black text-base tabular-nums pt-0.5 w-8 flex-shrink-0">{b.num}</span>
                    <div>
                      <h3 className="text-white font-semibold text-base mb-1">{b.title}</h3>
                      <p className="text-white/40 text-sm leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. WHY / FEATURES ──────────────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header row */}
          <AnimatedElement className="mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-end">
              <div>
                <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Why Partner With Us</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                  Why Become A Financial<br />Provider on GeeGoals?
                </h2>
              </div>
              <div className="space-y-3">
                <p className="text-gray-500 text-base leading-relaxed">
                  At GeeGoals, we're more than a lead-generation platform  we're your trusted ally in creating stronger, bankable businesses in the communities you serve.
                </p>
                <p className="text-gray-500 text-base leading-relaxed">
                  Our mission is rooted in integrity, transparency, and impact. Every bankable business we help develop builds long-term trust in your institution.
                </p>
              </div>
            </div>
          </AnimatedElement>

          {/* 4-card feature grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {isLoadingFeatures ? (
              <div className="col-span-full text-center py-12 text-gray-500">Loading programs...</div>
            ) : features.length > 0 ? (
              features.map((feature, i) => (
                <AnimatedElement key={feature._id} direction="up" delay={i * 80}>
                  <div className="h-full rounded-[2rem] p-8 flex flex-col items-center text-center bg-white border border-gray-100 shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300">
                    <div className="mb-6 mt-2">
                      {feature.programSvgIconPath && feature.programSvgIconViewBox && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox={feature.programSvgIconViewBox} className="w-16 h-16 text-red-600 mx-auto" fill="currentColor" aria-hidden="true">
                          <path d={feature.programSvgIconPath} />
                        </svg>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.programTitle}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{feature.programDescription}</p>
                  </div>
                </AnimatedElement>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500">No programs available</div>
            )}
          </div>
        </div>
      </section>

      {/* ── 3. INDUSTRY-ALIGNED LENDING PROGRAMS ────────────────────────────── */}
      <section className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header row */}
          <AnimatedElement className="mb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-end">
              <div>
                <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Explore Opportunities</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                  Explore Industry-Aligned<br />Lending Programs
                </h2>
              </div>
              <div className="space-y-3">
                <p className="text-gray-500 text-base leading-relaxed">
                  Discover specialized lending programs tailored to different industries and business needs. Each program is designed to support growth and success in your sector.
                </p>
              </div>
            </div>
          </AnimatedElement>

          {/* Industry programs grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {isLoadingIndustryPrograms ? (
              <div className="col-span-full text-center py-12 text-gray-500">Loading programs...</div>
            ) : industryPrograms.length > 0 ? (
              industryPrograms.map((program, i) => (
                <AnimatedElement key={program._id} direction="up" delay={i * 80}>
                  <div className="h-full rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-gray-300/60 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    {/* Image section */}
                    {program.image && (
                      <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                        <Image
                          src={program.image}
                          alt={program.programTitle}
                          className="w-full h-full object-cover"
                          width={400}
                          height={192}
                        />
                      </div>
                    )}
                    
                    {/* Content section */}
                    <div className="p-8 flex flex-col flex-grow">
                      {/* Category badge */}
                      {program.category && (
                        <div className="mb-3">
                          <span className="inline-block bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                            {program.category}
                          </span>
                        </div>
                      )}
                      
                      {/* Icon */}
                      <div className="mb-4">
                        {program.svgIconPath && program.svgIconViewBox && (
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox={program.svgIconViewBox} className="w-12 h-12 text-red-600" fill="currentColor" aria-hidden="true">
                            <path d={program.svgIconPath} />
                          </svg>
                        )}
                      </div>
                      
                      {/* Title and description */}
                      <h3 className="text-xl font-bold text-gray-900 mb-2 text-left">{program.programTitle}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow text-left">{program.programDescription}</p>
                      
                      {/* Button */}
                      <button
                        onClick={() => {
                          setSelectedProgram(program);
                          setIsModalOpen(true);
                        }}
                        className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold text-sm transition-colors self-start"
                      >
                        View Details <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </AnimatedElement>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500">No programs available</div>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. PLATFORM VIDEO ──────────────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedElement className="text-center mb-14">
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Live Demo</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
              See Our Platform in Action
            </h2>
            <p className="text-gray-400 text-base mt-4 max-w-xl mx-auto leading-relaxed">
              Watch how GeeGoals connects financial institutions with qualified small business owners in real time.
            </p>
          </AnimatedElement>

          <AnimatedElement direction="up" delay={80}>
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/80 ring-1 ring-gray-200">
              <div className="aspect-video bg-gray-900">
                <iframe
                  src="https://www.youtube.com/embed/VIDEO_ID?rel=0&modestbranding=1"
                  title="GeeGoals Platform Demo"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </AnimatedElement>
        </div>
      </section>

      {/* ── 5. CONTACT FORM ────────────────────────────────────────────────── */}
      <section id="become-vendor" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left  info */}
            <AnimatedElement direction="left" className="lg:sticky lg:top-32">
              <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Get Started</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight mb-6">
                Become a Financial<br />
                <span className="text-gray-300 font-normal">Vendor Today.</span>
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-10">
                Fill out the form and a member of our team will reach out to schedule your onboarding and answer any questions about the platform.
              </p>

              <div className="space-y-4">
                {[
                  'Free to join  no setup fees',
                  'Compliance-safe product promotion',
                  'Access to pre-vetted small business leads',
                  'Dedicated onboarding support',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-red-600" />
                    </div>
                    <p className="text-gray-600 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </AnimatedElement>

            {/* Right  form card */}
            <AnimatedElement direction="right">
              <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-xl shadow-gray-100/60">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Contact us</h3>
                <p className="text-gray-400 text-sm mb-8">We'll get back to you within 1–2 business days.</p>

                {submitted ? (
                  <div className="py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
                      <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h4>
                    <p className="text-gray-500 text-sm">We'll be in touch within 1–2 business days.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={LABEL}>First name <span className="text-red-500">*</span></label>
                        <input
                          name="firstName" required value={formData.firstName} onChange={handleChange}
                          placeholder="Jane" className={INPUT}
                        />
                      </div>
                      <div>
                        <label className={LABEL}>Last name</label>
                        <input
                          name="lastName" value={formData.lastName} onChange={handleChange}
                          placeholder="Doe" className={INPUT}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={LABEL}>Email <span className="text-red-500">*</span></label>
                      <input
                        name="email" type="email" required value={formData.email} onChange={handleChange}
                        placeholder="jane@institution.com" className={INPUT}
                      />
                    </div>

                    <div>
                      <label className={LABEL}>Phone</label>
                      <input
                        name="phone" type="tel" value={formData.phone} onChange={handleChange}
                        placeholder="+1 (555) 000-0000" className={INPUT}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={LABEL}>Best Date</label>
                        <input
                          name="bestDate" type="date" value={formData.bestDate} onChange={handleChange}
                          className={INPUT}
                        />
                      </div>
                      <div>
                        <label className={LABEL}>Best Time</label>
                        <input
                          name="bestTime" type="time" value={formData.bestTime} onChange={handleChange}
                          className={INPUT}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={LABEL}>Institution Type <span className="text-red-500">*</span></label>
                      <select
                        name="institutionType" required value={formData.institutionType} onChange={handleChange}
                        className={`${INPUT} cursor-pointer`}
                      >
                        <option value="">Select type…</option>
                        {INSTITUTION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className={LABEL}>Message</label>
                      <textarea
                        name="message" rows={4} value={formData.message} onChange={handleChange}
                        placeholder="Tell us about your institution and goals…"
                        className={`${INPUT} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gray-900 hover:bg-red-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 text-sm tracking-wide mt-2"
                    >
                      Submit Application
                    </button>

                  </form>
                )}
              </div>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal header */}
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
              <h2 className="text-2xl font-bold text-gray-900">{selectedProgram.programTitle}</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Modal content */}
            <div className="p-8 space-y-6">
              {/* Image */}
              {selectedProgram.image && (
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src={selectedProgram.image}
                    alt={selectedProgram.programTitle}
                    className="w-full h-64 object-cover"
                    width={600}
                    height={256}
                  />
                </div>
              )}

              {/* Category */}
              {selectedProgram.category && (
                <div>
                  <span className="inline-block bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {selectedProgram.category}
                  </span>
                </div>
              )}

              {/* Icon and title */}
              <div>
                {selectedProgram.svgIconPath && selectedProgram.svgIconViewBox && (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox={selectedProgram.svgIconViewBox} className="w-16 h-16 text-red-600 mb-4" fill="currentColor" aria-hidden="true">
                    <path d={selectedProgram.svgIconPath} />
                  </svg>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedProgram.programTitle}</h3>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Description</h4>
                <p className="text-gray-600 leading-relaxed">{selectedProgram.programDescription}</p>
              </div>

              {/* Call to action */}
              {selectedProgram.callToActionUrl && selectedProgram.callToActionText && (
                <div className="pt-4 border-t border-gray-200">
                  <a
                    href={selectedProgram.callToActionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    {selectedProgram.callToActionText} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
