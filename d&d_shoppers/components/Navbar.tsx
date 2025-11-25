import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Sun, Moon } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Sync state with DOM
    setIsDark(document.documentElement.classList.contains('dark'));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Stores', href: '#stores' },
    { name: 'Request Item', href: '#request' },
    { name: 'Why Us', href: '#why-us' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-aura-white/80 dark:bg-aura-black/80 backdrop-blur-md border-aura-silver/20 dark:border-aura-navy py-3'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 group cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="bg-aura-black dark:bg-aura-white p-2 rounded-lg group-hover:bg-aura-navy dark:group-hover:bg-aura-silver transition-colors">
              <ShoppingBag className="h-5 w-5 text-aura-white dark:text-aura-black" />
            </div>
            <span className="text-xl font-bold tracking-tight text-aura-black dark:text-aura-white">
              D&D <span className="text-aura-slate">Shoppers</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-aura-slate hover:text-aura-black dark:text-aura-silver dark:hover:text-aura-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-aura-slate hover:text-aura-black dark:text-aura-silver dark:hover:text-aura-white hover:bg-aura-silver/20 dark:hover:bg-aura-navy/50 transition-all"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href="#request"
              className="px-6 py-2.5 rounded-full bg-aura-black dark:bg-aura-white hover:bg-aura-navy dark:hover:bg-aura-silver text-aura-white dark:text-aura-black font-bold text-sm transition-all transform hover:scale-105 shadow-lg dark:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Start Shopping
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
             <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-aura-slate dark:text-aura-silver"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-aura-black dark:text-aura-white hover:text-aura-slate p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-aura-white/95 dark:bg-aura-navy/95 backdrop-blur-xl border-t border-aura-slate/20 absolute w-full shadow-2xl">
          <div className="px-4 pt-4 pb-8 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-4 rounded-md text-base font-medium text-aura-slate dark:text-aura-silver hover:text-aura-black dark:hover:text-aura-white hover:bg-aura-silver/20 dark:hover:bg-aura-black/50"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#request"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center px-5 py-3 rounded-xl bg-aura-black dark:bg-aura-white text-aura-white dark:text-aura-black font-bold text-base shadow-lg"
              >
                Start Shopping
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;