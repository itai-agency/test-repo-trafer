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
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Eye,
  Lock,
  MapPin,
  Percent,
  ShieldAlert,
  ShieldCheck,
  Star,
  TrendingUp,
  Zap,
  UserPlus,
  Users,
  Coins,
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

const WHY_CHOOSE_ITEMS = [
  {
    title: "Industry Expertise",
    description: "Connect with financial providers who understand your industry, business model, and growth challenges.",
    icon: Briefcase,
  },
  {
    title: "Financial Provider Ratings",
    description: "Work with financial providers rated and reviewed by business owners, promoting accountability and service excellence.",
    icon: Star,
  },
  {
    title: "Local Financial Providers",
    description: "Build meaningful relationships with local financial professionals through online or in-person meetings.",
    icon: MapPin,
  },
  {
    title: "Privacy",
    description: "No credit checks or sensitive personal information are shared unless you choose to provide them directly to a financial provider.",
    icon: Lock,
  },
  {
    title: "Efficiency Matching",
    description: "Answer only 12 strategic questions to connect with financial providers aligned with your business needs.",
    icon: Zap,
  },
  {
    title: "Transparency",
    description: "Access estimated rates, financing options, and turnaround expectations upfront to make more informed decisions.",
    icon: Eye,
  },
  {
    title: "No Spam",
    description: "Communicate with multiple financial providers through one centralized chat, without the unwanted calls, texts, or emails.",
    icon: ShieldAlert,
  }
];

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

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 3);
    }, 3000);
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
            <h1 className="text-white text-4xl md:text-7xl font-bold tracking-tight mb-6 drop-shadow-lg" style={{ whiteSpace: 'pre-line' }}>
              <TypeAnimation
                sequence={HERO_SEQUENCE}
                wrapper="span"
                cursor={true}
                speed={45}
                className="inline-block"
              />
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-6 leading-relaxed drop-shadow-md" style={{ fontWeight: 400 }}>
              Before you borrow, understand how debt can impact your business. <br></br>Our Lendability Report helps small businesses.
            </p>

            {/* You Get  rotating badge (below description) */}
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

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => document.getElementById('lendability-report')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-all hover:scale-105 flex items-center gap-2 group shadow-xl shadow-red-600/30"
              >
                Check Our Lendability Report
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
      </section>      {/* Why Business Owners Choose GeeGoals */}
      <section id="lendability-report" className="py-24 bg-white relative border-b border-gray-100 overflow-hidden">
        {/* Decorative background gradients */}
        <div className="absolute top-1/2 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 -left-[10%] w-[35%] h-[35%] rounded-full bg-red-50/40 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[30%] h-[30%] rounded-full bg-red-50/30 blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <AnimatedElement direction="left">
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-6">
                  Why your business should get a <br />
                  <span className="text-red-600">Lendability Report™</span>?
                </h2>
                
                <p className="text-lg text-gray-600 leading-relaxed font-normal mb-8 border-l-4 border-red-500 pl-4">
                  The Lendability Report™ helps you understand how lenders view your business and what steps can improve financing outcomes.
                </p>
                
                <div className="w-full">
                  <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">
                    Our data-driven assessment is designed to help small businesses understand:
                  </h4>
                  
                  <ul className="flex flex-col gap-4">
                    {[
                      { bold: "How much debt", normal: " their business can support" },
                      { bold: "What type of financing", normal: " aligns with their goals" },
                      { bold: "What operational improvements", normal: " increase lendability" },
                      { bold: "What lenders", normal: " are likely to evaluate" },
                      { bold: "How to improve", normal: " financing outcomes" }
                    ].map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700 text-base md:text-lg">
                        <CheckCircle2 className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                        <span className="font-normal leading-normal">
                          <strong className="font-bold text-gray-900">{point.bold}</strong>{point.normal}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedElement>
            </div>

            {/* Right: Premium Interactive UI Mockup */}
            <div className="lg:col-span-5 w-full">
              <AnimatedElement direction="right" delay={200}>
                <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2.5rem] p-8 shadow-[0_25px_60px_rgba(0,0,0,0.06),_inset_0_2px_4px_rgba(255,255,255,0.8)] relative overflow-hidden flex flex-col gap-6 md:scale-105 transform transition-transform hover:scale-[1.07] duration-500 group">
                  {/* Decorative background glows */}
                  <div className="absolute -right-20 -top-20 w-48 h-48 bg-red-100/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Mockup Header */}
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest font-black text-gray-400">GeeGoals Dashboard</div>
                      <h4 className="text-base font-bold text-gray-900">Lendability Assessment</h4>
                    </div>
                    <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100/50">
                      Report Complete
                    </span>
                  </div>

                  {/* Circular Score representation */}
                  <div className="flex flex-col items-center justify-center py-4 relative">
                    <div className="w-36 h-36 rounded-full border-[10px] border-gray-100 flex flex-col items-center justify-center relative shadow-inner">
                      {/* Animated circular progress border using SVG */}
                      <svg className="absolute -top-[6px] -left-[6px] w-[156px] h-[156px] transform -rotate-90">
                        <circle
                          cx="78"
                          cy="78"
                          r="68"
                          className="stroke-emerald-500"
                          strokeWidth="10"
                          fill="transparent"
                          strokeDasharray="427"
                          strokeDashoffset="75"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-4xl font-black text-gray-900 tracking-tight">785</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Lendability Score</span>
                    </div>
                    <div className="mt-4 text-sm font-bold text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/30 flex items-center gap-1.5 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Strong Debt Capacity
                    </div>
                  </div>

                  {/* Metrics List */}
                  <div className="flex flex-col gap-3">
                    {[
                      { label: "Optimal Debt Capacity", value: "$250k - $500k", status: "Optimal", color: "text-emerald-500 bg-emerald-50 border-emerald-100/50" },
                      { label: "Lender Match Index", value: "88% Match Rate", status: "High", color: "text-red-600 bg-red-50 border-red-100/50" },
                      { label: "Key Operational Strength", value: "Stable Cashflow", status: "Excellent", color: "text-emerald-500 bg-emerald-50 border-emerald-100/50" }
                    ].map((metric, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3.5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                        <span className="text-xs font-semibold text-gray-500">{metric.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-900">{metric.value}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${metric.color}`}>
                            {metric.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA button */}
                  <button 
                    onClick={() => navigate('/services#download-report')}
                    className="w-full bg-red-600 text-white py-3.5 rounded-2xl text-sm font-bold hover:bg-red-700 transition-all hover:scale-[1.02] shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 group-hover:translate-y-[-2px]"
                  >
                    Generate Your Report
                    <span>→</span>
                  </button>
                </div>
              </AnimatedElement>
            </div>

          </div>
        </div>
      </section>

      {/* Your Immediate Benefits Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50/50 border-b border-gray-100 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-red-50/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimatedElement className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-none mb-6">
              Your Immediate Benefits
            </h2>
            <p className="text-gray-500/80 text-lg md:text-xl !font-normal leading-relaxed max-w-2xl mx-auto">
              Our assessment equips you with the insights and tools to drive growth, prepare for expansion, and boost lender confidence.
            </p>
          </AnimatedElement>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Growth Decisions */}
            <AnimatedElement direction="up" delay={0} className="h-full">
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] p-8 h-full flex flex-col justify-between transition-all duration-500 hover:-translate-y-3 hover:scale-[1.01] shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] group relative overflow-hidden">
                {/* Subtle background glow on hover */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-red-50/50" />
                
                {/* Large modern outline watermark icon in the top-right corner, half-hidden/cropped */}
                <div className="absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12">
                  <TrendingUp className="w-full h-full stroke-[1]" />
                </div>

                <div className="flex flex-col items-start w-full h-full relative z-10">
                  <h3 className="text-2xl font-black tracking-tight leading-tight transition-colors duration-300 pr-16 mb-4 text-gray-900 group-hover:text-red-600">
                    Make Better Growth Decisions
                  </h3>
                  
                  <p className="text-sm text-gray-500 leading-relaxed font-normal pr-4 mb-6">
                    Leverage data to map out your strategic roadmap and deploy resources when they yield maximum return.
                  </p>
                  
                  <ul className="flex flex-col gap-3">
                    {[
                      "Expand at the right time",
                      "Prepare for acquisitions",
                      "Anticipate future capital needs"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-gray-700 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedElement>

            {/* Card 2: Financial Readiness */}
            <AnimatedElement direction="up" delay={100} className="h-full">
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] p-8 h-full flex flex-col justify-between transition-all duration-500 hover:-translate-y-3 hover:scale-[1.01] shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] group relative overflow-hidden">
                {/* Subtle background glow on hover */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-red-50/50" />
                
                {/* Large modern outline watermark icon in the top-right corner, half-hidden/cropped */}
                <div className="absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12">
                  <ShieldCheck className="w-full h-full stroke-[1]" />
                </div>

                <div className="flex flex-col items-start w-full h-full relative z-10">
                  <h3 className="text-2xl font-black tracking-tight leading-tight transition-colors duration-300 pr-16 mb-4 text-gray-900 group-hover:text-red-600">
                    Strengthen Financial Readiness
                  </h3>
                  
                  <p className="text-sm text-gray-500 leading-relaxed font-normal pr-4 mb-6">
                    Identify vulnerabilities and structure your financials proactively to maximize approval likelihood.
                  </p>
                  
                  <ul className="flex flex-col gap-3">
                    {[
                      "Restructure debt proactively",
                      "Identify hidden financial risks",
                      "Improve lender confidence"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-gray-700 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedElement>

            {/* Card 3: Business Value */}
            <AnimatedElement direction="up" delay={200} className="h-full">
              <div className="bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 rounded-[2rem] p-8 h-full flex flex-col justify-between transition-all duration-500 hover:-translate-y-3 hover:scale-[1.01] shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] group relative overflow-hidden">
                {/* Subtle background glow on hover */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-red-50/50" />
                
                {/* Large modern outline watermark icon in the top-right corner, half-hidden/cropped */}
                <div className="absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12">
                  <Award className="w-full h-full stroke-[1]" />
                </div>

                <div className="flex flex-col items-start w-full h-full relative z-10">
                  <h3 className="text-2xl font-black tracking-tight leading-tight transition-colors duration-300 pr-16 mb-4 text-gray-900 group-hover:text-red-600">
                    Increase Business Value
                  </h3>
                  
                  <p className="text-sm text-gray-500 leading-relaxed font-normal pr-4 mb-6">
                    Build a more resilient, highly-valued organization by focusing effort on key value drivers.
                  </p>
                  
                  <ul className="flex flex-col gap-3">
                    {[
                      "Prioritize high-impact initiatives",
                      "Double down on value-added activities"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-gray-700 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedElement>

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
                Once you’re<br />
                <span className="text-red-600">Ready To Borrow</span>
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
            <div className="lg:col-span-5 flex flex-col gap-6 w-full">
              {/* Step 1 */}
              <AnimatedElement direction="up" delay={0} className="w-full flex-1 flex flex-col">
                <div 
                  onClick={() => setActiveStep(0)}
                  className={`rounded-[2rem] p-8 flex items-center gap-6 transition-all duration-500 cursor-pointer flex-1 w-full relative overflow-hidden group ${
                    activeStep === 0 
                      ? 'bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] shadow-[0_35px_70px_rgba(220,38,38,0.38),_inset_0_2px_4px_rgba(255,255,255,0.4)] text-white scale-[1.06] -translate-y-2 opacity-100 z-20' 
                      : 'bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] text-gray-900 scale-[0.96] opacity-70 z-10 hover:opacity-95 hover:scale-[0.98] hover:-translate-y-1 hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] hover:border-gray-300'
                  }`}
                >
                  {/* Large outline watermark icon matching "Why Choose" */}
                  <div className={`absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 ${
                    activeStep === 0 
                      ? 'text-white/90 scale-105 rotate-12' 
                      : 'text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12'
                  }`}>
                    <UserPlus className="w-full h-full stroke-[1]" />
                  </div>

                  <div className="flex items-start gap-5 w-full relative z-10">
                    <div className="flex-shrink-0">
                      <span className={`text-sm font-bold block mb-1 transition-colors duration-500 ${activeStep === 0 ? 'text-red-200' : 'text-gray-400'}`}>Step 01</span>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-500 ${activeStep === 0 ? 'bg-white/10 text-white' : 'bg-gray-50 text-gray-900'}`}>
                        <UserPlus className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className={`text-xl font-bold mb-1.5 transition-colors duration-500 pr-16 ${activeStep === 0 ? 'text-white' : 'text-gray-900'}`}>Sign Up</h3>
                      <p className={`text-sm leading-relaxed transition-colors duration-500 ${activeStep === 0 ? 'text-red-100' : 'text-gray-500'}`}>Complete a quick application with 12 questions about your business, either for deposits or funding needs.</p>
                    </div>
                  </div>
                </div>
              </AnimatedElement>

              {/* Step 2 */}
              <AnimatedElement direction="up" delay={150} className="w-full flex-1 flex flex-col">
                <div 
                  onClick={() => setActiveStep(1)}
                  className={`rounded-[2rem] p-8 flex items-center gap-6 transition-all duration-500 cursor-pointer flex-1 w-full relative overflow-hidden group ${
                    activeStep === 1 
                      ? 'bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] shadow-[0_35px_70px_rgba(220,38,38,0.38),_inset_0_2px_4px_rgba(255,255,255,0.4)] text-white scale-[1.06] -translate-y-2 opacity-100 z-20' 
                      : 'bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] text-gray-900 scale-[0.96] opacity-70 z-10 hover:opacity-95 hover:scale-[0.98] hover:-translate-y-1 hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] hover:border-gray-300'
                  }`}
                >
                  {/* Large outline watermark icon matching "Why Choose" */}
                  <div className={`absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 ${
                    activeStep === 1 
                      ? 'text-white/90 scale-105 rotate-12' 
                      : 'text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12'
                  }`}>
                    <Users className="w-full h-full stroke-[1]" />
                  </div>

                  <div className="flex items-start gap-5 w-full relative z-10">
                    <div className="flex-shrink-0">
                      <span className={`text-sm font-bold block mb-1 transition-colors duration-500 ${activeStep === 1 ? 'text-red-200' : 'text-gray-400'}`}>Step 02</span>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-500 ${activeStep === 1 ? 'bg-white/10 text-white' : 'bg-gray-50 text-gray-900'}`}>
                        <Users className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className={`text-xl font-bold mb-1.5 transition-colors duration-500 pr-16 ${activeStep === 1 ? 'text-white' : 'text-gray-900'}`}>Get Connected</h3>
                      <p className={`text-sm leading-relaxed transition-colors duration-500 ${activeStep === 1 ? 'text-red-100' : 'text-gray-500'}`}>Connect directly with the financial providers and other capital sources for your unique situation.</p>
                    </div>
                  </div>
                </div>
              </AnimatedElement>

              {/* Step 3 */}
              <AnimatedElement direction="up" delay={300} className="w-full flex-1 flex flex-col">
                <div 
                  onClick={() => setActiveStep(2)}
                  className={`rounded-[2rem] p-8 flex items-center gap-6 transition-all duration-500 cursor-pointer flex-1 w-full relative overflow-hidden group ${
                    activeStep === 2 
                      ? 'bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] shadow-[0_35px_70px_rgba(220,38,38,0.22),_inset_0_2px_4px_rgba(255,255,255,0.3)] text-white scale-[1.06] -translate-y-2 opacity-100 z-20' 
                      : 'bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] text-gray-900 scale-[0.96] opacity-70 z-10 hover:opacity-95 hover:scale-[0.98] hover:-translate-y-1 hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)] hover:border-gray-300'
                  }`}
                >
                  {/* Large outline watermark icon matching "Why Choose" */}
                  <div className={`absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 ${
                    activeStep === 2 
                      ? 'text-white/90 scale-105 rotate-12' 
                      : 'text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12'
                  }`}>
                    <Coins className="w-full h-full stroke-[1]" />
                  </div>

                  <div className="flex items-start gap-5 w-full relative z-10">
                    <div className="flex-shrink-0">
                      <span className={`text-sm font-bold block mb-1 transition-colors duration-500 ${activeStep === 2 ? 'text-red-200' : 'text-gray-400'}`}>Step 03</span>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-500 ${activeStep === 2 ? 'bg-white/10 text-white' : 'bg-gray-50 text-gray-900'}`}>
                        <Coins className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className={`text-xl font-bold mb-1.5 transition-colors duration-500 pr-16 ${activeStep === 2 ? 'text-white' : 'text-gray-900'}`}>Receive Funds</h3>
                      <p className={`text-sm leading-relaxed transition-colors duration-500 ${activeStep === 2 ? 'text-red-100' : 'text-gray-500'}`}>Receive funds, open a checking account, or establish a new banking relationship faster and easier than ever before.</p>
                    </div>
                  </div>
                </div>
              </AnimatedElement>
            </div>

            {/* Platform Preview Column */}
            <div className="lg:col-span-7 w-full flex flex-col justify-center">
              <AnimatedElement direction="up" delay={200} className="w-full h-full flex flex-col justify-center">
                <div className="relative group overflow-hidden rounded-[2rem] border border-gray-150 shadow-2xl bg-gray-50 aspect-[16/10] flex items-center justify-center w-full h-full">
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
              </AnimatedElement>
            </div>

          </div>

          {/* Bottom text & CTA button (outside grid to allow exact height match above) */}
          <div className="mt-12 text-center flex flex-col items-center gap-4">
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
      <section className="py-24 bg-white border-b border-gray-100 relative overflow-hidden">
        {/* Decorative corner glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[10%] -left-[10%] w-[30%] h-[30%] rounded-full bg-red-100/30 blur-[100px]" />
          <div className="absolute bottom-[10%] -right-[10%] w-[30%] h-[30%] rounded-full bg-red-100/20 blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimatedElement className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none mb-6">
              Why Business Owners <br className="hidden sm:inline" />
              <span className="text-red-600">Choose GeeGoals</span>
            </h2>
            <p className="text-gray-500/80 text-lg md:text-xl !font-normal leading-relaxed max-w-2xl mx-auto">
              We empower entrepreneurs by connecting them with vetted financial providers, protecting their privacy, and optimizing the match for sustainable growth.
            </p>
          </AnimatedElement>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const IconComponent = item.icon;
              const isWide = index === 0 || index === 3;
              const isRed = index === 1 || index === 2 || index === 5;
              const gridSpans = 
                isWide 
                  ? 'md:col-span-2 lg:col-span-2' 
                  : (index === 6 ? 'md:col-span-2 lg:col-span-1' : 'col-span-1');
              
              return (
                <AnimatedElement 
                  key={index}
                  direction="up" 
                  delay={index * 100}
                  className={`h-full ${gridSpans}`}
                >
                  <Card className={`rounded-[2rem] p-8 h-full flex flex-col justify-between transition-all duration-500 hover:-translate-y-3 hover:scale-[1.01] group relative overflow-hidden ${
                    isRed 
                      ? 'bg-gradient-to-br from-[#EF4444] to-[#C81E1E] border border-red-500/20 border-b-[5px] border-b-[#991B1B] shadow-[0_20px_40px_rgba(220,38,38,0.22),_inset_0_2px_4px_rgba(255,255,255,0.3)] hover:shadow-[0_35px_70px_rgba(220,38,38,0.38),_inset_0_2px_4px_rgba(255,255,255,0.4)]' 
                      : 'bg-gradient-to-br from-white to-[#FAFAFA] border border-gray-200/60 border-b-[5px] border-b-gray-300/80 shadow-[0_20px_40px_rgba(0,0,0,0.07),_0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_35px_70px_rgba(0,0,0,0.13),_0_10px_20px_rgba(0,0,0,0.06)]'
                  }`}>
                    {/* Subtle background glow on hover */}
                    <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                      isRed ? 'bg-white/15' : 'bg-red-50/50'
                    }`} />
                    
                    {/* Large modern outline watermark icon in the top-right corner, half-hidden/cropped */}
                    <div className={`absolute -top-10 -right-10 transition-all duration-500 w-36 h-36 flex items-center justify-center pointer-events-none z-10 ${
                      isRed 
                        ? 'text-white/70 group-hover:text-white/90 group-hover:scale-105 group-hover:rotate-12' 
                        : 'text-red-600/[0.12] group-hover:text-red-600/[0.24] group-hover:scale-105 group-hover:rotate-12'
                    }`}>
                      <IconComponent className="w-full h-full stroke-[1]" />
                    </div>

                    <div className="flex flex-col items-start w-full h-full relative z-10">
                      <h3 className={`${isWide ? 'text-3xl' : 'text-2xl'} font-black tracking-tight leading-tight transition-colors duration-300 pr-16 mb-4 ${
                        isRed 
                          ? 'text-white group-hover:text-red-100' 
                          : 'text-gray-900 group-hover:text-red-600'
                      }`}>
                        {item.title}
                      </h3>

                      <p className={`leading-relaxed font-normal pr-4 ${
                        isRed 
                          ? 'text-red-100' 
                          : (isWide ? 'text-base text-gray-600' : 'text-sm text-gray-500')
                      }`}>
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </AnimatedElement>
              );
            })}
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
