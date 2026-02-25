import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';
import { Logo, LogoText } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-warm-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          {/* Brand Info */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-8">
              <Logo variant="light" className="w-10 h-10" />
              <LogoText variant="light" />
            </div>
            <p className="text-warm-white/50 text-sm leading-relaxed mb-8 max-w-xs">
              Redefining the modern man's wardrobe through precision engineering and minimalist aesthetic. Essential. Elevated.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-cobalt transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-cobalt transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-cobalt transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-8">Shop</h4>
            <ul className="space-y-4 text-sm text-warm-white/50">
              <li><Link to="/shop" className="hover:text-warm-white transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=Basic" className="hover:text-warm-white transition-colors">Basics</Link></li>
              <li><Link to="/shop?category=Drop Shoulder" className="hover:text-warm-white transition-colors">Drop Shoulder</Link></li>
              <li><Link to="/#lookbook" className="hover:text-warm-white transition-colors">Lookbook</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-8">Support</h4>
            <ul className="space-y-4 text-sm text-warm-white/50">
              <li><a href="#" className="hover:text-warm-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-warm-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-warm-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-warm-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-8">Join the Cartel</h4>
            <p className="text-warm-white/50 text-sm mb-6">Subscribe to receive early access to drops and exclusive content.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-warm-white/5 border-b border-warm-white/20 py-4 px-0 text-sm focus:outline-none focus:border-cobalt transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-cobalt hover:translate-x-1 transition-transform">
                <ArrowUpRight size={24} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-warm-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-warm-white/30 font-bold">
            © 2026 Cartel Apparel. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-warm-white/30 font-bold">
            <a href="#" className="hover:text-warm-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-warm-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
