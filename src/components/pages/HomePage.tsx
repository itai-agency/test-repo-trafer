// WI-HPI
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Percent,
  Star,
  TrendingUp,
} from 'lucide-react';

import { Calendar as CalendarIcon } from 'lucide-react';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const backgroundVideo = '/videos/coverr-city-boulevard-8888-1080p.mp4';
const heroWave = '/images/hand-shake.png';
const profilePhoto = '/images/profile-yosmel.png';
const personPhoto = '/images/person.png';

interface TypeAnimationProps {
  sequence: (string | number)[];
  wrapper?: keyof JSX.IntrinsicElements;
  speed?: number;
  cursor?: boolean;
  className?: string;
}

const TypeAnimation: React.FC<TypeAnimationProps> = ({
  sequence,
  wrapper: Wrapper = 'span',
  speed = 50,
  cursor = true,
  className = '',
}) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let active = true;

    const run = async () => {
      let currentText = '';
      
      for (const step of sequence) {
        if (!active) break;

        if (typeof step === 'number') {
          await new Promise((r) => setTimeout(r, step));
        } else if (typeof step === 'string') {
          for (let i = 0; i < step.length; i++) {
            if (!active) break;
            currentText += step[i];
            setDisplayText(currentText);
            await new Promise((r) => setTimeout(r, speed));
          }
        }
      }
    };

    run();

    return () => {
      active = false;
    };
  }, [sequence, speed]);

  const Component = Wrapper as any;

  return (
    <Component className={className} style={{ whiteSpace: 'pre-line' }}>
      {displayText}
      {cursor && (
        <span className="animate-[pulse_1s_infinite] ml-1 font-light opacity-80 select-none">
          |
        </span>
      )}
    </Component>
  );
};

// Robust Animated Element - Guaranteed not to crash
const AnimatedElement: React.FC<{children: React.ReactNode; className?: string; delay?: number; direction?: 'up' | 'left' | 'right'}> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const baseClasses = "transition-all duration-1000 ease-out will-change-transform";
  const hiddenClasses = {
    up: "opacity-0 translate-y-12",
    left: "opacity-0 -translate-x-12",
    right: "opacity-0 translate-x-12"
  }[direction];
  const visibleClasses = "opacity-100 translate-y-0 translate-x-0";

  return (
    <div
      ref={ref}
      className={`${baseClasses} ${isVisible ? visibleClasses : hiddenClasses} ${className}`}
    >
      {children}
    </div>
  );
};

const YOU_GET_ITEMS = [
  { text: 'Improve Cash Flow', Icon: TrendingUp },
  { text: 'Strengthen Operations', Icon: Percent },
  { text: 'Build Lender Confidence', Icon: Award },
];

const HERO_SEQUENCE: (string | number)[] = [
  600,
  'Become a Business\nBanks want to Lend To™',
];

const FAQItem: React.FC<{
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}> = ({ question, answer, isOpen, onClick, onMouseEnter }) => (
  <div
    className={`rounded-2xl bg-white border cursor-pointer overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md border-red-100' : 'border-gray-100 hover:border-gray-200 hover:shadow-sm'}`}
    onClick={onClick}
    onMouseEnter={onMouseEnter}
  >
    <div className="flex items-center justify-between p-6 gap-4">
      <h4 className="font-semibold text-gray-900 text-base leading-snug pr-2">{question}</h4>
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-red-600 text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
      <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">{answer}</div>
    </div>
  </div>
);

