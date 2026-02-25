import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Filter, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data';
import { cn } from '../lib/utils';

export const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'All');
  const [activeSize, setActiveSize] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    if (activeSize !== 'All') {
      result = result.filter(p => p.sizes.includes(activeSize));
    }

    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, activeSize, sortBy]);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="mb-12">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 uppercase tracking-tighter">Shop All</h1>
        <p className="text-charcoal/50 uppercase tracking-[0.3em] text-xs font-bold">
          {filteredProducts.length} Products Found
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-y border-charcoal/10 py-6 sticky top-20 bg-warm-white/90 backdrop-blur-md z-40">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 font-display font-bold uppercase tracking-widest text-xs hover:text-cobalt transition-colors"
          >
            <Filter size={16} />
            Filters
          </button>
          
          <div className="hidden md:flex items-center gap-6">
            {['All', 'Basic', 'Drop Shoulder'].map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "text-xs uppercase tracking-widest font-bold transition-all relative py-2",
                  activeCategory === cat ? "text-cobalt" : "text-charcoal/40 hover:text-charcoal"
                )}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="cat-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-cobalt" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 w-full md:w-auto justify-between">
          <div className="flex items-center gap-4">
            <LayoutGrid size={18} className="text-cobalt" />
            <List size={18} className="text-charcoal/20" />
          </div>
          
          <div className="relative group">
            <button className="flex items-center gap-2 font-display font-bold uppercase tracking-widest text-xs">
              Sort: {sortBy}
              <ChevronDown size={14} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-charcoal text-warm-white opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              {['Featured', 'Price: Low to High', 'Price: High to Low'].map((option) => (
                <button 
                  key={option}
                  onClick={() => setSortBy(option)}
                  className="w-full text-left px-4 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-cobalt transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Drawer */}
      <motion.div 
        animate={{ height: isFilterOpen ? 'auto' : 0, opacity: isFilterOpen ? 1 : 0 }}
        className="overflow-hidden mb-12"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-8 border-b border-charcoal/10">
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-6">Size</h4>
            <div className="flex flex-wrap gap-2">
              {['All', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button 
                  key={size}
                  onClick={() => setActiveSize(size)}
                  className={cn(
                    "w-10 h-10 border flex items-center justify-center text-xs font-bold transition-all",
                    activeSize === size ? "bg-charcoal text-warm-white border-charcoal" : "border-charcoal/10 hover:border-charcoal"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-6">Color</h4>
            <div className="flex flex-wrap gap-3">
              {['#121212', '#FFFFFF', '#4A4A4A', '#2E5BFF'].map((color) => (
                <button 
                  key={color}
                  className="w-8 h-8 rounded-full border border-charcoal/10 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-6">Fit</h4>
            <div className="space-y-3">
              {['Regular', 'Oversized', 'Slim'].map((fit) => (
                <label key={fit} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-4 h-4 border border-charcoal/20 group-hover:border-cobalt transition-colors" />
                  <span className="text-xs uppercase tracking-widest font-bold text-charcoal/60 group-hover:text-charcoal">{fit}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-6">Price Range</h4>
            <input type="range" className="w-full accent-cobalt" />
            <div className="flex justify-between mt-2 text-[10px] font-bold uppercase tracking-widest text-charcoal/40">
              <span>$0</span>
              <span>$100+</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
