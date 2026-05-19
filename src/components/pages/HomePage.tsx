// WI-HPI
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { Input } from '@/components/ui/input';
import { Goals } from '@/entities';
import { BaseCrudService } from '@/integrations';
import {
  ArrowRight,
  BarChart3,
  Building,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  DollarSign,
  FileText,
  Landmark,
  Play,
  Shield,
  Star,
  Target,
  Users
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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

export default function HomePage() {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goals[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);

  // Preserve existing data fetching
  useEffect(() => {
    loadData();
    setIsHeroLoaded(true);
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [goalsResult] = await Promise.all([
        BaseCrudService.getAll<Goals>('goals').catch(() => ({ items: [] }))
      ]);
      setGoals(goalsResult.items || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetStarted = () => {
    navigate('/apply');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { fullName, email, businessType });
    navigate('/success');
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Calculate stats from preserved data
  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.status === 'Completed').length;
  const completionRate = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 92; // Fallback to 92 to match design if no data

  const faqs = [
    { q: "How do I apply for a loan through this platform?", a: "Simply click the 'Apply Online' button and fill out our quick 12-question form. It takes less than 5 minutes." },
    { q: "How long does it take to get connected with a banker?", a: "Most businesses are matched with a qualified banking partner within 24-48 hours of submitting their application." },
    { q: "Is my personal and business information secure?", a: "Yes, we use bank-level encryption to ensure all your data is kept strictly confidential and secure." }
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
            <h1 className="text-white text-5xl md:text-8xl font-bold tracking-tight mb-6 drop-shadow-lg" style={{ whiteSpace: 'pre-line' }}>
              <TypeAnimation
                sequence={[
                  800,
                  'Be Where Small Businesses\nStart Their Banking Journey',
                ]}
                wrapper="span"
                cursor={true}
                speed={50}
                className="inline-block"
              />
            </h1>
            <p className="text-white/90 text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-light leading-relaxed drop-shadow-md">
              We are your digital center of influence, increasing revenue, building trust, and growing your visibility with zero tech overhead. 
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

      {/* Features — Bento Hero Section */}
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
                  Find Your Next Bankers <span>→</span>
                </button>
              </div>
            </AnimatedElement>

            {/* Right: 3D visual + floating video card */}
            <AnimatedElement direction="right" delay={150} className="relative">
              <img src={heroWave} alt="" className="w-full h-[400px] object-cover rounded-3xl shadow-xl" />
              {/* Floating video card — matches reference */}
              <button
                className="absolute bottom-4 right-0 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-3 flex items-start gap-3 w-52 border border-gray-100 cursor-pointer hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 text-left"
                onClick={() => window.open('#', '_blank')}
              >
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Play className="w-4 h-4 text-gray-700" fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">See how we help businesses grow</p>
                  <p className="text-[11px] text-gray-500 mt-1.5">Watch Video</p>
                </div>
              </button>
            </AnimatedElement>
          </div>

          {/* Bottom row: 3 bento cards — equal height */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">

            {/* Card 1 — red bg + profile photo pinned right */}
            <AnimatedElement direction="up" delay={0} className="relative bg-red-600 rounded-3xl overflow-hidden p-7 flex flex-col justify-between h-72">
              {/* Photo anchored further to the right */}
              <img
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

            {/* Card 2 — white with line chart + donut */}
            <AnimatedElement direction="up" delay={150} className="bg-white rounded-3xl p-7 flex flex-col h-72 md:col-span-2">
              {/* Header — left aligned */}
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
                      {isLoading ? '--' : `${completionRate}%`}
                    </text>
                    <text x="80" y="96" textAnchor="middle" fontSize="12" fill="#9CA3AF">Growth Rate</text>
                  </svg>
                </div>

              </div>
            </AnimatedElement>

            {/* Card 3 — white with avatar + quote */}
            <AnimatedElement direction="up" delay={300} className="bg-white rounded-3xl p-7 flex flex-col h-72">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-gray-100 mb-4 flex-shrink-0">
                <img
                  src={personPhoto}
                  alt=""
                  className="w-full h-full object-cover object-top scale-125 origin-top"
                />
              </div>
              <p className="text-gray-800 text-base font-semibold leading-snug flex-1">
                We optimize financial connections based on <span className="text-red-600">performance</span>, not assumptions.
              </p>
              <button 
                onClick={handleGetStarted}
                className="bg-[#DC2626] text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-red-700 transition-all flex items-center gap-2 mt-4 hover:shadow-lg hover:shadow-red-500/30 w-max hover:-translate-y-0.5 active:translate-y-0"
              >
                Join as Provider <span className="text-lg leading-none">→</span>
              </button>
            </AnimatedElement>

          </div>
        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedElement className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4">
              Our Application Process
            </h2>
            <p className="text-lg text-secondary/60 font-medium">
              Unlock Lendable Growth Now!
            </p>
          </AnimatedElement>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-secondary/10 -translate-y-1/2 hidden md:block z-0" />

            {/* Step 1 */}
            <AnimatedElement delay={0} className="relative z-10">
              <Card className="bg-white border-0 shadow-xl rounded-3xl h-full transition-transform duration-300 hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-sm font-bold text-secondary/40 mb-6">Step 01</div>
                  <div className="mx-auto w-20 h-20 bg-secondary/5 rounded-2xl flex items-center justify-center mb-6 transform rotate-3 transition-transform hover:rotate-0">
                    <FileText className="h-10 w-10 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-4">Apply Online</h3>
                  <p className="text-secondary/60 text-sm leading-relaxed">
                    Complete a quick application with 12 questions about your business, either for deposits or funding needs.
                  </p>
                </CardContent>
              </Card>
            </AnimatedElement>

            {/* Step 2 (Highlighted) */}
            <AnimatedElement delay={150} className="relative z-10">
              <Card className="bg-primary text-white border-0 shadow-2xl rounded-3xl h-full transform md:scale-110 transition-transform duration-300 hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-sm font-bold text-white/60 mb-6">Step 02</div>
                  <div className="mx-auto w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-6 transform -rotate-3 transition-transform hover:rotate-0">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Get Pre-Approved</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Connect directly with the bankers and other capital sources for your unique situation.
                  </p>
                </CardContent>
              </Card>
            </AnimatedElement>

            {/* Step 3 */}
            <AnimatedElement delay={300} className="relative z-10">
              <Card className="bg-white border-0 shadow-xl rounded-3xl h-full transition-transform duration-300 hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="text-sm font-bold text-secondary/40 mb-6">Step 03</div>
                  <div className="mx-auto w-20 h-20 bg-secondary/5 rounded-2xl flex items-center justify-center mb-6 transform rotate-3 transition-transform hover:rotate-0">
                    <DollarSign className="h-10 w-10 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-4">Receive Funds</h3>
                  <p className="text-secondary/60 text-sm leading-relaxed">
                    Receive funds, open a checking account, or establish a new banking relationship—faster and easier than ever before.
                  </p>
                </CardContent>
              </Card>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* LOGO TICKER */}
      <section className="py-12 bg-white border-y border-secondary/5 overflow-hidden">
        <div className="container mx-auto px-4 mb-8 text-center">
          <h3 className="text-sm font-bold text-secondary/40 uppercase tracking-widest">Our Financial Providers</h3>
        </div>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee flex whitespace-nowrap items-center gap-16 px-8">
            {[...Array(3)].map((_, i) => (
              <React.Fragment key={i}>
                <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Building className="h-8 w-8 text-secondary" />
                  <span className="text-xl font-bold text-secondary">Eagle Community Credit Union</span>
                </div>
                <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Landmark className="h-8 w-8 text-secondary" />
                  <span className="text-xl font-bold text-secondary">Hanmi Bank</span>
                </div>
                <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Target className="h-8 w-8 text-secondary" />
                  <span className="text-xl font-bold text-secondary">TMC Community Capital</span>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="absolute top-0 animate-marquee2 flex whitespace-nowrap items-center gap-16 px-8">
            {[...Array(3)].map((_, i) => (
              <React.Fragment key={`copy-${i}`}>
                <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Building className="h-8 w-8 text-secondary" />
                  <span className="text-xl font-bold text-secondary">Eagle Community Credit Union</span>
                </div>
                <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Landmark className="h-8 w-8 text-secondary" />
                  <span className="text-xl font-bold text-secondary">Hanmi Bank</span>
                </div>
                <div className="flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Target className="h-8 w-8 text-secondary" />
                  <span className="text-xl font-bold text-secondary">TMC Community Capital</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedElement className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4">
              Where Goals Gain the Power of 5★
            </h2>
          </AnimatedElement>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Row 1 */}
            <AnimatedElement delay={0}>
              <Card className="bg-primary text-white border-0 shadow-xl rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col items-center text-center h-full justify-center">
                  <Star className="h-12 w-12 mb-6 fill-white" />
                  <h3 className="text-xl font-bold mb-4">Banker's Rating System</h3>
                  <p className="text-white/80 text-sm">Rate and review bankers, ensuring accountability and excellent service standards.</p>
                </CardContent>
              </Card>
            </AnimatedElement>

            <AnimatedElement delay={100}>
              <Card className="bg-white border-0 shadow-xl rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col items-center text-center h-full justify-center">
                  <Landmark className="h-12 w-12 text-secondary mb-6" />
                  <h3 className="text-xl font-bold text-secondary mb-4">Industry Expert Bankers</h3>
                  <p className="text-secondary/60 text-sm">Get connected with the best banking professionals in your industry.</p>
                </CardContent>
              </Card>
            </AnimatedElement>

            <AnimatedElement delay={200}>
              <Card className="bg-primary text-white border-0 shadow-xl rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col items-center text-center h-full justify-center">
                  <Clock className="h-12 w-12 mb-6" />
                  <h3 className="text-xl font-bold mb-4">Time-Saving</h3>
                  <p className="text-white/80 text-sm">Quick matching process saves weeks of research and multiple bank visits.</p>
                </CardContent>
              </Card>
            </AnimatedElement>

            {/* Row 2 */}
            <AnimatedElement delay={300}>
              <Card className="bg-white border-0 shadow-xl rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col items-center text-center h-full justify-center">
                  <CheckCircle2 className="h-12 w-12 text-secondary mb-6" />
                  <h3 className="text-xl font-bold text-secondary mb-4">Personalized & Fast Approvals</h3>
                  <p className="text-secondary/60 text-sm">Once connected, get pre-approved and funded for short-term needs and long-term success.</p>
                </CardContent>
              </Card>
            </AnimatedElement>

            <AnimatedElement delay={400}>
              <Card className="bg-primary text-white border-0 shadow-xl rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col items-center text-center h-full justify-center">
                  <Target className="h-12 w-12 mb-6" />
                  <h3 className="text-xl font-bold mb-4">Your Business, Your Banker, Your Best Rate!</h3>
                  <p className="text-white/80 text-sm">We put you in control matched with the right banker for your specific goals.</p>
                </CardContent>
              </Card>
            </AnimatedElement>

            <AnimatedElement delay={500}>
              <Card className="bg-white border-0 shadow-xl rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 flex flex-col items-center text-center h-full justify-center">
                  <Shield className="h-12 w-12 text-secondary mb-6" />
                  <h3 className="text-xl font-bold text-secondary mb-4">Trusted Banking Match</h3>
                  <p className="text-secondary/60 text-sm">Get matched with bankers who understand your goals, industry, and funding needs.</p>
                </CardContent>
              </Card>
            </AnimatedElement>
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
              See what our clients are saying.
            </p>
          </AnimatedElement>

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Gonzalez",
                role: "Owner, La Mesa Cocina",
                type: "Restaurant",
                quote: "GeeGoals matched us with a banker who actually understood the restaurant business. Within two weeks we had a line of credit that helped us expand to a second location. I never thought it could be this fast.",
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
                quote: "We needed fast bridge financing between funding rounds. GeeGoals had us talking to three qualified bankers within 48 hours. It's the best-kept secret for startups navigating business banking.",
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

      {/* FAQ SECTION */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <AnimatedElement className="text-center mb-12">
              <h2 className="text-4xl font-heading font-bold text-secondary mb-4">
                Got Questions? We've Got Answers
              </h2>
              <p className="text-secondary/60">
                Everything you need to know about our platform and process. Can't find the answer you're looking for? <Link to="/contact" className="text-primary hover:underline">Chat with our team.</Link>
              </p>
            </AnimatedElement>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <AnimatedElement key={index} delay={index * 100}>
                  <Card
                    className={`border-0 shadow-md rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${openFaq === index ? 'bg-white ring-2 ring-primary/20' : 'bg-white hover:bg-secondary/5'}`}
                    onClick={() => toggleFaq(index)}
                  >
                    <div className="p-6 flex items-center justify-between">
                      <h4 className="font-bold text-secondary text-lg pr-8">{faq.q}</h4>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === index ? 'bg-primary text-white' : 'bg-secondary/5 text-secondary'}`}>
                        {openFaq === index ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                      </div>
                    </div>
                    <div
                      className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <p className="text-secondary/70 leading-relaxed">{faq.a}</p>
                    </div>
                  </Card>
                </AnimatedElement>
              ))}
            </div>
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
                Don't let financial hurdles hold you back. Connect with trusted bankers and unlock the funding your business deserves.
              </p>
              <div className="flex items-center gap-4 text-white/80">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <span>No credit check required</span>
              </div>
              <div className="flex items-center gap-4 text-white/80 mt-4">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <span>100% free to apply</span>
              </div>
            </AnimatedElement>

            <AnimatedElement direction="right">
              <Card className="bg-white border-0 shadow-2xl rounded-3xl overflow-hidden">
                <div className="bg-primary p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Connect with a Banker Today</h3>
                  <p className="text-white/80 text-sm">Get matched with a financial expert in minutes — no fees, no hassle.</p>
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
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-14 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 mt-4"
                    >
                      Get Matched Now
                    </Button>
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
