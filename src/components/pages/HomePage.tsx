// WI-HPI
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { Input } from '@/components/ui/input';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { GoalCategories, Goals } from '@/entities';
import { BaseCrudService } from '@/integrations';
import {
  ArrowRight,
  Building,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  DollarSign,
  FileText,
  Landmark,
  MessageSquare,
  Play,
  Shield,
  Star,
  Target,
  Users
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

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

// Custom robust TypeAnimation component to avoid external dependency/registry issues
const TypeAnimation: React.FC<{
  sequence: (number | string)[];
  wrapper?: string;
  cursor?: boolean;
  speed?: number;
  className?: string;
}> = ({ sequence, wrapper: Wrapper = 'span', cursor = true, speed = 50, className = '' }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let isMounted = true;
    
    const runSequence = async () => {
      // Find the string and delay in the sequence
      const textToType = sequence.find((step): step is string => typeof step === 'string') || '';
      const initialDelay = sequence.find((step): step is number => typeof step === 'number') || 0;
      
      if (initialDelay > 0) {
        await new Promise((resolve) => setTimeout(resolve, initialDelay));
      }
      
      if (!isMounted) return;

      // Type the string character by character
      const charDelay = speed ? Math.max(10, 150 - speed) : 70;
      
      for (let i = 0; i <= textToType.length; i++) {
        if (!isMounted) break;
        setDisplayedText(textToType.slice(0, i));
        await new Promise((resolve) => setTimeout(resolve, charDelay));
      }
    };
    
    runSequence();
    
    return () => {
      isMounted = false;
    };
  }, [sequence, speed]);

  const CustomTag = Wrapper as any;

  return (
    <CustomTag className={className}>
      {displayedText}
      {cursor && (
        <span className="animate-[pulse_1s_infinite] ml-1 font-light" style={{ opacity: 0.8 }}>
          |
        </span>
      )}
    </CustomTag>
  );
};

export default function HomePage() {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goals[]>([]);
  const [isHeroVisible, setIsHeroVisible] = useState(false);

  useEffect(() => {
    setIsHeroVisible(true);
  }, []);
  const [categories, setCategories] = useState<GoalCategories[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Preserve existing data fetching
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [goalsResult, categoriesResult] = await Promise.all([
        BaseCrudService.getAll<Goals>('goals').catch(() => ({ items: [] })),
        BaseCrudService.getAll<GoalCategories>('categories').catch(() => ({ items: [] }))
      ]);
      setGoals(goalsResult.items || []);
      setCategories(categoriesResult.items || []);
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

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-20 pb-12 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://static.wixstatic.com/media/7df2c0_3ea0a084bafc4a5a912ac7a91174d210~mv2.png?originWidth=1280&originHeight=704"
            alt="Cityscape background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-secondary/80 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/50 to-background" />
        </div>
<<<<<<< HEAD
        
        {/* Overlay Content */}
        <div className="relative z-10 w-full max-w-7xl flex flex-col items-center justify-center text-center px-6 mx-auto">
          <div
              className={`transition-all duration-1000 ease-out transform ${
                isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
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
=======

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedElement>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-[1.1] tracking-tight">
                Be Where Small Businesses Start Their Banking Journey!
              </h1>
            </AnimatedElement>

            <AnimatedElement delay={150}>
              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                We are your digital center of influence, increasing revenue, building trust,
                and growing your visibility with zero tech overhead.
              </p>
            </AnimatedElement>

            <AnimatedElement delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
>>>>>>> 3ae676c0198a78178f2754ad8a45a118741706d1
                  onClick={handleGetStarted}
                  className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-all hover:scale-105 flex items-center gap-2 group shadow-xl shadow-red-600/30 cursor-pointer"
                >
                  Sign up Now!
<<<<<<< HEAD
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => document.getElementById('our-application')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all hover:scale-105 cursor-pointer"
=======
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={handleGetStarted}
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/20 text-white hover:bg-white hover:text-secondary font-bold px-8 py-6 text-lg rounded-full backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
>>>>>>> 3ae676c0198a78178f2754ad8a45a118741706d1
                >
                  Learn More
                </button>
              </div>
            </div>
        </div>
      </section>

      {/* CONNECT SECTION */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">

            {/* Left Content */}
            <div className="space-y-8">
              <AnimatedElement direction="left">
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary leading-tight">
                  Connect Your Business with <span className="text-primary">Top-Tier Financial Providers</span>
                </h2>
              </AnimatedElement>

              <AnimatedElement delay={100} direction="left">
                <p className="text-lg text-secondary/70 leading-relaxed max-w-md">
                  We connect small businesses with the financial providers who understand your industry
                  and want to see you thrive.
                </p>
              </AnimatedElement>

              <AnimatedElement delay={200} direction="left">
                <Button
                  onClick={handleGetStarted}
                  className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 py-6 font-bold group transition-all duration-300 hover:shadow-xl"
                >
                  Find Your Next Bankers
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </AnimatedElement>
            </div>

            {/* Right Content - Complex Image Layout */}
            <div className="relative">
              <AnimatedElement direction="right">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <Image
                    src="https://static.wixstatic.com/media/7df2c0_36b58b6ac97345628ea7853ae49bfe4b~mv2.png?originWidth=1280&originHeight=960"
                    alt="Business handshake"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
                </div>
              </AnimatedElement>

              {/* Floating Cards */}
              <AnimatedElement delay={300} className="absolute -bottom-10 -left-10 md:-left-20 z-10">
                <Card className="bg-primary text-white border-0 shadow-2xl rounded-2xl overflow-hidden w-64 transform transition-transform hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <MessageSquare className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-lg leading-tight mb-1">Have a question?</p>
                        <p className="text-white/80 text-sm mb-3">We're here to help.</p>
                        <Link to="/contact" className="text-sm font-bold flex items-center hover:underline">
                          Get In Touch <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedElement>

              <AnimatedElement delay={400} className="absolute -bottom-16 right-10 z-10 hidden md:block">
                <Card className="bg-white border-0 shadow-2xl rounded-2xl overflow-hidden w-72 transform transition-transform hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                        <Play className="h-5 w-5 text-secondary ml-1" />
                      </div>
                      <div>
                        <p className="font-bold text-secondary leading-tight">See how we help businesses grow</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full rounded-full border-secondary/20 text-secondary hover:bg-secondary hover:text-white">
                      Watch Video
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedElement>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION (Using preserved data) */}
      <section className="py-16 bg-white border-y border-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <AnimatedElement className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-sm font-bold text-secondary/50 uppercase tracking-wider">Insights</span>
                <div className="h-px bg-secondary/10 flex-1" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-secondary">
                Performance: Lendable Growth Rate
              </h3>
            </AnimatedElement>

            <AnimatedElement delay={150} className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-5xl font-heading font-bold text-primary mb-1">
                  {isLoading ? <LoadingSpinner className="w-8 h-8 mx-auto text-primary" /> : `${completionRate}%`}
                </div>
                <p className="text-sm font-medium text-secondary/60">Growth Rate</p>
              </div>
              <div className="w-px h-16 bg-secondary/10 hidden md:block" />
              <div className="max-w-[200px]">
                <p className="text-sm text-secondary/70 leading-relaxed">
                  We optimize financial connections based on performance, not assumptions.
                </p>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section id="our-application" className="py-24 bg-background">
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
