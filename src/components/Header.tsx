import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Target } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-primary rounded-lg p-2">
              <Target className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-heading font-bold text-secondary">
              GeeGoals
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className="text-secondary hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              to="/goals" 
              className="text-secondary hover:text-primary transition-colors font-medium"
            >
              My Goals
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button 
              asChild
              className="bg-primary hover:bg-primary/90 text-white font-semibold"
            >
              <Link to="/goals">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
