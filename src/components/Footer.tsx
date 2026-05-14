import { Link } from 'react-router-dom';
import { Target, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded-lg p-2">
                <Target className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-heading font-bold">GeeGoals</span>
            </div>
            <p className="text-white/80 text-sm">
              Your digital center for achieving personal and professional goals with confidence.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/goals" className="text-white/80 hover:text-white transition-colors text-sm">
                  My Goals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-white/80 text-sm">
                <Mail className="h-4 w-4" />
                <span>contact@geegoals.com</span>
              </li>
              <li className="flex items-center gap-2 text-white/80 text-sm">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © 2026 gee-goals.vercel.app. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
