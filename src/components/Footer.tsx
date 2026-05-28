import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-gray-100">

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Logo + tagline */}
          <div>
            <Link to="/" className="inline-flex mb-5 hover:opacity-80 transition-opacity">
              <img
                src="/images/GeeGoals-LO-FF Transparent.png"
                alt="GeeGoals"
                className="w-48 h-auto"
              />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering <span className="text-red-600">small</span> businesses and digital
              asset holders with lendable growth solutions.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-5">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Blogs', to: '/blog' },
                { label: 'Services', to: '/services' },
                { label: 'Financial Providers', to: '/financial-providers' },
                { label: 'Pricing', to: '/' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.to} className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-5">Legal</h4>
            <ul className="space-y-3">
              {['Terms', 'Privacy', 'Compliance', 'Security'].map(item => (
                <li key={item}>
                  <Link to="/" className="text-gray-500 hover:text-gray-900 transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Updated */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-5">Stay Updated</h4>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-gray-100 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-red-200"
              />
              <button
                type="submit"
                className="w-10 h-10 flex-shrink-0 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">© 2026 GeeGoals Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Twitter', 'LinkedIn', 'Discord'].map(social => (
              <a key={social} href="#" className="text-gray-400 hover:text-gray-700 transition-colors text-sm">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
