import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data';
import { cn } from '../lib/utils';

export const Home: React.FC<{ isGenZ?: boolean }> = ({ isGenZ = false }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const headlines = [
    { text: "Precision Fit. Everyday Power.", score: 92 },
    { text: "Essential. Elevated.", score: 88 },
    { text: "Cartel. Made to Move.", score: 95 }
  ];

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1920&q=80",
      title: headlines[0].text,
      subtitle: "The Signature Collection",
      cta: "Shop The Signature Tee"
    },
    {
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1920&q=80",
      title: "Heavyweight Comfort.",
      subtitle: "200gsm Premium Cotton",
      cta: "Explore Drop Shoulder Tees"
    },
    {
      image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1920&q=80",
      title: "Urban Essentials.",
      subtitle: "Designed for the Modern Man",
      cta: "View Lookbook"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn("overflow-hidden", isGenZ && "gen-z-mode")}>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-charcoal">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-charcoal/40 z-10" />
            <img 
              src={slides[currentSlide].image} 
              alt="Hero"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-20">
          <div className="max-w-4xl">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={`sub-${currentSlide}`}
              className="text-warm-white/80 font-display uppercase tracking-[0.4em] text-sm mb-6"
            >
              {slides[currentSlide].subtitle}
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              key={`title-${currentSlide}`}
              className={cn(
                "text-warm-white font-display font-bold leading-[0.85] mb-10",
                isGenZ ? "text-8xl md:text-[12vw] tracking-tighter uppercase" : "text-7xl md:text-[10vw] tracking-tight"
              )}
            >
              {slides[currentSlide].title}
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/shop" className={cn("btn-primary flex items-center justify-center gap-2", isGenZ && "bg-cobalt")}>
                {slides[currentSlide].cta}
                <ArrowRight size={20} />
              </Link>
              <Link to="/shop" className="btn-secondary !text-warm-white !border-warm-white hover:!bg-warm-white hover:!text-charcoal flex items-center justify-center">
                Explore Collection
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
          {slides.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={cn(
                "h-1 transition-all duration-500",
                currentSlide === i ? "w-12 bg-warm-white" : "w-6 bg-warm-white/30"
              )}
            />
          ))}
        </div>
      </section>

      {/* Why Cartel Strip */}
      <section className="py-12 bg-charcoal text-warm-white border-y border-warm-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 rounded-full border border-warm-white/20 flex items-center justify-center group-hover:bg-cobalt group-hover:border-cobalt transition-all duration-500">
              <Zap className="text-warm-white" size={24} />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-1">Premium 200gsm Cotton</h4>
              <p className="text-warm-white/50 text-xs">Heavyweight, durable, breathable.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 rounded-full border border-warm-white/20 flex items-center justify-center group-hover:bg-cobalt group-hover:border-cobalt transition-all duration-500">
              <ShieldCheck className="text-warm-white" size={24} />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-1">Precision Fit Engineering</h4>
              <p className="text-warm-white/50 text-xs">Tailored for the perfect silhouette.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 rounded-full border border-warm-white/20 flex items-center justify-center group-hover:bg-cobalt group-hover:border-cobalt transition-all duration-500">
              <Truck className="text-warm-white" size={24} />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-1">Fast Nationwide Delivery</h4>
              <p className="text-warm-white/50 text-xs">At your doorstep in 48-72 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="text-cobalt font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Curated Selection</p>
            <h2 className="text-4xl md:text-6xl font-bold">Signature Drops</h2>
          </div>
          <Link to="/shop" className="group flex items-center gap-2 font-display font-bold uppercase tracking-widest text-sm">
            View All
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {PRODUCTS.slice(0, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Lookbook Section */}
      <section id="lookbook" className="py-24 bg-graphite text-warm-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Lookbook 01</h2>
          <p className="text-warm-white/60 max-w-xl">A visual exploration of form and function. Urban landscapes meet precision tailoring.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 0.98 }}
              className="aspect-[3/4] overflow-hidden relative group cursor-pointer"
            >
              <img 
                src={`https://picsum.photos/seed/fashion-model-${i}/800/1200`} 
                alt="Lookbook"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="font-display font-bold uppercase tracking-widest text-sm">Shop the Look</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-16 uppercase tracking-widest">Trusted by the Cartel</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Alex R.", text: "The fit is actually perfect. Finally a brand that understands proportions.", rating: 5 },
              { name: "James L.", text: "Heavyweight cotton feels amazing. Doesn't lose shape after washing.", rating: 5 },
              { name: "Marcus T.", text: "Minimalist aesthetic done right. My go-to for basics now.", rating: 5 }
            ].map((review, i) => (
              <div key={i} className="p-8 border border-charcoal/5 bg-white shadow-sm">
                <div className="flex justify-center gap-1 mb-4 text-saffron">
                  {[...Array(review.rating)].map((_, i) => <Zap key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="italic text-charcoal/70 mb-6">"{review.text}"</p>
                <p className="font-display font-bold uppercase tracking-widest text-xs">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
