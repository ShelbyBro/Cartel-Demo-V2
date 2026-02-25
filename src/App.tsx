import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { motion, AnimatePresence } from 'motion/react';
import { Settings2, Zap } from 'lucide-react';
import { cn } from './lib/utils';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const [isGenZ, setIsGenZ] = useState(false);
  const [showPersonalization, setShowPersonalization] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className={cn("min-h-screen flex flex-col", isGenZ && "selection:bg-cobalt selection:text-warm-white")}>
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home isGenZ={isGenZ} />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>

        <Footer />

        {/* Personalization Toggle (Demo Feature) */}
        <div className="fixed bottom-6 right-6 z-[100]">
          <button 
            onClick={() => setShowPersonalization(!showPersonalization)}
            className="w-12 h-12 bg-charcoal text-warm-white rounded-full flex items-center justify-center shadow-2xl hover:bg-cobalt transition-all duration-300"
          >
            <Settings2 size={24} />
          </button>

          <AnimatePresence>
            {showPersonalization && (
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="absolute bottom-16 right-0 w-64 bg-white p-6 shadow-2xl border border-charcoal/5 rounded-2xl"
              >
                <h4 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Zap size={14} className="text-cobalt" />
                  Dynamic Personalization
                </h4>
                <div className="space-y-4">
                  <button 
                    onClick={() => setIsGenZ(false)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                      !isGenZ ? "bg-charcoal text-warm-white" : "bg-ui-gray text-charcoal/40 hover:text-charcoal"
                    )}
                  >
                    Standard View
                  </button>
                  <button 
                    onClick={() => setIsGenZ(true)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                      isGenZ ? "bg-cobalt text-warm-white" : "bg-ui-gray text-charcoal/40 hover:text-charcoal"
                    )}
                  >
                    Gen Z Enhanced View
                  </button>
                </div>
                <p className="mt-4 text-[10px] text-charcoal/40 leading-relaxed">
                  Toggling changes typography weight, accent colors, and hero layout for targeted engagement.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Router>
  );
}
