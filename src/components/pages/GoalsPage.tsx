import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { BaseCrudService } from '@/integrations';
import { Goals, GoalCategories } from '@/entities';
import { 
  Target, 
  Calendar, 
  TrendingUp,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { format } from 'date-fns';

// Animated element component for scroll reveals
const AnimatedElement: React.FC<{children: React.ReactNode; className?: string; delay?: number}> = ({ 
  children, 
  className = '', 
  delay = 0 
}) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add('is-visible');
          }, delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  
  return (
    <div 
      ref={ref} 
      className={`${className} opacity-0 translate-y-8 transition-all duration-700 ease-out`}
      style={{
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
};

export default function GoalsPage() {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goals[]>([]);
  const [categories, setCategories] = useState<GoalCategories[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [goalsResult, categoriesResult] = await Promise.all([
        BaseCrudService.getAll<Goals>('goals'),
        BaseCrudService.getAll<GoalCategories>('categories')
      ]);
      setGoals(goalsResult.items);
      setCategories(categoriesResult.items);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter goals
  const filteredGoals = goals.filter(goal => {
    const categoryMatch = selectedCategory === 'All' || goal.category === selectedCategory;
    const statusMatch = selectedStatus === 'All' || goal.status === selectedStatus;
    return categoryMatch && statusMatch;
  });

  // Get priority color
  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'High':
        return 'bg-primary text-white';
      case 'Medium':
        return 'bg-accent/20 text-accent';
      case 'Low':
        return 'bg-secondary/20 text-secondary';
      default:
        return 'bg-secondary/20 text-secondary';
    }
  };

  // Get status icon
  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'In Progress':
        return <Clock className="h-5 w-5 text-primary" />;
      case 'Not Started':
        return <AlertCircle className="h-5 w-5 text-secondary/60" />;
      default:
        return <Target className="h-5 w-5 text-secondary/60" />;
    }
  };

  // Calculate stats
  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.status === 'Completed').length;
  const inProgressGoals = goals.filter(g => g.status === 'In Progress').length;
  const completionRate = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        
        {/* Decorative dots pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(220, 38, 38, 0.2) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedElement>
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-secondary mb-6">
                My Goals Dashboard
              </h1>
              <p className="text-lg md:text-xl text-secondary/70 mb-8">
                Track your progress and achieve your dreams with personalized goal management.
              </p>
            </div>
          </AnimatedElement>

          {/* Stats Cards */}
          <AnimatedElement delay={200}>
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              <Card className="bg-white/80 backdrop-blur border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-heading font-bold text-secondary mb-1">
                    {isLoading ? <LoadingSpinner /> : totalGoals}
                  </div>
                  <div className="text-sm text-secondary/60">Total Goals</div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-heading font-bold text-secondary mb-1">
                    {isLoading ? <LoadingSpinner /> : inProgressGoals}
                  </div>
                  <div className="text-sm text-secondary/60">In Progress</div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="text-3xl font-heading font-bold text-secondary mb-1">
                    {isLoading ? <LoadingSpinner /> : completedGoals}
                  </div>
                  <div className="text-sm text-secondary/60">Completed</div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-heading font-bold text-secondary mb-1">
                    {isLoading ? <LoadingSpinner /> : `${completionRate}%`}
                  </div>
                  <div className="text-sm text-secondary/60">Success Rate</div>
                </CardContent>
              </Card>
            </div>
          </AnimatedElement>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-12 bg-gradient-to-b from-background to-secondary/5">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <AnimatedElement>
            <div className="max-w-6xl mx-auto mb-8">
              <Card className="bg-white border-0 shadow-lg rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Filter className="h-5 w-5 text-primary" />
                    <h3 className="font-heading font-bold text-secondary">Filters</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-secondary/70 mb-2 block">
                        Category
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant={selectedCategory === 'All' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedCategory('All')}
                          className={selectedCategory === 'All' ? 'bg-primary hover:bg-primary/90 text-white' : 'hover:bg-primary/10'}
                        >
                          All
                        </Button>
                        {categories.map((category) => (
                          <Button
                            key={category._id}
                            variant={selectedCategory === category.name ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedCategory(category.name || '')}
                            className={selectedCategory === category.name ? 'bg-primary hover:bg-primary/90 text-white' : 'hover:bg-primary/10'}
                          >
                            {category.name}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-secondary/70 mb-2 block">
                        Status
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant={selectedStatus === 'All' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedStatus('All')}
                          className={selectedStatus === 'All' ? 'bg-primary hover:bg-primary/90 text-white' : 'hover:bg-primary/10'}
                        >
                          All
                        </Button>
                        <Button
                          variant={selectedStatus === 'In Progress' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedStatus('In Progress')}
                          className={selectedStatus === 'In Progress' ? 'bg-primary hover:bg-primary/90 text-white' : 'hover:bg-primary/10'}
                        >
                          In Progress
                        </Button>
                        <Button
                          variant={selectedStatus === 'Completed' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedStatus('Completed')}
                          className={selectedStatus === 'Completed' ? 'bg-primary hover:bg-primary/90 text-white' : 'hover:bg-primary/10'}
                        >
                          Completed
                        </Button>
                        <Button
                          variant={selectedStatus === 'Not Started' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedStatus('Not Started')}
                          className={selectedStatus === 'Not Started' ? 'bg-primary hover:bg-primary/90 text-white' : 'hover:bg-primary/10'}
                        >
                          Not Started
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimatedElement>

          {/* Goals Grid */}
          <div className="max-w-6xl mx-auto min-h-[400px]">
            {isLoading ? null : filteredGoals.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGoals.map((goal, index) => (
                  <AnimatedElement key={goal._id} delay={index * 100}>
                    <Card className="bg-white border-0 shadow-lg rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group">
                      <CardContent className="p-6">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-heading font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                              {goal.title}
                            </h3>
                            <Badge variant="secondary" className="text-xs">
                              {goal.category}
                            </Badge>
                          </div>
                          <div className="bg-primary/10 rounded-full p-2">
                            <Target className="h-5 w-5 text-primary" />
                          </div>
                        </div>

                        {/* Progress */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-secondary/70">Progress</span>
                            <span className="text-sm font-semibold text-secondary">
                              {goal.progressPercentage || 0}%
                            </span>
                          </div>
                          <div className="w-full bg-secondary/10 rounded-full h-2">
                            <div 
                              className="bg-primary rounded-full h-2 transition-all duration-500"
                              style={{ width: `${goal.progressPercentage || 0}%` }}
                            />
                          </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm text-secondary/70">
                            <Calendar className="h-4 w-4" />
                            <span>
                              {goal.deadline 
                                ? format(new Date(goal.deadline), 'MMM dd, yyyy')
                                : 'No deadline'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {getStatusIcon(goal.status)}
                            <span className="text-sm text-secondary/70">{goal.status}</span>
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge className={getPriorityColor(goal.priority)}>
                              {goal.priority} Priority
                            </Badge>
                            <ChevronRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>

                        {/* Steps Description */}
                        {goal.stepsDescription && (
                          <div className="mt-4 pt-4 border-t border-secondary/10">
                            <p className="text-sm text-secondary/70 line-clamp-2">
                              {goal.stepsDescription}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </AnimatedElement>
                ))}
              </div>
            ) : (
              <AnimatedElement>
                <Card className="bg-white border-0 shadow-lg rounded-2xl">
                  <CardContent className="p-12 text-center">
                    <div className="bg-primary/10 rounded-full p-6 w-fit mx-auto mb-4">
                      <Target className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-secondary mb-2">
                      No Goals Found
                    </h3>
                    <p className="text-secondary/70 mb-6">
                      Try adjusting your filters or create a new goal to get started.
                    </p>
                    <Button 
                      onClick={() => {
                        setSelectedCategory('All');
                        setSelectedStatus('All');
                      }}
                      className="bg-primary hover:bg-primary/90 text-white font-semibold"
                    >
                      Clear Filters
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedElement>
            )}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/5 to-background">
        <div className="container mx-auto px-4">
          <AnimatedElement>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
                Goal Categories
              </h2>
              <p className="text-lg text-secondary/70">
                Organize your goals by category for better tracking and focus.
              </p>
            </div>
          </AnimatedElement>

          <div className="max-w-5xl mx-auto">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner />
              </div>
            ) : categories.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category, index) => (
                  <AnimatedElement key={category._id} delay={index * 100}>
                    <Card 
                      className="bg-white border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-[1.05] cursor-pointer"
                      onClick={() => {
                        setSelectedCategory(category.name || '');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <CardContent className="p-6 text-center">
                        <div 
                          className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                          style={{ backgroundColor: category.colorCode || '#DC2626' }}
                        >
                          <Target className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="font-heading font-bold text-secondary mb-2">
                          {category.name}
                        </h3>
                        <p className="text-sm text-secondary/70 line-clamp-2">
                          {category.description}
                        </p>
                      </CardContent>
                    </Card>
                  </AnimatedElement>
                ))}
              </div>
            ) : (
              <AnimatedElement>
                <Card className="bg-white border-0 shadow-lg rounded-2xl">
                  <CardContent className="p-12 text-center">
                    <p className="text-secondary/70">No categories available.</p>
                  </CardContent>
                </Card>
              </AnimatedElement>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .is-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
}