export default function HomePage() {
  const navigate = useNavigate();
  const [, setIsLoading] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);
  const [youGetIndex, setYouGetIndex] = useState(0);
  const [youGetVisible, setYouGetVisible] = useState(true);


  useEffect(() => {
    const id = setInterval(() => {
      setYouGetVisible(false);
      setTimeout(() => {
        setYouGetIndex(prev => (prev + 1) % 3);
        setYouGetVisible(true);
      }, 300);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Preserve existing data fetching
  useEffect(() => {
    loadData();
    setIsHeroLoaded(true);
  }, []);

  const loadData = async () => {
    setIsLoading(false);
  };

  const handleGetStarted = () => {
    navigate('/apply');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { fullName, email, businessType, selectedDate });
    navigate('/success');
  };


  const faqs: { question: string; answer: React.ReactNode }[] = [
    {
      question: "How much does the Lendability Report cost?",
      answer: "$500"
    },
    {
      question: "How long does it take?",
      answer: "One week if you have all your documents organized and ready to share."
    },
    {
      question: "Do you also help access capital?",
      answer: "Yes"
    },
    {
      question: "What is Lendability?",
      answer: (
        <>
          <p className="mb-3">Lendability is a business's ability to responsibly use debt to support growth.</p>
          <p className="mb-2">It is influenced by:</p>
          <ul className="list-disc list-inside space-y-1 mb-3 pl-1">
            <li>Cash flow</li>
            <li>Operational performance</li>
            <li>Capital structure</li>
            <li>Industry conditions</li>
            <li>Lender confidence</li>
          </ul>
          <p>Our Lendability Report™ helps you understand and improve these factors before applying for financing.</p>
        </>
      )
    },
    {
      question: "Is your platform live?",
      answer: (
        <>
          <p className="mb-4">We are currently building it, the current version is still in development, is free to use and we appreciate constructive feedback. We want to build a world where access to debt financing for small businesses is transparent, fair and personalized but most important that leads to sustainable growth.</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://app.geegoals.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-red-600 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              Sign up to test MVP <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://app.geegoals.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              Join Waiting List <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </>
      )
    },
  ];

  return (
    <div className="min-h-screen bg-background font-paragraph overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Video */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.7]"
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>

        {/* Overlay Content */}
        <div className="relative z-10 w-full max-w-7xl flex flex-col items-center justify-center text-center px-6">
          <div
            className={`transition-all duration-1000 ease-out transform ${
              isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* You Get  rotating badge (above title) */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-sm border border-white/25 text-white px-6 py-3 rounded-full">
                <div
                  className="flex-shrink-0"
                  style={{
                    opacity: youGetVisible ? 1 : 0,
                    transform: youGetVisible ? 'translateY(0px)' : 'translateY(-6px)',
                    transition: 'opacity 300ms, transform 300ms',
                  }}
                >
                  {React.createElement(YOU_GET_ITEMS[youGetIndex].Icon, { className: 'w-5 h-5 text-green-400' })}
                </div>
                <span
                  className="text-base font-medium whitespace-nowrap"
                  style={{
                    opacity: youGetVisible ? 1 : 0,
                    transform: youGetVisible ? 'translateY(0px)' : 'translateY(-6px)',
                    transition: 'opacity 300ms, transform 300ms',
                    minWidth: '240px',
                    display: 'inline-block',
                    textAlign: 'center',
                  }}
                >
                  {YOU_GET_ITEMS[youGetIndex].text}
                </span>
                <ArrowRight className="w-4 h-4 text-white/40 flex-shrink-0" />
              </div>
            </div>

            <h1 className="text-white text-4xl md:text-7xl font-bold tracking-tight mb-6 drop-shadow-lg" style={{ whiteSpace: 'pre-line' }}>
              <TypeAnimation
                sequence={HERO_SEQUENCE}
                wrapper="span"
                cursor={true}
                speed={45}
                className="inline-block"
              />
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md" style={{ fontWeight: 400 }}>
              Before you borrow, understand how debt can impact your business. <br></br>Our Lendability Report helps small businesses{' '}
              <span className="italic text-white">Lendable Growth™</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={handleGetStarted}
                className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-all hover:scale-105 flex items-center gap-2 group shadow-xl shadow-red-600/30"
              >
                Sign up Now!
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('our-application')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all hover:scale-105"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features  Bento Hero Section */}
      <section className="py-20 px-6 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto">

          {/* Top row: heading + 3D visual */}
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            {/* Left: headline */}
            <AnimatedElement direction="left">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
                Connect Your Business with <span className="text-red-600">Top-Tier Financial Providers</span>
              </h2>
              <p className="text-gray-500 text-lg max-w-sm mb-8 leading-relaxed">
                We connect small businesses with the financial providers who understand your industry and want to see you thrive.
              </p>
              <div className="flex items-center gap-6">
                <button 
                  onClick={handleGetStarted}
                  className="bg-black text-white px-7 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all hover:scale-105 flex items-center gap-2"
                >
                  Find Your Next Financial Providers <span>→</span>
                </button>
              </div>
            </AnimatedElement>

            {/* Right: 3D visual + floating video card */}
            <AnimatedElement direction="right" delay={150} className="relative">
              <Image src={heroWave} alt="" className="w-full h-[400px] object-cover rounded-3xl shadow-xl" />
              {/* Floating video card  matches reference */}
              <button
                className="absolute bottom-4 right-0 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-3 flex items-start gap-3 w-52 border border-gray-100 cursor-pointer hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 text-left"
                onClick={() => window.open('https://www.youtube.com/@geegoals', '_blank')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-8 h-8 flex-shrink-0 mt-0.5" fill="#FF0000" aria-hidden="true">
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/>
                </svg>
                <div>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">See how we help businesses grow</p>
                  <p className="text-[11px] text-gray-500 mt-1.5">Watch our YT channel</p>
                </div>
              </button>
            </AnimatedElement>
          </div>

          {/* Bottom row: 3 bento cards — HIDDEN (kept for reference) */}
          {false && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">

            {/* Card 1  red bg + profile photo pinned right */}
            <AnimatedElement direction="up" delay={0} className="relative bg-red-600 rounded-3xl overflow-hidden p-7 flex flex-col justify-between h-72">
              {/* Photo anchored further to the right */}
              <Image
                src={profilePhoto}
                alt="Team member"
                className="absolute bottom-0 right-0 h-[105%] w-auto object-contain object-bottom translate-x-8"
              />
              {/* Comic speech bubble onomatopoeia */}
              <div className="relative z-10 flex-shrink-0">
                <svg viewBox="0 0 68 48" className="w-20 h-14" fill="white">
                  <path d="M4 6 Q4 2 8 2 L60 2 Q64 2 64 6 L64 34 Q64 38 60 38 L40 38 L33 48 L31 38 L8 38 Q4 38 4 34 Z" />
                  <text x="34" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626" fontFamily="Arial">I'm</text>
                  <text x="34" y="30" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626" fontFamily="Arial">Yosmel</text>
                </svg>
              </div>
              <div className="relative z-10">
                <h3 className="text-white text-2xl font-bold leading-tight mb-1">Have<br />a question?</h3>
                <p className="text-white/80 text-xs mb-3">We're here to help.</p>
                <button 
                  onClick={() => document.getElementById('our-application')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white font-bold underline underline-offset-4 text-sm hover:text-red-200 transition-colors flex items-center gap-1"
                >
                  Get In Touch <span>→</span>
                </button>
              </div>
            </AnimatedElement>

            {/* Card 2  white with line chart + donut */}
            <AnimatedElement direction="up" delay={150} className="bg-white rounded-3xl p-7 flex flex-col h-72 md:col-span-2">
              {/* Header  left aligned */}
              <div className="flex items-center gap-1.5 mb-1">
                <BarChart3 className="w-4 h-4 text-black" strokeWidth={2.5} />
                <span className="text-sm font-semibold text-gray-500">Insights</span>
              </div>
              <p className="text-gray-900 font-bold text-xl leading-snug mb-3">Performance:<br />Lendable Growth Rate</p>

              {/* Body: left = line chart, right = large donut */}
              <div className="flex flex-1 gap-6 items-end min-h-0">

                {/* Line chart */}
                <div className="flex-1 flex flex-col min-h-0 h-full justify-end">
                  <svg viewBox="0 0 220 90" className="w-full flex-1">
                    <polyline
                      points="0,78 37,62 74,68 111,55 148,64 185,22 220,14"
                      fill="none" stroke="#DC2626" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round"
                      className="animate-draw-polyline"
                    />
                    {[[0,78],[37,62],[74,68],[111,55],[148,64],[185,22],[220,14]].map(([x,y],i) => (
                      <circle 
                        key={i} cx={x} cy={y} r="3" fill="#DC2626" 
                        className="animate-pop-in-circle"
                        style={{ animationDelay: `${0.3 + (i * 0.15)}s` }}
                      />
                    ))}
                  </svg>
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    {['Jan','Feb','Mar','Apr','May','Jun'].map(m => <span key={m}>{m}</span>)}
                  </div>
                </div>

                {/* Donut chart */}
                <div className="flex-shrink-0 flex items-center justify-center pb-5" style={{ width: '40%' }}>
                  <svg viewBox="0 0 160 160" className="w-full" style={{ maxHeight: '155px' }}>
                    <circle cx="80" cy="80" r="62" fill="none" stroke="#F3F4F6" strokeWidth="14" />
                    <circle
                      cx="80" cy="80" r="62"
                      fill="none" stroke="#DC2626" strokeWidth="14"
                      strokeLinecap="round"
                      transform="rotate(-90 80 80)"
                      className="animate-draw-donut"
                    />
                    <text
                      x="80" y="72" textAnchor="middle" fontSize="32" fontWeight="bold" fill="#111111"
                    >
                      75%
                    </text>
                    <text x="80" y="96" textAnchor="middle" fontSize="12" fill="#9CA3AF">Growth Rate</text>
                  </svg>
                </div>

              </div>
            </AnimatedElement>

            {/* Card 3  white with avatar + quote */}
            <AnimatedElement direction="up" delay={300} className="bg-white rounded-3xl p-7 flex flex-col h-72">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-gray-100 mb-4 flex-shrink-0">
                <Image
                  src={personPhoto}
                  alt=""
                  className="w-full h-full object-cover object-top scale-125 origin-top"
                />
              </div>
              <p className="text-gray-800 text-base font-semibold leading-snug flex-1">
                We optimize financial connections based on <span className="text-red-600">performance</span>, not assumptions.
              </p>
              <a
                href="/services#consultation"
                className="bg-[#DC2626] text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-red-700 transition-all flex items-center gap-2 mt-4 hover:shadow-lg hover:shadow-red-500/30 w-max hover:-translate-y-0.5 active:translate-y-0"
              >
                Book an appointment<span className="text-lg leading-none">→</span>
              </a>
            </AnimatedElement>

          </div>
          )}
        </div>
      </section>

      {/* How it Works Section */}
      <section id="our-application" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <AnimatedElement className="mb-16 text-center flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-3">
              Our Application Process
            </h2>
            <p className="text-gray-500 text-lg">
              Unlock Lendable Growth Now!
            </p>
          </AnimatedElement>

          {/* Cards Grid - Steps on Left, Platform Preview on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

            {/* Steps Column */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-6 w-full">
              {/* Step 1 */}
              <AnimatedElement direction="up" delay={0} className="w-full">
                <div className="bg-white rounded-3xl p-6 flex items-start gap-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
                  <div className="flex-shrink-0">
                    <span className="text-sm font-bold text-gray-400 block mb-1">Step 01</span>
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-900">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" className="w-7 h-7" fill="currentColor" aria-hidden="true">
                        <path d="M128.1 0c-35.3 0-64 28.7-64 64l0 384c0 35.3 28.7 64 64 64l146.2 0 10.9-54.5c4.3-21.7 15-41.6 30.6-57.2l132.2-132.2 0-97.5c0-17-6.7-33.3-18.7-45.3L322.8 18.7C310.8 6.7 294.5 0 277.6 0L128.1 0zM389.6 176l-93.5 0c-13.3 0-24-10.7-24-24l0-93.5 117.5 117.5zM332.3 466.9l-11.9 59.6c-.2 .9-.3 1.9-.3 2.9 0 8 6.5 14.6 14.6 14.6 1 0 1.9-.1 2.9-.3l59.6-11.9c12.4-2.5 23.8-8.6 32.7-17.5l118.9-118.9-80-80-118.9 118.9c-8.9 8.9-15 20.3-17.5 32.7zm267.8-123c22.1-22.1 22.1-57.9 0-80s-57.9-22.1-80 0l-28.8 28.8 80 80 28.8-28.8z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-1.5">Sign Up</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">Complete a quick application with 12 questions about your business, either for deposits or funding needs.</p>
                  </div>
                </div>
              </AnimatedElement>

              {/* Step 2 (Highlighted) */}
              <AnimatedElement direction="up" delay={150} className="w-full">
                <div className="bg-[#DC2626] rounded-3xl p-6 flex items-start gap-5 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/25 hover:-translate-y-0.5">
                  <div className="flex-shrink-0">
                    <span className="text-sm font-bold text-red-200 block mb-1">Step 02</span>
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-7 h-7" fill="currentColor" aria-hidden="true">
                        <path d="M268.9 53.2L152.3 182.8c-4.6 5.1-4.4 13 .5 17.9 30.5 30.5 80 30.5 110.5 0l31.8-31.8c4.2-4.2 9.5-6.5 14.9-6.9 6.8-.6 13.8 1.7 19 6.9L505.6 344 576 288 576 0 464 64 440.2 48.1C424.4 37.6 405.9 32 386.9 32l-70.4 0c-1.1 0-2.3 0-3.4 .1-16.9 .9-32.8 8.5-44.2 21.1zM116.6 150.7L223.4 32 183.8 32c-25.5 0-49.9 10.1-67.9 28.1L0 192 0 544 144 408 156.4 418.3c23 19.2 52 29.7 81.9 29.7l15.7 0-7-7c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l41 41 9 0c19.1 0 37.8-4.3 54.8-12.3L359 409c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l32 32 17.5-17.5c8.9-8.9 11.5-21.8 7.6-33.1l-137.9-136.8-14.9 14.9c-49.3 49.3-129.1 49.3-178.4 0-23-23-23.9-59.9-2.2-84z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-white mb-1.5">Get Connected</h3>
                    <p className="text-sm text-red-100 leading-relaxed">Connect directly with the financial providers and other capital sources for your unique situation.</p>
                  </div>
                </div>
              </AnimatedElement>

              {/* Step 3 */}
              <AnimatedElement direction="up" delay={300} className="w-full">
                <div className="bg-white rounded-3xl p-6 flex items-start gap-5 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
                  <div className="flex-shrink-0">
                    <span className="text-sm font-bold text-gray-400 block mb-1">Step 03</span>
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-900">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-7 h-7" fill="currentColor" aria-hidden="true">
                        <path d="M288-16c-13.3 0-24 10.7-24 24l0 12-1.8 0c-36.6 0-66.2 29.7-66.2 66.2 0 33.4 24.9 61.6 58 65.7l61 7.6c5.1 .6 9 5 9 10.2 0 5.7-4.6 10.2-10.2 10.2L240 180c-15.5 0-28 12.5-28 28s12.5 28 28 28l24 0 0 12c0 13.3 10.7 24 24 24s24-10.7 24-24l0-12 1.8 0c36.6 0 66.2-29.7 66.2-66.2 0-33.4-24.9-61.6-58-65.7l-61-7.6c-5.1-.6-9-5-9-10.2 0-5.7 4.6-10.2 10.2-10.2L328 76c15.5 0 28-12.5 28-28s-12.5-28-28-28l-16 0 0-12c0-13.3-10.7-24-24-24zM109.3 341.5L66.7 384 32 384c-17.7 0-32 14.3-32 32l0 64c0 17.7 14.3 32 32 32l320.5 0c29 0 57.3-9.3 80.7-26.5l126.6-93.3c17.8-13.1 21.6-38.1 8.5-55.9s-38.1-21.6-55.9-8.5L392.6 416 280 416c-13.3 0-24-10.7-24-24s10.7-24 24-24l72 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-152.2 0c-33.9 0-66.5 13.5-90.5 37.5z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-1.5">Receive Funds</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">Receive funds, open a checking account, or establish a new banking relationship faster and easier than ever before.</p>
                  </div>
                </div>
              </AnimatedElement>
            </div>

            {/* Platform Preview Column */}
            <div className="lg:col-span-7 w-full flex flex-col justify-center">
              <AnimatedElement direction="up" delay={200} className="w-full h-full flex flex-col justify-between">
                <div className="relative group overflow-hidden rounded-[2rem] border border-gray-150 shadow-2xl bg-gray-50 aspect-[16/10] flex items-center justify-center">
                  <Image
                    src="/images/newplatform.png"
                    alt="GeeGoals Platform Preview"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center transition-all duration-300 group-hover:bg-black/45">
                    <div className="bg-white/95 backdrop-blur-md text-gray-900 font-extrabold uppercase tracking-[0.2em] text-xs sm:text-sm px-6 py-3 rounded-full shadow-xl border border-white/40 transform transition-transform duration-300 group-hover:scale-105">
                      Coming Soon
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 text-center flex flex-col items-center gap-4">
                  <p className="text-gray-500 text-sm max-w-md">
                    Our brand new platform is coming soon! In the meantime, you can test our current live MVP platform product.
                  </p>
                  <a
                    href="https://app.yeegoals.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-gray-900 hover:bg-red-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-red-600/10 active:scale-95 group text-sm sm:text-base"
                  >
                    Test Current Product
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </AnimatedElement>
            </div>

          </div>
        </div>
      </section>

      {/* LOGO TICKER */}
      <section className="py-16 bg-[#F9FAFB] border-b border-gray-100">
        <style>{`
          .gg-slider { overflow: hidden; }
          .gg-slide-track {
            display: flex;
            align-items: center;
            animation: gg-scroll 28s linear infinite;
            width: calc(220px * 12);
          }
          .gg-slide-track:hover { animation-play-state: paused; }
          @keyframes gg-scroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(calc(-220px * 6)); }
          }
          .gg-slide {
            width: 220px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 32px;
          }
          .gg-slide img {
            max-height: 72px;
            width: auto;
            object-fit: contain;
            filter: grayscale(1);
            opacity: 0.5;
            transition: filter 0.3s, opacity 0.3s;
          }
          .gg-slide img:hover {
            filter: grayscale(0);
            opacity: 1;
          }
        `}</style>

        <AnimatedElement className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Our Financial Providers
          </h3>
        </AnimatedElement>

        <div className="gg-slider">
          <div className="gg-slide-track">
            <div className="gg-slide"><Image src="/images/hanmibank-logo.png" alt="Hanmi Bank" /></div>
            <div className="gg-slide"><Image src="/images/TMC-logo.png" alt="TMC Community Capital" /></div>
            <div className="gg-slide"><Image src="/images/EAGLE-logo.png" alt="Eagle Community Credit Union" /></div>
            <div className="gg-slide"><Image src="/images/hanmibank-logo.png" alt="Hanmi Bank" /></div>
            <div className="gg-slide"><Image src="/images/TMC-logo.png" alt="TMC Community Capital" /></div>
            <div className="gg-slide"><Image src="/images/EAGLE-logo.png" alt="Eagle Community Credit Union" /></div>
            <div className="gg-slide"><Image src="/images/hanmibank-logo.png" alt="Hanmi Bank" /></div>
            <div className="gg-slide"><Image src="/images/TMC-logo.png" alt="TMC Community Capital" /></div>
            <div className="gg-slide"><Image src="/images/EAGLE-logo.png" alt="Eagle Community Credit Union" /></div>
            <div className="gg-slide"><Image src="/images/hanmibank-logo.png" alt="Hanmi Bank" /></div>
            <div className="gg-slide"><Image src="/images/TMC-logo.png" alt="TMC Community Capital" /></div>
            <div className="gg-slide"><Image src="/images/EAGLE-logo.png" alt="Eagle Community Credit Union" /></div>
          </div>
        </div>
      </section>

      {/* Why Gee Goals Section */}
      <section className="py-24 bg-white relative border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedElement className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
              Where Goals Gain the Power of 5<span className="text-red-600">★</span>
            </h2>
          </AnimatedElement>

          <div className="flex flex-col gap-6">

            {/* Row 1: red · white · red */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              <AnimatedElement direction="up" delay={0} className="h-full">
                <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-red-600 transition-all duration-300 hover:shadow-xl hover:shadow-red-300/40 hover:-translate-y-1">
                  <div className="mb-6 mt-2">
                    <div className="flex justify-center items-end gap-1 mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-3.5 h-3.5 text-white" fill="currentColor" aria-hidden="true"><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-5 h-5 text-white" fill="currentColor" aria-hidden="true"><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-3.5 h-3.5 text-white" fill="currentColor" aria-hidden="true"><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 text-white mx-auto" fill="currentColor" aria-hidden="true"><path d="M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 44 0 23.4-16.8 42.9-39 47.1 4.4 7.3 7 15.8 7 24.9 0 22.2-15 40.8-35.4 46.3 2.2 5.5 3.4 11.5 3.4 17.7 0 26.5-21.5 48-48 48l-87.9 0c-36.3 0-71.6-12.4-99.9-35.1L184 435.2c-15.2-12.1-24-30.5-24-50l0-186.6c0-14.9 3.5-29.6 10.1-42.9L226.3 43.3C234.7 26.6 251.8 16 270.6 16z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">Financial Provider's Rating System</h3>
                  <p className="text-sm leading-relaxed text-red-100">Rate and review financial providers, ensuring accountability and excellent service standards.</p>
                </div>
              </AnimatedElement>

              <AnimatedElement direction="up" delay={120} className="h-full">
                <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-white shadow-[0_4px_24px_rgb(0,0,0,0.04)] border border-gray-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="mb-6 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 text-gray-900 mx-auto" fill="currentColor" aria-hidden="true"><path d="M271.9 20.2c-9.8-5.6-21.9-5.6-31.8 0l-224 128c-12.6 7.2-18.8 22-15.1 36S17.5 208 32 208l32 0 0 208 0 0-51.2 38.4C4.7 460.4 0 469.9 0 480 0 497.7 14.3 512 32 512l448 0c17.7 0 32-14.3 32-32 0-10.1-4.7-19.6-12.8-25.6l-51.2-38.4 0-208 32 0c14.5 0 27.2-9.8 30.9-23.8s-2.5-28.8-15.1-36l-224-128zM400 208l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zm-112 0l0 208-64 0 0-208 64 0zM256 96a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Industry Expert Financial Providers</h3>
                  <p className="text-sm leading-relaxed text-gray-500">Get connected with the best banking professionals in your industry.</p>
                </div>
              </AnimatedElement>

              <AnimatedElement direction="up" delay={240} className="h-full">
                <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-red-600 transition-all duration-300 hover:shadow-xl hover:shadow-red-300/40 hover:-translate-y-1">
                  <div className="mb-6 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 text-white mx-auto" fill="currentColor" aria-hidden="true"><path d="M256 0a256 256 0 1 1 0 512 256 256 0 1 1 0-512zM232 120l0 136c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2 280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">Time-Saving</h3>
                  <p className="text-sm leading-relaxed text-red-100">Quick matching process saves weeks of research and multiple bank visits.</p>
                </div>
              </AnimatedElement>

            </div>

            {/* Row 2: white · red · white */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              <AnimatedElement direction="up" delay={80} className="h-full">
                <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-white shadow-[0_4px_24px_rgb(0,0,0,0.04)] border border-gray-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="mb-6 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-16 h-16 text-gray-900 mx-auto" fill="currentColor" aria-hidden="true"><path d="M96 0C60.7 0 32 28.7 32 64l0 384c0 35.3 28.7 64 64 64l180 0c-22.7-31.5-36-70.2-36-112 0-100.6 77.4-183.2 176-191.3l0-38.1c0-17-6.7-33.3-18.7-45.3L290.7 18.7C278.7 6.7 262.5 0 245.5 0L96 0zM357.5 176L264 176c-13.3 0-24-10.7-24-24L240 58.5 357.5 176zM576 400a144 144 0 1 0 -288 0 144 144 0 1 0 288 0zm-86.6-60.9c7.1 5.2 8.7 15.2 3.5 22.3l-64 88c-2.8 3.8-7 6.2-11.7 6.5s-9.3-1.3-12.6-4.6l-40-40c-6.2-6.2-6.2-16.4 0-22.6s16.4-6.2 22.6 0l26.8 26.8 53-72.9c5.2-7.1 15.2-8.7 22.4-3.5z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Affordable & Sustainable</h3>
                  <p className="text-sm leading-relaxed text-gray-500">Once connected, get pre-approved and funded for short-term needs and long-term success.</p>
                </div>
              </AnimatedElement>

              <AnimatedElement direction="up" delay={200} className="h-full">
                <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-red-600 transition-all duration-300 hover:shadow-xl hover:shadow-red-300/40 hover:-translate-y-1">
                  <div className="mb-6 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 text-white mx-auto" fill="currentColor" aria-hidden="true"><path d="M30.7 72.3C37.6 48.4 59.5 32 84.4 32l344 0c24.9 0 46.8 16.4 53.8 40.3l23.4 80.2c12.8 43.7-20.1 87.5-65.6 87.5-26.3 0-49.4-14.9-60.8-37.1-11.6 21.9-34.6 37.1-61.4 37.1-26.6 0-49.7-15-61.3-37-11.6 22-34.7 37-61.3 37-26.8 0-49.8-15.1-61.4-37.1-11.4 22.1-34.5 37.1-60.8 37.1-45.6 0-78.4-43.7-65.6-87.5L30.7 72.3zM96.4 352l320 0 0-66.4c7.6 1.6 15.5 2.4 23.5 2.4 14.3 0 28-2.6 40.5-7.2l0 151.2c0 26.5-21.5 48-48 48l-352 0c-26.5 0-48-21.5-48-48l0-151.2c12.5 4.6 26.1 7.2 40.5 7.2 8.1 0 15.9-.8 23.5-2.4l0 66.4z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">Your Business, Your Financial Provider, Your Rate!</h3>
                  <p className="text-sm leading-relaxed text-red-100">We put you in control matched with the right financial provider for your specific goals.</p>
                </div>
              </AnimatedElement>

              <AnimatedElement direction="up" delay={320} className="h-full">
                <div className="h-full rounded-[2rem] p-10 flex flex-col items-center text-center bg-white shadow-[0_4px_24px_rgb(0,0,0,0.04)] border border-gray-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="mb-6 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="w-16 h-16 text-gray-900 mx-auto" fill="currentColor" aria-hidden="true"><path d="M268.9 85.2L152.3 214.8c-4.6 5.1-4.4 13 .5 17.9 30.5 30.5 80 30.5 110.5 0l31.8-31.8c4.2-4.2 9.5-6.5 14.9-6.9 6.8-.6 13.8 1.7 19 6.9L505.6 376 576 320 576 32 464 96 440.2 80.1C424.4 69.6 405.9 64 386.9 64l-70.4 0c-1.1 0-2.3 0-3.4 .1-16.9 .9-32.8 8.5-44.2 21.1zM116.6 182.7L223.4 64 183.8 64c-25.5 0-49.9 10.1-67.9 28.1L112 96 0 32 0 320 156.4 450.3c23 19.2 52 29.7 81.9 29.7l15.7 0-7-7c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l41 41 9 0c19.1 0 37.8-4.3 54.8-12.3L359 441c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l32 32 17.5-17.5c8.9-8.9 11.5-21.8 7.6-33.1l-137.9-136.8-14.9 14.9c-49.3 49.3-129.1 49.3-178.4 0-23-23-23.9-59.9-2.2-84z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Trusted Banking Match</h3>
                  <p className="text-sm leading-relaxed text-gray-500">Get matched with financial providers who understand your goals, industry, and funding needs.</p>
                </div>
              </AnimatedElement>

            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedElement className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4">
              Trusted by Business Owners
            </h2>
            <p className="text-lg text-secondary/60">
              Focused on Growth.
            </p>
          </AnimatedElement>

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Gonzalez",
                role: "Owner, La Mesa Cocina",
                type: "Restaurant",
                quote: "GeeGoals matched us with a financial provider who actually understood the restaurant business. Within two weeks we had a line of credit that helped us expand to a second location. I never thought it could be this fast.",
                color: "bg-orange-500"
              },
              {
                name: "James Park",
                role: "Founder, Park Street Goods",
                type: "Retail",
                quote: "I spent months reaching out to banks on my own with no luck. GeeGoals connected me with the right lender in days. The platform is incredibly easy to use and the team is responsive and professional.",
                color: "bg-purple-500"
              },
              {
                name: "Alicia Torres",
                role: "CEO, Stackly Inc.",
                type: "Tech Startup",
                quote: "We needed fast bridge financing between funding rounds. GeeGoals had us talking to three qualified financial providers within 48 hours. It's the best-kept secret for startups navigating business banking.",
                color: "bg-blue-500"
              }
            ].map((testimonial, i) => (
              <AnimatedElement key={i} delay={i * 150}>
                <Card className="bg-background border-0 shadow-lg rounded-3xl h-full flex flex-col hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold text-xs`}>
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-bold text-secondary text-sm">{testimonial.type}</span>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                    <p className="text-secondary/80 italic mb-8 flex-1 leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-4 pt-6 border-t border-secondary/10">
                      <div className="w-12 h-12 rounded-full bg-secondary/10 overflow-hidden">
                        <Image
                          src="https://static.wixstatic.com/media/7df2c0_81dd28b8957a4ff1af937b6e7aa7d0f5~mv2.png?originWidth=128&originHeight=128"
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-secondary">{testimonial.name}</div>
                        <div className="text-xs text-secondary/60">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 items-start">

            {/* Left Column: Heading & Text */}
            <AnimatedElement direction="left" className="md:col-span-5 flex flex-col items-start">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4 leading-tight">
                Got Questions?<br />
                <span className="text-red-600">We've Got Answers</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Everything you need to know about our platform and process. Can't find the answer you're looking for? Chat with our team.
              </p>
              <Image
                src="/images/4804-Photoroom.png"
                alt="FAQ illustration"
                width={600}
                height={600}
                className="w-full rounded-2xl -mt-16 md:-mt-30"
              />
            </AnimatedElement>

            {/* Right Column: Accordion */}
            <AnimatedElement direction="right" delay={100} className="md:col-span-7">
              <div className="space-y-4" onMouseLeave={() => setOpenFaq(null)}>
                {faqs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFaq === index}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    onMouseEnter={() => setOpenFaq(index)}
                  />
                ))}
              </div>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="relative py-32 bg-secondary overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <AnimatedElement direction="left">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                Start Growing Your Business Today
              </h2>
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                Most companies help businesses find financing. GeeGoals helps businesses determine whether financing supports sustainable growth.
              </p>
              <div className="flex items-center gap-4 text-white/80">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <span>Get your personalized Lendability Report</span>
              </div>
              <div className="flex items-center gap-4 text-white/80 mt-4">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <span>Free 30-minute strategic consultation</span>
              </div>
            </AnimatedElement>

            <AnimatedElement direction="right">
              <Card className="bg-white border-0 shadow-2xl rounded-3xl overflow-hidden">
                <div className="bg-primary p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Book a Free Consultation Today</h3>
                  <p className="text-white/85 text-sm font-medium tracking-wide">Unlock Lendable Growth</p>
                </div>
                <CardContent className="p-8">
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div>
                      <label className="text-xs font-bold text-secondary/60 uppercase tracking-wider mb-2 block">Full Name</label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="rounded-xl border-2 border-secondary/10 focus:border-primary h-14 bg-background/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-secondary/60 uppercase tracking-wider mb-2 block">Business Email</label>
                      <Input
                        type="email"
                        placeholder="john@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="rounded-xl border-2 border-secondary/10 focus:border-primary h-14 bg-background/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-secondary/60 uppercase tracking-wider mb-2 block">Business Type</label>
                      <Input
                        type="text"
                        placeholder="e.g. Retail, Tech, Restaurant"
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="rounded-xl border-2 border-secondary/10 focus:border-primary h-14 bg-background/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-secondary/60 uppercase tracking-wider mb-2 block">Select Date</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className={cn(
                              "w-full rounded-xl border-2 border-secondary/10 focus:border-primary h-14 bg-background/50 px-4 text-left font-normal flex items-center justify-between text-gray-700 hover:bg-gray-50 transition-colors",
                              !selectedDate && "text-gray-400"
                            )}
                          >
                            <span>
                              {selectedDate ? format(selectedDate, "PPP") : "Select date for your call"}
                            </span>
                            <CalendarIcon className="h-5 w-5 text-gray-400" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-white border border-gray-200 rounded-xl shadow-xl z-[9999]" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            initialFocus
                            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-14 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 mt-4"
                    >
                      Book Free Consultation
                    </Button>
                    <p className="text-center text-xs text-gray-500 mt-4">
                      Or check our <a href="/services" className="text-red-600 hover:underline font-semibold">Services Page</a> for tailored programs
                    </p>
                  </form>
                </CardContent>
              </Card>
            </AnimatedElement>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 25s linear infinite;
        }
        .group:hover .animate-marquee,
        .group:hover .animate-marquee2 {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
