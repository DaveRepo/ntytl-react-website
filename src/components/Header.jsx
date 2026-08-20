import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Search } from 'lucide-react';
import ntytlaLogo from "../assets/ntytla-logo.png";

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Events', path: '/events' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-header py-3' : 'bg-transparent py-5'
      }`}
    >
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="flex justify-between items-center">
    {/* Logo */}
    <Link to="/" className="flex items-center">
      <img
        src={ntytlaLogo}
        className="h-16 sm:h-16 md:h-18 lg:h-20 w-auto object-contain"
        alt="NTYTL Logo"
      />
    </Link>

    {/* Desktop Nav */}
    <nav className="hidden md:flex items-center gap-8">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`text-sm font-medium transition-colors hover:text-brand-orange ${
            location.pathname === link.path
              ? "text-brand-orange"
              : isScrolled
              ? "text-gray-700"
              : "text-white"
          }`}
        >
          {link.name}
        </Link>
      ))}

      <button
        onClick={() => setIsSearchOpen(!isSearchOpen)}
        className={`p-2 rounded-full transition-colors ${
          isScrolled
            ? "text-gray-700 hover:bg-gray-100"
            : "text-white hover:bg-white/10"
        }`}
        aria-label="Open search"
      >
        <Search size={20} />
      </button>

      <Link to="/contact" className="btn-orange text-sm py-2 px-5">
        Join Us
      </Link>
    </nav>

    {/* Mobile Menu Toggle */}
    <div className="md:hidden flex items-center gap-4">
      <button
        onClick={() => setIsSearchOpen(!isSearchOpen)}
        className={isScrolled ? "text-gray-700" : "text-white"}
        aria-label="Open search"
      >
        <Search size={20} />
      </button>

      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className={isScrolled ? "text-gray-700" : "text-white"}
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </div>
  </div>
</div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl p-4 border-t border-gray-100"
          >
            <div className="max-w-3xl mx-auto relative">
              <input
                type="text"
                placeholder="Search projects, events, news..."
                className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-lg focus:border-brand-orange outline-none transition-all"
                autoFocus
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-orange">
                <Search size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block text-lg font-medium ${
                    location.pathname === link.path ? 'text-brand-orange' : 'text-gray-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="btn-orange block text-center">
                Join Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
