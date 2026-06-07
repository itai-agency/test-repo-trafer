import Header from '@/components/Header';
import Footer from '@/components/Footer';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

/* ─── Scroll-triggered animation wrapper ─────────────────────────────────── */
const AnimatedElement: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}> = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const hiddenClasses = {
    up: 'opacity-0 translate-y-12',
    left: 'opacity-0 -translate-x-12',
    right: 'opacity-0 translate-x-12',
  }[direction];

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out will-change-transform ${
        isVisible ? 'opacity-100 translate-y-0 translate-x-0' : hiddenClasses
      } ${className}`}
    >
      {children}
    </div>
  );
};

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function AboutPage() {
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const heroItem = (delayMs: number) =>
    `transition-all duration-1000 ease-out ${
      heroReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`;

  const heroItemStyle = (delayMs: number): React.CSSProperties => ({
    transitionDelay: heroReady ? `${delayMs}ms` : '0ms',
  });

  return (
    <div className="min-h-screen bg-white font-paragraph overflow-x-hidden">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-6 pt-24 pb-20 overflow-hidden">
        {/* Background grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Red glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-red-600/10 blur-[120px]" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-10 ${heroItem(0)}`}
            style={heroItemStyle(0)}
          >
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="text-white/60 text-sm tracking-widest uppercase">Founder's Story</span>
          </div>

          <h1 className="text-white font-bold leading-[1.05] tracking-tight mb-8">
            <span
              className={`block text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl ${heroItem(0)}`}
              style={heroItemStyle(200)}
            >
              "Nothing Special.
            </span>
            <span
              className={`block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white/50 mt-2 ${heroItem(0)}`}
              style={heroItemStyle(400)}
            >
              I Just Decided to Do
            </span>
            <span
              className={`block text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-red-600 mt-1 ${heroItem(0)}`}
              style={heroItemStyle(600)}
            >
              Something About it."
            </span>
          </h1>

          <p
            className={`text-white/40 text-lg mt-10 tracking-wider uppercase ${heroItem(0)}`}
            style={heroItemStyle(900)}
          >
            Yosmel Gutierrez  Founder, GeeGoals
          </p>
        </div>

        {/* Scroll cue */}
        <div
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${heroItem(0)}`}
          style={heroItemStyle(1200)}
        >
          <span className="text-white/20 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* ── MY STORY ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-start">

            {/* Photo column */}
            <AnimatedElement direction="left" className="lg:col-span-4">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden bg-gray-100 aspect-[3/4]">
                  <Image src="/images/profile-yosmel.png" alt="Yosmel Gutierrez" className="w-full h-full object-cover object-top" />
                </div>
                {/* Name card */}
                <div className="absolute -bottom-6 right-0 sm:-right-4 bg-white rounded-2xl shadow-xl p-4 sm:p-5 border border-gray-100">
                  <p className="font-bold text-gray-900 text-base">Yosmel Gutierrez</p>
                  <p className="text-red-600 text-sm font-medium">Founder, GeeGoals</p>
                  <div className="flex gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-red-600 text-red-600" />
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedElement>

            {/* Story column */}
            <div className="lg:col-span-8 lg:pt-4">
              <AnimatedElement direction="right">
                <span className="text-red-600 text-sm font-bold uppercase tracking-widest">My Story</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3 mb-8 leading-tight">
                  From Cuba to California.<br />
                  <span className="text-gray-400 font-normal">One Relationship Changed Everything.</span>
                </h2>
              </AnimatedElement>

              <AnimatedElement delay={100}>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  I came to the United States from Cuba with nothing but ambition and a deep belief
                  that hard work could build a better life. Like millions of immigrants before me, I
                  learned quickly that the American Dream is real  but it is not equally accessible
                  to everyone.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  My first lesson came the hard way. Wells Fargo opened an account for me without
                  properly explaining how fees worked. Within a short time, my account was $5 in the
                  negative, and I had no money to fix it. No one called to help. No one explained my
                  options. I was simply another face they looked past  another "alien."
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Even six years later, with the credit score and income to qualify, lenders still
                  declined me. The reason? I had no banking relationship with a national bank.
                </p>
              </AnimatedElement>

              {/* Pull quote */}
              <AnimatedElement delay={150}>
                <blockquote className="border-l-4 border-red-600 pl-6 py-2 mb-8">
                  <p className="text-2xl font-bold text-gray-900 leading-snug italic">
                    "That financial provider did not just help me get funded. He showed me what was possible when
                    someone in the financial system actually cares."
                  </p>
                </blockquote>
              </AnimatedElement>

              <AnimatedElement delay={200}>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Then I met a financial provider from School First Federal Credit Union who did something no one
                  had done before: he sat down with me, explained the system, showed me my options,
                  and treated me like a client worth investing in. That one relationship changed
                  everything. And that is exactly why I built GeeGoals.
                </p>
              </AnimatedElement>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-sm font-bold uppercase tracking-widest">The Problem We Are Solving</span>
          </AnimatedElement>

          {/* Big typographic statement */}
          <AnimatedElement delay={80}>
            <div className="relative rounded-3xl bg-[#0C0C0C] border border-white/10 border-b-[5px] border-b-white/20 overflow-hidden p-8 md:p-16 lg:p-20 mb-12 text-center shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }} />
              <div className="relative z-10">
                <p className="text-white/40 text-lg mb-4 uppercase tracking-widest">The real question is never "Is there capital?"</p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                  Can you <span className="text-red-600">access</span> it?
                </h2>
                <p className="text-white/50 text-xl max-w-2xl mx-auto">
                  And do you know how to use it to grow?
                </p>
              </div>
            </div>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedElement delay={100}>
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-3xl p-8 h-full shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)]">
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  The American Dream runs on one of the most powerful financial systems in the world.
                  At its foundation is a single concept: <strong className="text-gray-900">Lending.</strong> From credit
                  cards to mortgages, from business loans to capital markets, money is always flowing
                  from those who have it to those who can put it to productive use.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  For some, this understanding comes naturally. They grew up surrounded by it  the
                  education, the mentors, the networks, the generational resources to master the
                  strategic use of debt.
                </p>
              </div>
            </AnimatedElement>

            <AnimatedElement delay={180}>
              <div className="bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] rounded-3xl p-8 h-full shadow-[0_20px_40px_rgba(220,38,38,0.22),_inset_0_2px_4px_rgba(255,255,255,0.3)]">
                <p className="text-red-100 text-lg leading-relaxed mb-6">
                  For many immigrants, first-generation entrepreneurs, and working-class families,
                  debt feels confusing, overwhelming, or even frightening.
                </p>
                <p className="text-red-100 text-lg leading-relaxed mb-6">
                  Every successful entrepreneur who knows how to acquire and use capital has one
                  thing in common: <strong className="text-white">strong financial relationships.</strong> Not transactional
                  ones or predatory ones  built on trust, respect, education, and long-term alignment.
                </p>
                <p className="text-white font-semibold text-lg">
                  Not all of us come from generational wealth. And that is okay.
                  This is exactly why I built GeeGoals.
                </p>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ───────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-sm font-bold uppercase tracking-widest">What GeeGoals Does Today</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3 leading-tight">
              The Foundation of<br />
              <span className="text-red-600">Lendable Growth™</span>
            </h2>
            <p className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto">
              Is To Help small businesses determine whether debt creates sustainable growth
            </p>
          </AnimatedElement>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                number: '01',
                title: 'Get Connected',
                description: 'With banking and lending professionals who understand your industry — local financial providers who treat you like a client worth investing in.',
                viewBox: '0 0 576 512',
                path: 'M268.9 85.2L152.3 214.8c-4.6 5.1-4.4 13 .5 17.9 30.5 30.5 80 30.5 110.5 0l31.8-31.8c4.2-4.2 9.5-6.5 14.9-6.9 6.8-.6 13.8 1.7 19 6.9L505.6 376 576 320 576 32 464 96 440.2 80.1C424.4 69.6 405.9 64 386.9 64l-70.4 0c-1.1 0-2.3 0-3.4 .1-16.9 .9-32.8 8.5-44.2 21.1zM116.6 182.7L223.4 64 183.8 64c-25.5 0-49.9 10.1-67.9 28.1L112 96 0 32 0 320 156.4 450.3c23 19.2 52 29.7 81.9 29.7l15.7 0-7-7c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l41 41 9 0c19.1 0 37.8-4.3 54.8-12.3L359 441c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l32 32 17.5-17.5c8.9-8.9 11.5-21.8 7.6-33.1l-137.9-136.8-14.9 14.9c-49.3 49.3-129.1 49.3-178.4 0-23-23-23.9-59.9-2.2-84z',
                red: true,
              },
              {
                number: '02',
                title: 'Get Banked',
                description: 'With local banks, regional banks, credit unions, and CDFIs — institutions that see you as a long-term partner, not a transaction.',
                viewBox: '0 0 512 512',
                path: 'M271.9 20.2c-9.8-5.6-21.9-5.6-31.8 0l-224 128c-12.6 7.2-18.8 22-15.1 36S17.5 208 32 208l32 0 0 208 0 0-51.2 38.4C4.7 460.4 0 469.9 0 480 0 497.7 14.3 512 32 512l448 0c17.7 0 32-14.3 32-32 0-10.1-4.7-19.6-12.8-25.6l-51.2-38.4 0-208 32 0c14.5 0 27.2-9.8 30.9-23.8s-2.5-28.8-15.1-36l-224-128zM400 208l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zM256 96a32 32 0 1 1 0 64 32 32 0 1 1 0-64z',
                red: false,
              },
              {
                number: '03',
                title: 'Get Funded',
                description: 'With higher loan approvals, competitive rates, and transparent terms — guided by a Licensed Commercial Loan Broker and Certified Credit Analyst.',
                viewBox: '0 0 576 512',
                path: 'M288-16c-13.3 0-24 10.7-24 24l0 12-1.8 0c-36.6 0-66.2 29.7-66.2 66.2 0 33.4 24.9 61.6 58 65.7l61 7.6c5.1 .6 9 5 9 10.2 0 5.7-4.6 10.2-10.2 10.2L240 180c-15.5 0-28 12.5-28 28s12.5 28 28 28l24 0 0 12c0 13.3 10.7 24 24 24s24-10.7 24-24l0-12 1.8 0c36.6 0 66.2-29.7 66.2-66.2 0-33.4-24.9-61.6-58-65.7l-61-7.6c-5.1-.6-9-5-9-10.2 0-5.7 4.6-10.2 10.2-10.2L328 76c15.5 0 28-12.5 28-28s-12.5-28-28-28l-16 0 0-12c0-13.3-10.7-24-24-24zM109.3 341.5L66.7 384 32 384c-17.7 0-32 14.3-32 32l0 64c0 17.7 14.3 32 32 32l320.5 0c29 0 57.3-9.3 80.7-26.5l126.6-93.3c17.8-13.1 21.6-38.1 8.5-55.9s-38.1-21.6-55.9-8.5L392.6 416 280 416c-13.3 0-24-10.7-24-24s10.7-24 24-24l72 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-152.2 0c-33.9 0-66.5 13.5-90.5 37.5z',
                red: true,
              },
            ].map((card, i) => (
              <AnimatedElement key={i} direction="up" delay={i * 120} className="h-full">
                <div className={`relative h-full rounded-[2rem] p-6 sm:p-8 flex flex-col transition-all duration-500 hover:-translate-y-3 hover:scale-[1.01] group overflow-hidden ${
                  card.red
                    ? 'bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] shadow-[0_20px_40px_rgba(220,38,38,0.22),_inset_0_2px_4px_rgba(255,255,255,0.3)] hover:shadow-[0_35px_70px_rgba(220,38,38,0.38),_inset_0_2px_4px_rgba(255,255,255,0.4)]'
                    : 'bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)]'
                }`}>

                  {/* Hover glow — bottom right */}
                  <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${card.red ? 'bg-white/15' : 'bg-red-50/70'}`} />

                  {/* Watermark icon — top right */}
                  <div className={`absolute -top-8 -right-8 w-32 h-32 pointer-events-none z-0 transition-all duration-500 group-hover:scale-105 group-hover:rotate-12 ${card.red ? 'text-white opacity-[0.35] group-hover:opacity-[0.55]' : 'text-red-500 opacity-[0.10] group-hover:opacity-[0.20]'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox={card.viewBox} className="w-full h-full" fill="currentColor" aria-hidden="true">
                      <path d={card.path} />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    <h3 className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-4 pr-10 transition-colors duration-300 ${card.red ? 'text-white group-hover:text-red-100' : 'text-gray-900 group-hover:text-red-600'}`}>{card.title}</h3>
                    <p className={`text-sm leading-relaxed font-normal ${card.red ? 'text-red-100' : 'text-gray-500'}`}>{card.description}</p>
                  </div>
                </div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHERE WE'RE GOING ─────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0C0C0C] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedElement direction="left">
              <span className="text-red-600 text-sm font-bold uppercase tracking-widest">Where We Are Going</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6 leading-tight">
                Main Street Is the<br />Only Street That Matters.
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Today, GeeGoals connects small businesses with the right financial providers. But our vision is much larger.
              </p>
              <p className="text-white/60 text-lg leading-relaxed">
                We are building toward a world where a profitable small business anywhere in the world 
                regardless of the founder's background  can access the capital it needs to grow, expand,
                and create opportunity in its community.
              </p>
            </AnimatedElement>
            <AnimatedElement direction="right" delay={150}>
              <div className="bg-white/5 border border-white/10 border-b-[5px] border-b-white/20 rounded-3xl p-10 shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
                <p className="text-white/40 text-sm uppercase tracking-widest mb-4">Our Belief</p>
                <p className="text-white text-2xl font-bold leading-snug mb-8">
                  "Access to capital is not a privilege. It is a right."
                </p>
                <div className="w-full h-px bg-white/10 mb-8" />
                <p className="text-white/60 text-base leading-relaxed">
                  We are building the infrastructure to make that a reality  one relationship,
                  one loan, one business at a time.
                </p>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-sm font-bold uppercase tracking-widest">Core Values</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3">What We Stand For</h2>
          </AnimatedElement>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                svg: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" className="w-16 h-16 text-red-600 mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M144 160A80 80 0 1 0 144 0a80 80 0 1 0 0 160zm368 0A80 80 0 1 0 512 0a80 80 0 1 0 0 160zM0 298.7C0 310.4 9.6 320 21.3 320H234.7c.2 0 .4 0 .7 0c-26.6-23.5-43.3-57.8-43.3-96c0-7.6 .7-15 1.9-22.3c-13.6-6.3-28.7-9.7-44.6-9.7H106.7C47.8 192 0 239.8 0 298.7zM320 320c24 0 45.9-8.8 62.7-23.3c2.5-2.3 4.8-4.7 7-7.2c15.7-19.1 25.2-43.7 25.2-70.5c0-61.9-50.1-112-112-112s-112 50.1-112 112c0 26.8 9.5 51.4 25.2 70.5c2.1 2.5 4.5 4.9 7 7.2C239.1 311.2 264 320 320 320zm22.7 32H297.3C220.8 352 159.3 411.1 155 485.3c-.3 4.5 1.2 8.9 4.2 12.2s7.2 5.5 11.8 5.5H469c4.6 0 8.9-2.2 11.8-5.5s4.5-7.7 4.2-12.2C481.7 411.1 419.2 352 342.7 352zM405.3 192c-15.9 0-31 3.4-44.6 9.7c1.3 7.2 1.9 14.7 1.9 22.3c0 38.2-16.8 72.5-43.3 96c.2 0 .4 0 .7 0H618.7c11.8 0 21.3-9.6 21.3-21.3C640 239.8 592.2 192 533.3 192H405.3z" />
                  </svg>
                ),
                value: 'Respect',
                desc: 'Every entrepreneur deserves to be treated with dignity.',
              },
              {
                svg: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-16 h-16 text-red-600 mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
                  </svg>
                ),
                value: 'Excellence',
                desc: 'We hold ourselves and our partners to the highest standard.',
              },
              {
                svg: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" className="w-16 h-16 text-red-600 mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M272 384c9.6-31.9 29.5-59.1 49.2-86.2c0 0 0 0 0 0c5.2-7.1 10.4-14.2 15.4-21.4c19.8-28.5 31.4-63 31.4-100.3C368 78.8 289.2 0 192 0S16 78.8 16 176c0 37.3 11.6 71.9 31.4 100.3c5 7.2 10.2 14.3 15.4 21.4c0 0 0 0 0 0c19.8 27.1 39.7 54.4 49.2 86.2H272zM192 512c44.2 0 80-35.8 80-80V416H112v16c0 44.2 35.8 80 80 80zM112 176c0 8.8-7.2 16-16 16s-16-7.2-16-16c0-61.9 50.1-112 112-112c8.8 0 16 7.2 16 16s-7.2 16-16 16c-44.2 0-80 35.8-80 80z" />
                  </svg>
                ),
                value: 'Innovation',
                desc: 'We find better ways to solve old problems.',
              },
              {
                svg: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-16 h-16 text-red-600 mx-auto" fill="currentColor" aria-hidden="true">
                    <path d="M384 160c-17.7 0-32-14.3-32-32s14.3-32 32-32l160 0c17.7 0 32 14.3 32 32l0 160c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-82.7L342.6 374.6c-12.5 12.5-32.8 12.5-45.3 0L192 269.3 54.6 406.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l160-160c12.5-12.5 32.8-12.5 45.3 0L320 306.7 466.7 160 384 160z" />
                  </svg>
                ),
                value: 'Prosperity',
                desc: 'For all who need it, through a strong and fair financial system.',
              },
            ].map((v, i) => (
              <AnimatedElement key={i} direction="up" delay={i * 100}>
                <div className="h-full bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] p-8 flex flex-col items-center text-center shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:-translate-y-3 hover:scale-[1.01] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] transition-all duration-500">
                  <div className="mb-6">
                    {v.svg}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{v.value}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION & MISSION ─────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-sm font-bold uppercase tracking-widest">Our Purpose</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3">Vision & Mission</h2>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedElement direction="left">
              <div className="h-full bg-gradient-to-br from-[#0C0C0C] to-[#141414] border border-white/10 border-b-[5px] border-b-[#991B1B] rounded-3xl p-10 shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
                <span className="text-red-600 text-xs font-bold uppercase tracking-widest">Vision</span>
                <h3 className="text-2xl font-bold text-white mt-3 mb-4">Our Vision</h3>
                <p className="text-white/60 text-lg leading-relaxed">
                  Creating a world where small business owners, regardless of background, can access
                  sustainable debt to build sustainable and profitable businesses anywhere  and grow
                  into international entrepreneurs.
                </p>
              </div>
            </AnimatedElement>
            <AnimatedElement direction="right" delay={120}>
              <div className="h-full bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] rounded-3xl p-10 shadow-[0_20px_40px_rgba(220,38,38,0.22),_inset_0_2px_4px_rgba(255,255,255,0.3)]">
                <span className="text-red-200 text-xs font-bold uppercase tracking-widest">Mission</span>
                <h3 className="text-2xl font-bold text-white mt-3 mb-4">Our Mission</h3>
                <p className="text-red-100 text-lg leading-relaxed">
                  Provide small businesses around the world with fair and personalized access to
                  sustainable debt, banking, and honest financial education  so they can build
                  sustainable economic opportunities that enable long-term growth.
                </p>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* ── PROFESSIONAL BACKGROUND ──────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <span className="text-red-600 text-sm font-bold uppercase tracking-widest">Professional Background</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-3">The Man Behind the Mission</h2>
          </AnimatedElement>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Stats sidebar */}
            <AnimatedElement direction="left" className="lg:col-span-4">
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-3xl p-8 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)]">
                <div className="w-20 h-20 rounded-2xl overflow-hidden mb-6 border-2 border-gray-200">
                  <Image src="/images/profile-yosmel.png" alt="Yosmel" className="w-full h-full object-cover object-top" />
                </div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Founder</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Yosmel Gutierrez</h3>
                <p className="text-red-600 font-medium text-sm mb-6">Friends call him Yos</p>
                <div className="space-y-4">
                  {[
                    { label: 'Funding Facilitated', value: '$45M+' },
                    { label: 'Languages', value: 'EN / ES' },
                    { label: 'License', value: 'CA Loan Broker' },
                  ].map(stat => (
                    <div key={stat.label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                      <span className="text-gray-500 text-sm">{stat.label}</span>
                      <span className="font-bold text-gray-900 text-sm">{stat.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-2">
                  {[
                    'Certified Commercial Banking Credit Analyst',
                    'Licensed Commercial Loan Broker  California',
                    'CFA Level 1 Candidate (CFA Institute)',
                    'First Lendio Franchise Owner in Company History',
                  ].map((cred, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 flex-shrink-0" />
                      <p className="text-gray-600 text-xs leading-relaxed">{cred}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedElement>

            {/* Bio text */}
            <div className="lg:col-span-8">
              <AnimatedElement direction="right">
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Yosmel built his career at the intersection of small business lending and financial
                  technology. He began at Lendio, where he became the <strong className="text-gray-900">first employee in the
                  company's history to own a franchise</strong>  a milestone that reflected both his
                  entrepreneurial drive and his deep commitment to helping small businesses access capital.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  Over the course of his career, he has facilitated over <strong className="text-gray-900">$45 million in funding</strong> across
                  a wide range of financial products. He holds a Certified Commercial Banking Credit
                  Analyst designation from the Corporate Finance Institute and is a Licensed Commercial
                  Loan Broker in California, currently working towards his CFA Level 1.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  He is bilingual in English and Spanish  a bridge between two worlds that too often
                  operate separately. Outside of GeeGoals, Yosmel volunteers at Pathways of Hope, a
                  local food bank in Southern California, and is an active Judo practitioner.
                </p>
              </AnimatedElement>

              {/* Inner quote */}
              <AnimatedElement delay={150}>
                <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-3xl p-8 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)]">
                  <p className="text-gray-400 text-sm uppercase tracking-widest mb-4">A Belief He Lives By</p>
                  <p className="text-2xl font-bold text-gray-900 leading-snug italic mb-3">
                    "Haz Bien y No Mires A Quien."
                  </p>
                  <p className="text-gray-500">Do good without looking at who benefits.</p>
                </div>
              </AnimatedElement>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDER QUOTE ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0C0C0C] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }} />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <AnimatedElement>
            <p className="text-white/30 text-sm uppercase tracking-widest mb-8">Yosmel Gutierrez  GeeGoals</p>
            <blockquote className="text-white text-xl md:text-2xl lg:text-3xl font-light leading-relaxed italic mb-10">
              "I don't believe the world needs saving. I believe people in certain parts of the world
              need better education, fewer barriers, and a real vision for prosperity on their own terms.
              This is what drives everything we build at GeeGoals."
            </blockquote>
            <div className="w-16 h-px bg-red-600 mx-auto mb-10" />
            <p className="text-white/40 text-lg">
              Nothing about his story is special. He just decided to do something about it.
            </p>
          </AnimatedElement>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedElement>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Ready to Build Your<br />Banking Relationship?
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              Join the small businesses already growing with GeeGoals.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-all hover:scale-105 shadow-xl shadow-red-600/20"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedElement>
        </div>
      </section>

      <Footer />
    </div>
  );
}
