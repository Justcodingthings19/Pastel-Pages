import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../store';
import { useToast } from './Toast';
import { 
  X, 
  ShoppingBag, 
  Heart, 
  Star, 
  Check, 
  AlertTriangle,
  Minus,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickView: React.FC<QuickViewProps> = ({ product, onClose }) => {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!product) return null;

  const isAlreadyInWishlist = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`Added ${quantity}x ${product.name} to your aesthetic basket!`, 'cart');
    onClose();
  };

  const handleWishlistClick = () => {
    toggleWishlist(product);
    if (isAlreadyInWishlist) {
      showToast(`Removed ${product.name} from your stars.`, 'info');
    } else {
      showToast(`Saved ${product.name} to your starry wishlist!`, 'wishlist');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Background Overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />

        {/* Modal Sheet */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: "spring", duration: 0.4 }}
          className="relative bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden z-10 border border-slate-100 dark:border-zinc-800"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-600 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors z-20 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            {/* Gallery Left panel */}
            <div className="space-y-4">
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-zinc-950 relative border border-slate-100 dark:border-zinc-800">
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-all"
                />
                
                {product.isBestSeller && (
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-display font-extrabold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                    🌟 Best Seller
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${activeImageIndex === idx ? 'border-primary ring-2 ring-primary/20' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Right panel */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex gap-2 mb-1.5 flex-wrap">
                  <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/40 text-primary-dark dark:text-primary font-display font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {product.category}
                  </span>
                  <span className="text-[10px] bg-pink-50 dark:bg-pink-950/40 text-secondary dark:text-pink-300 font-display font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {product.subcategory}
                  </span>
                </div>

                <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-zinc-100 tracking-tight leading-snug">
                  {product.name}
                </h2>

                {product.tagline && (
                  <p className="text-sm font-sans italic text-slate-500 dark:text-zinc-400 mt-1">
                    "{product.tagline}"
                  </p>
                )}

                {/* Rating score */}
                <div className="flex items-center gap-1.5 mt-3 mb-4">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star 
                        key={idx} 
                        className={`w-4 h-4 ${idx < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-zinc-800'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-zinc-300">
                    {product.rating}
                  </span>
                  <span className="text-slate-300 dark:text-zinc-700">|</span>
                  <span className="text-xs text-slate-400 dark:text-zinc-400 hover:underline">
                    {product.reviewCount} customer reviews
                  </span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-display font-extrabold text-3xl text-primary-dark dark:text-primary">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm line-through text-slate-400 dark:text-zinc-500 font-sans">
                      ₹{product.originalPrice}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="text-xs text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">
                      ({Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% Off)
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-zinc-300 font-sans leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Stock tracker */}
                <div className="flex items-center gap-2 mb-6 text-xs">
                  {product.stock > 0 ? (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full">
                      <Check className="w-3.5 h-3.5" /> In Stock ({product.stock} units left)
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-rose-500 bg-rose-50 dark:bg-rose-950/20 px-2.5 py-1 rounded-full">
                      <AlertTriangle className="w-3.5 h-3.5" /> Out of stock
                    </span>
                  )}
                </div>
              </div>

              {/* Action row bottom */}
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-zinc-800">
                {product.stock > 0 && (
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-slate-500 dark:text-zinc-400">Qty:</span>
                    <div className="flex items-center border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 rounded-xl overflow-hidden p-1">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors text-slate-500 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-display font-bold w-10 text-center text-slate-800 dark:text-zinc-100 text-sm">
                        {quantity}
                      </span>
                      <button 
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors text-slate-500 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    disabled={product.stock <= 0}
                    onClick={handleAddToCart}
                    className="flex-1 bg-primary hover:bg-primary-dark text-white font-display font-semibold transition-all py-3 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Basket
                  </button>
                  <button
                    onClick={handleWishlistClick}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${isAlreadyInWishlist ? 'bg-red-50 dark:bg-rose-950/20 border-red-200 dark:border-red-950 text-red-500' : 'border-slate-200 dark:border-zinc-800 hover:bg-slate-100/50 hover:text-red-500 dark:text-zinc-400 dark:hover:bg-zinc-800 text-slate-400'}`}
                    aria-label="Wishlist toggle"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
