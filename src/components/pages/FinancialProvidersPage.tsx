import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { FinancialProvidersLogos } from '@/entities';
import { ArrowRight, Check } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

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

const FEATURES = [
  {
    viewBox: '0 0 512 512',
    path: 'M448 256A192 192 0 1 0 64 256a192 192 0 1 0 384 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm256 80a80 80 0 1 0 0-160 80 80 0 1 0 0 160zm0-224a144 144 0 1 1 0 288 144 144 0 1 1 0-288zM224 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z',
    title: 'Targeted Alignment',
    desc: 'Match with growth-ready businesses by sector, location, and financial need.',
  },
  {
    viewBox: '0 0 640 512',
    path: 'M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l280.6 101.3c4.5 1.6 9.1 2.4 13.7 2.4s9.2-.8 13.7-2.4L624.2 182.6c9.5-3.4 15.8-12.5 15.8-22.6s-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32zM128 408c0 35.3 86 72 192 72s192-36.7 192-72L496 288l-176 64-176-64 0 120z',
    title: 'Streamlined Education',
    desc: 'Product-specific content controlled and approved by your institution.',
  },
  {
    viewBox: '0 0 448 512',
    path: 'M349.4 44.6c5.9-13.7 1.5-29.7-10.6-38.5s-28.6-8-39.9 1.8l-256 224c-10 8.8-13.6 22.9-8.9 35.3S50.7 288 64 288H175.5L98.6 467.4c-5.9 13.7-1.5 29.7 10.6 38.5s28.6 8 39.9-1.8l256-224c10-8.8 13.6-22.9 8.9-35.3s-17.5-20.9-30.9-20.9H271.5L349.4 44.6z',
    title: 'Shorter Sales Cycles',
    desc: 'Informed, pre-qualified business owners who are ready to engage.',
  },
  {
    viewBox: '0 0 512 512',
    path: 'M256 0c4.6 0 9.2 1 13.4 2.9L457.7 82.8c22 9.3 38.4 31 38.3 57.2c-.5 99.2-41.3 280.7-213.6 363.2c-16.7 8-36.1 8-52.8 0C57.3 420.7 16.5 239.2 16 140c-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.8 1 251.4 0 256 0z',
    title: 'Digital Compliance',
    desc: 'Strengthen your digital footprint while staying fully compliant.',
  },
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
  const [logos, setLogos] = useState<FinancialProvidersLogos[]>([]);

  useEffect(() => {
    BaseCrudService.getAll<FinancialProvidersLogos>('FinancialprovidersLogos')
      .then(r => { console.log('logos result:', r); setLogos(r.items || []); })
      .catch(e => console.error('Error loading provider logos:', e));
  }, []);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    bestDate: '', bestTime: '', institutionType: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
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

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">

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
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">Be Where</span>
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white/40">Small Businesses</span>
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-red-500 mt-1">Start Their</span>
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">Banking Journey</span>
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
      <section className="py-16 md:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header row */}
          <AnimatedElement className="mb-16">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-end">
              <div>
                <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Why Partner With Us</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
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
            {FEATURES.map(({ viewBox, path, title, desc }, i) => (
              <AnimatedElement key={i} direction="up" delay={i * 80}>
                <div className="h-full bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] p-8 flex flex-col items-center text-center shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:-translate-y-3 hover:scale-[1.01] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] transition-all duration-500">
                  <div className="mb-6 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox={viewBox} className="w-16 h-16 text-red-600 mx-auto" fill="currentColor" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>




      {/* ── 3. OUR FINANCIAL PROVIDERS LOGOS ──────────────────────────────── */}
      {logos.length > 0 && (
        <section className="relative py-20 md:py-28 bg-[#0C0C0C] overflow-hidden">
          {/* Grid texture */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
          {/* Red glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-red-600/10 blur-[100px] pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-6">
            <AnimatedElement className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-white/60 text-xs tracking-widest uppercase font-semibold">Our Financial Providers</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                Trusted by Leading<br />
                <span className="text-white/30 font-normal">Financial Institutions</span>
              </h2>
            </AnimatedElement>

            {/* Divider lines */}
            <div className="flex items-center gap-6 mb-12">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/10" />
              <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/10" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              {logos.map((logo, i) => logo.image && (
                <AnimatedElement key={logo._id} delay={i * 80}>
                  <div className="group bg-white rounded-2xl px-8 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_40px_rgba(220,38,38,0.2)] hover:scale-105 transition-all duration-300 cursor-default">
                    <Image
                      src={logo.image}
                      alt="Financial Provider"
                      width={140}
                      height={56}
                      className="h-20 w-auto object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-300"
                    />
                  </div>
                </AnimatedElement>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 4. PLATFORM VIDEO ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedElement className="text-center mb-14">
            <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Live Demo</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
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
      <section id="become-vendor" className="py-16 md:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left  info */}
            <AnimatedElement direction="left" className="lg:sticky lg:top-32">
              <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Get Started</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight mb-6">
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
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] p-8 md:p-10 shadow-xl shadow-gray-100/60">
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 text-sm tracking-wide mt-2"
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

      <Footer />
    </div>
  );
}
