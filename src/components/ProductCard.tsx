import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../data';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-ui-gray relative aspect-[4/5]">
        {/* Badge */}
        {product.isNew && (
          <span className="absolute top-4 left-4 z-10 bg-cobalt text-warm-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
            New Arrival
          </span>
        )}
        
        {/* Main Image */}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Hover Image */}
        <img 
          src={product.hoverImage} 
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button className="w-12 h-12 bg-warm-white rounded-full flex items-center justify-center text-charcoal hover:bg-cobalt hover:text-warm-white transition-all duration-300 translate-y-4 group-hover:translate-y-0">
            <ShoppingCart size={20} />
          </button>
          <button className="w-12 h-12 bg-warm-white rounded-full flex items-center justify-center text-charcoal hover:bg-cobalt hover:text-warm-white transition-all duration-300 translate-y-4 group-hover:translate-y-0 delay-75">
            <Eye size={20} />
          </button>
          <button className="w-12 h-12 bg-warm-white rounded-full flex items-center justify-center text-charcoal hover:bg-cobalt hover:text-warm-white transition-all duration-300 translate-y-4 group-hover:translate-y-0 delay-150">
            <Heart size={20} />
          </button>
        </div>
      </Link>

      <div className="mt-4 flex justify-between items-start">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-charcoal/50 font-bold mb-1">
            {product.category}
          </p>
          <h3 className="font-display font-medium text-lg group-hover:text-cobalt transition-colors">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="flex gap-1 mt-2">
            {product.colors.map((color, i) => (
              <div 
                key={i} 
                className="w-3 h-3 rounded-full border border-charcoal/10" 
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
        <p className="font-display font-bold text-lg">${product.price}</p>
      </div>
    </motion.div>
  );
};
