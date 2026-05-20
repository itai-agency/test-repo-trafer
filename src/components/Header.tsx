import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">

          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img
              src="/images/GeeGoals-LO-FF Transparent.png"
              alt="GeeGoals"
              className={`h-10 w-auto transition-all duration-300 ${
                scrolled ? '' : '[filter:brightness(0)_invert(1)]'
              }`}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-gray-700 hover:text-red-600' : 'text-white/90 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-gray-700 hover:text-red-600' : 'text-white/90 hover:text-white'
              }`}
            >
              About
            </Link>
            <Link
              to="/blog"
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-gray-700 hover:text-red-600' : 'text-white/90 hover:text-white'
              }`}
            >
              Blog
            </Link>
            <Link
              to="/goals"
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-gray-700 hover:text-red-600' : 'text-white/90 hover:text-white'
              }`}
            >
              My Goals
            </Link>
          </nav>

          <Link
            to="/goals"
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
              scrolled
                ? 'bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow-md'
                : 'bg-white text-gray-900 hover:bg-white/90'
            }`}
          >
            Get Started
          </Link>

        </div>
      </div>
    </header>
  );
}
