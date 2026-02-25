import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, User, Search, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Logo, LogoText } from './Logo';
import { cn } from '../lib/utils';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Basics', path: '/shop?category=Basic' },
    { name: 'Drop Shoulder', path: '/shop?category=Drop Shoulder' },
    { name: 'Lookbook', path: '/#lookbook' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500",
        isScrolled ? "glass-nav py-3" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <Logo 
            variant={isScrolled ? 'dark' : 'light'} 
            className="w-10 h-10 group-hover:rotate-12 transition-transform duration-500" 
          />
          <LogoText 
            variant={isScrolled ? 'dark' : 'light'} 
            className="hidden md:block" 
          />
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.path}
              className={cn(
                "font-display text-sm uppercase tracking-widest transition-colors hover:text-cobalt",
                isScrolled 
                  ? (location.pathname === link.path ? "text-cobalt" : "text-charcoal")
                  : "text-warm-white hover:text-cobalt"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className={cn(
          "flex items-center gap-6",
          isScrolled ? "text-charcoal" : "text-warm-white"
        )}>
          <button className="hover:text-cobalt transition-colors">
            <Search size={20} />
          </button>
          <button className="hover:text-cobalt transition-colors hidden sm:block">
            <User size={20} />
          </button>
          <button className="relative hover:text-cobalt transition-colors">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-cobalt text-warm-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </button>
          <button 
            className="md:hidden hover:text-cobalt transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-charcoal z-[60] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-warm-white/10">
              <div className="flex items-center gap-3">
                <Logo variant="light" className="w-10 h-10" />
                <LogoText variant="light" />
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-warm-white hover:text-cobalt"
              >
                <X size={32} />
              </button>
            </div>
            
            <div className="flex-1 flex flex-col justify-center px-10 gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link 
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-display font-bold text-warm-white uppercase tracking-tighter flex items-center justify-between group"
                  >
                    {link.name}
                    <ChevronRight className="group-hover:translate-x-2 transition-transform text-cobalt" size={32} />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="p-10 border-t border-warm-white/10 flex justify-between text-warm-white/50 text-sm uppercase tracking-widest">
              <span>Instagram</span>
              <span>Twitter</span>
              <span>Facebook</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
