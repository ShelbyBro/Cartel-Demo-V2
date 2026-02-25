import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Share2, Shield, RefreshCw, Truck, ChevronRight, ChevronLeft } from 'lucide-react';
import { PRODUCTS } from '../data';
import { AISizeAdvisor } from '../components/AISizeAdvisor';
import { ProductCard } from '../components/ProductCard';
import { cn } from '../lib/utils';

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) return <div className="pt-40 text-center">Product not found</div>;

  const images = [product.image, product.hoverImage, 'https://picsum.photos/seed/detail1/800/1000', 'https://picsum.photos/seed/detail2/800/1000'];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mb-12">
          <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-charcoal transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <span className="text-charcoal">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] bg-ui-gray overflow-hidden group">
              <motion.img 
                key={currentImageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={images[currentImageIndex]} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              <button 
                onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-warm-white/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-warm-white/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight size={24} />
              </button>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={cn(
                    "aspect-[4/5] bg-ui-gray overflow-hidden border-2 transition-all",
                    currentImageIndex === i ? "border-cobalt" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <p className="text-cobalt font-bold uppercase tracking-[0.3em] text-[10px] mb-2">
                {product.category}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tight">
                {product.name}
              </h1>
              <p className="text-2xl font-display font-bold mb-6">${product.price}</p>
              
              <p className="text-charcoal/60 text-sm leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Color Selector */}
              <div className="mb-8">
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Color: Midnight Black</h4>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button 
                      key={i}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all",
                        selectedColor === color ? "border-cobalt p-0.5" : "border-transparent"
                      )}
                    >
                      <div className="w-full h-full rounded-full border border-charcoal/10" style={{ backgroundColor: color }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold">Select Size</h4>
                  <button className="text-[10px] uppercase tracking-widest font-bold underline opacity-50 hover:opacity-100">Size Guide</button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((size) => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "h-12 border flex items-center justify-center text-xs font-bold transition-all",
                        selectedSize === size ? "bg-charcoal text-warm-white border-charcoal" : "border-charcoal/10 hover:border-charcoal"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                
                <AISizeAdvisor />
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-12">
                <button className="btn-primary w-full flex items-center justify-center gap-3">
                  <ShoppingBag size={20} />
                  Add to Cart
                </button>
                <div className="flex gap-4">
                  <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
                    <Heart size={18} />
                    Wishlist
                  </button>
                  <button className="btn-secondary w-16 flex items-center justify-center">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-6 border-t border-charcoal/10 pt-8">
                <div className="flex items-start gap-4">
                  <Truck className="text-cobalt mt-1" size={20} />
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest mb-1">Free Shipping</h5>
                    <p className="text-[10px] text-charcoal/50">On all orders over $100. Delivered in 3-5 days.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <RefreshCw className="text-cobalt mt-1" size={20} />
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest mb-1">Easy Returns</h5>
                    <p className="text-[10px] text-charcoal/50">30-day no-questions-asked return policy.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Shield className="text-cobalt mt-1" size={20} />
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest mb-1">Secure Checkout</h5>
                    <p className="text-[10px] text-charcoal/50">SSL encrypted payment processing.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended */}
        <div className="mt-32">
          <h2 className="text-3xl font-bold mb-12 uppercase tracking-widest">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.filter(p => p.id !== id).slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
