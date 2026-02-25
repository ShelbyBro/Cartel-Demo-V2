import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Ruler, Sparkles, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const AISizeAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState<{ size: string, confidence: number } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = () => {
    if (!height || !weight) return;
    
    setIsCalculating(true);
    
    // Mock AI Logic
    setTimeout(() => {
      const h = parseInt(height);
      const w = parseInt(weight);
      
      let size = 'M';
      if (h > 185 || w > 85) size = 'XL';
      else if (h > 175 || w > 75) size = 'L';
      else if (h < 165 || w < 60) size = 'S';
      
      setResult({ size, confidence: 85 + Math.floor(Math.random() * 10) });
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="mt-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-cobalt hover:opacity-80 transition-opacity"
      >
        <Sparkles size={16} />
        AI Size Advisor
      </button>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-6 bg-charcoal text-warm-white rounded-lg overflow-hidden"
        >
          {!result ? (
            <div className="space-y-4">
              <p className="text-xs text-warm-white/60 uppercase tracking-widest font-bold">
                Enter your details for a precision recommendation
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest mb-1">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full bg-warm-white/10 border border-warm-white/20 p-3 text-sm focus:outline-none focus:border-cobalt"
                    placeholder="180"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest mb-1">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-warm-white/10 border border-warm-white/20 p-3 text-sm focus:outline-none focus:border-cobalt"
                    placeholder="75"
                  />
                </div>
              </div>
              <button 
                onClick={handleCalculate}
                disabled={isCalculating}
                className="w-full bg-cobalt py-3 font-display font-bold uppercase tracking-widest text-sm hover:bg-cobalt/80 transition-all flex items-center justify-center gap-2"
              >
                {isCalculating ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-warm-white border-t-transparent rounded-full"
                  />
                ) : 'Calculate Fit'}
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <CheckCircle2 className="mx-auto text-cobalt mb-3" size={32} />
              <p className="text-xs uppercase tracking-widest text-warm-white/60 mb-1">Recommended Size</p>
              <h4 className="text-4xl font-display font-bold mb-2">{result.size}</h4>
              <p className="text-sm font-medium">
                True to Size ({result.confidence}% confidence)
              </p>
              <button 
                onClick={() => setResult(null)}
                className="mt-4 text-[10px] uppercase tracking-widest underline opacity-50 hover:opacity-100"
              >
                Recalculate
              </button>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
};
