import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Image } from '@/components/ui/image';

const MAIN_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Financial Providers', to: '/financial-providers' },
];

const MORE_LINKS = [
  { label: 'Blog', to: '/blog' },
  { label: 'Events', to: '/events' },
];

export default function Header({ forceDark = false }: { forceDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const dark = scrolled || forceDark || menuOpen;

  const linkClass = dark
    ? 'text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg px-3 py-1.5'
    : 'text-white/90 hover:text-white hover:bg-white/15 rounded-lg px-3 py-1.5';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          dark
            ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
              <Image src="/images/GeeGoals-LO-FF Transparent.png" alt="GeeGoals" className={`h-7 md:h-10 w-auto transition-all duration-300 ${
                  dark ? '' : '[filter:brightness(0)_invert(1)]'
                }`} />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {MAIN_LINKS.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  className={`font-medium transition-colors duration-300 ${linkClass}`}
                >
                  {label}
                </Link>
              ))}

              {/* More dropdown */}
              <div className="relative group">
                <button
                  className={`flex items-center gap-1 font-medium transition-colors duration-300 ${linkClass}`}
                >
                  More
                  <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                </button>

                {/* Invisible bridge so dropdown doesn't close on mouse gap */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-40 pt-3 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-150 py-1.5 overflow-hidden">
                    {MORE_LINKS.map(({ label, to }) => (
                      <Link
                        key={to}
                        to={to}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:text-red-600 hover:bg-gray-50 transition-colors duration-150 font-medium"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            {/* Desktop CTA + Mobile hamburger */}
            <div className="flex items-center gap-3">
              <Link
                to="/services#consultation"
                className={`hidden md:inline-flex px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                  dark
                    ? 'bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow-md'
                    : 'bg-white text-gray-900 hover:bg-white/90'
                }`}
              >
                Book an Appointment
              </Link>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(o => !o)}
                aria-label="Toggle menu"
                className={`md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full transition-colors duration-300 ${
                  dark ? 'hover:bg-gray-100' : 'hover:bg-white/10'
                }`}
              >
                <span className={`block w-5 h-0.5 transition-all duration-300 ${dark ? 'bg-gray-800' : 'bg-white'} ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${dark ? 'bg-gray-800' : 'bg-white'} ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${dark ? 'bg-gray-800' : 'bg-white'} ${menuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-300 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex-1 flex flex-col justify-center px-8 pt-24 pb-12">
          <nav className="flex flex-col gap-2">
            {[...MAIN_LINKS, ...MORE_LINKS].map(({ label, to }, i) => (
              <Link
                key={to}
                to={to}
                className="text-2xl sm:text-3xl font-bold text-gray-900 hover:text-red-600 transition-colors duration-200 py-3 border-b border-gray-100"
                style={{
                  transitionDelay: menuOpen ? `${i * 60}ms` : '0ms',
                  transform: menuOpen ? 'translateX(0)' : 'translateX(-20px)',
                  opacity: menuOpen ? 1 : 0,
                  transition: `opacity 400ms ease ${i * 60}ms, transform 400ms ease ${i * 60}ms, color 200ms`,
                }}
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link
            to="/services#consultation"
            className="mt-10 w-full text-center bg-red-600 text-white px-6 py-4 rounded-full font-semibold text-lg hover:bg-red-700 transition-colors"
            style={{
              transitionDelay: menuOpen ? '300ms' : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(10px)',
              transition: `opacity 400ms ease 300ms, transform 400ms ease 300ms, background-color 200ms`,
            }}
          >
            Book an Appointment
          </Link>
        </div>

        <div className="px-8 pb-10 flex items-center gap-6">
          {['Twitter', 'LinkedIn', 'Discord'].map(s => (
            <a key={s} href="#" className="text-gray-400 hover:text-gray-700 transition-colors text-sm font-medium">
              {s}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
