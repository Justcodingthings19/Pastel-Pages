import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsData } from '../data/products';
import { useStore } from '../store';
import { useToast } from '../components/Toast';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Truck, 
  Check, 
  ChevronRight,
  ShieldCheck,
  Plus,
  Play,
  HelpCircle,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  MessageCircle,
  ThumbsUp,
  Image as ImageIcon,
  AlertCircle,
  RefreshCw,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist, addRecentlyViewed } = useStore();
  const { showToast } = useToast();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null);
  
  // Interactive Zoom states
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Video state
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Q&A active state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Custom user Q&A state
  const [userQuestion, setUserQuestion] = useState("");
  const [submittedQuestions, setSubmittedQuestions] = useState<string[]>([]);

  // User Review writing states
  const [userReviewText, setUserReviewText] = useState("");
  const [userReviewRating, setUserReviewRating] = useState(5);
  const [userReviewName, setUserReviewName] = useState("");

  // Retrieve current product
  const product = useMemo(() => {
    return productsData.find(p => p.id === id) || productsData[0];
  }, [id]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      setActiveImageIndex(0);
      setQuantity(1);
      setDeliveryStatus(null);
      setPincode("");
      window.scrollTo(0, 0);
    }
  }, [product, addRecentlyViewed]);

  const isAlreadyInWishlist = wishlist.some((item) => item.id === product.id);

  // Frequently Bought Together configuration
  const bundleProduct = useMemo(() => {
    // Pick another product from same category statically/consistently
    const otherInCat = productsData.find(p => p.id !== product.id && p.category === product.category);
    return otherInCat || productsData.find(p => p.id !== product.id) || productsData[1];
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`Added ${quantity}x ${product.name} to your basket!`, 'cart');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleBundleAddToCart = () => {
    addToCart(product, 1);
    addToCart(bundleProduct, 1);
    showToast(`Combo set added with promo discount! 🌸`, 'success');
  };

  const handleZoomMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const checkDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length < 6) {
      showToast("Please specify a valid 6-digit pin code.", "error");
      return;
    }
    setDeliveryStatus(`📍 Arriving via Pastel Air Express by tomorrow evening! Free Delivery under code ${pincode}.`);
  };

  // Mock static review gallery unboxing images
  const unboxingImages = [
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=200",
    "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=200"
  ];

  // Dynamic list of reviews
  const [localReviews, setLocalReviews] = useState([
    {
      id: "rev-1",
      userName: "Samantha Roy",
      rating: 5,
      date: "June 03, 2026",
      comment: "I am absolutely obsessed with the packaging! The material is tactile, soft, and feels premium. Under natural daylight, the colors are exactly what I expected. Will definitely order the subscription box too! 🌸",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      likes: 24,
      verified: true
    },
    {
      id: "rev-2",
      userName: "Arjun Mehta",
      rating: 4,
      date: "May 28, 2026",
      comment: "Highly efficient courier service. Delivered securely. The aesthetic quality of the brand name and details makes this look magnificent on my modern bookshelf setting.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      likes: 12,
      verified: true
    },
    {
      id: "rev-3",
      userName: "Priyakshi Sharma",
      rating: 5,
      date: "June 01, 2026",
      comment: "Extremely cute! Such a wonderful addition to my studying routine. If you are on the fence, get it now before the stock runs out. Love it!",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      likes: 9,
      verified: true
    }
  ]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReviewText.trim() || !userReviewName.trim()) {
      showToast("Please write a name and comment first.", "error");
      return;
    }
    const newRev = {
      id: `rev-user-${Date.now()}`,
      userName: userReviewName,
      rating: userReviewRating,
      date: "Today",
      comment: userReviewText,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
      likes: 0,
      verified: true
    };
    setLocalReviews([newRev, ...localReviews]);
    setUserReviewText("");
    setUserReviewName("");
    showToast("Thank you! Your verified review has been journaled. ✨", "success");
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;
    setSubmittedQuestions([userQuestion, ...submittedQuestions]);
    setUserQuestion("");
    showToast("Question posted! Our bookkeepers will respond shortly.", "success");
  };

  // Frequently Asked Questions database
  const faqData = [
    {
      q: "Does this product come with premium gift wrapping?",
      a: "Yes! Every single item purchased from Pastel Pages is nestled inside our signature pastel tissue wrap with a custom dried lavender stalk and wax-sealed card."
    },
    {
      q: "Are the inks and paper materials eco-friendly?",
      a: "Absolutely. All papers are Acid-Free recycled cotton fiber. Inks are organic soy-based pigmets that are skin-safe and fully biodegradable."
    },
    {
      q: "What is your refund procedure?",
      a: "We offer a fully hassle-free 10-day return policy. Simply initiate the return in your profile panel, and a certified courier representative will pick it up at no cost to you."
    }
  ];

  // Related products
  const relatedProducts = useMemo(() => {
    return productsData.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  }, [product]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 min-h-screen">
      
      {/* Detail Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side Gallery */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Main Visual Frame with Zoom Viewer */}
          <div 
            ref={imageContainerRef}
            onMouseMove={handleZoomMouseMove}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => {
              setIsZoomed(false);
              setZoomPos({ x: 0, y: 0 });
            }}
            className="aspect-square w-full rounded-[32px] overflow-hidden bg-[#F5F1E9]/50 dark:bg-zinc-950 relative border border-editorial-border dark:border-zinc-800 shadow-sm cursor-crosshair"
          >
            {/* Visual Badge Overlay */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
              {product.isBestSeller && (
                <span className="text-[10px] bg-[#A78BFA] text-white font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  ★ Best Seller
                </span>
              )}
              {product.isNewArrival && (
                <span className="text-[10px] bg-[#F9A8D4] text-white font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  ✨ New Arrival
                </span>
              )}
              {product.isTrending && (
                <span className="text-[10px] bg-[#7DD3FC] text-[#1E3A8A] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  ⚡ Trending
                </span>
              )}
              {product.isLimitedEdition && (
                <span className="text-[10px] bg-amber-400 text-amber-950 font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  💎 Limited Edition
                </span>
              )}
            </div>

            {/* Main Interactive Zoomable image */}
            <img 
              src={product.images[activeImageIndex]} 
              alt={product.name} 
              className={`w-full h-full object-cover transition-transform duration-100`}
              style={{
                transform: isZoomed ? 'scale(2.2)' : 'scale(1)',
                transformOrigin: isZoomed ? `${zoomPos.x}% ${zoomPos.y}%` : 'center center'
              }}
            />

            {/* Zoom helper label */}
            <div className="absolute bottom-4 right-4 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-sans font-medium text-[#2D2D2D] pointer-events-none">
              🔍 Hover image to magnify
            </div>
          </div>

          {/* Thumbnail Carousel controls */}
          <div className="relative flex items-center">
            
            <button 
              onClick={() => setActiveImageIndex(prev => prev > 0 ? prev - 1 : product.images.length - 1)}
              className="absolute left-0 z-10 p-2 rounded-full bg-white/90 dark:bg-zinc-900 shadow-md border border-editorial-border dark:border-zinc-800 hover:scale-105 active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-4 h-4 text-slate-700 dark:text-zinc-300" />
            </button>

            <div className="flex-1 overflow-x-auto no-scrollbar py-2 px-8 flex justify-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 rounded-2xl overflow-hidden border-2 cursor-pointer transition-all flex-shrink-0 ${activeImageIndex === idx ? 'border-[#A78BFA] ring-2 ring-[#A78BFA]/20 scale-105 shadow-md' : 'border-transparent opacity-80 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <button 
              onClick={() => setActiveImageIndex(prev => prev < product.images.length - 1 ? prev + 1 : 0)}
              className="absolute right-0 z-10 p-2 rounded-full bg-white/90 dark:bg-zinc-900 shadow-md border border-editorial-border dark:border-zinc-800 hover:scale-105 active:scale-95 transition-transform"
            >
              <ChevronRightIcon className="w-4 h-4 text-slate-700 dark:text-zinc-300" />
            </button>
          </div>

          {/* Interactive Video Playback Placeholder */}
          <div className="border border-editorial-border dark:border-zinc-800 rounded-3xl p-5 bg-white dark:bg-zinc-900 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3.5">
              <div 
                onClick={() => setIsVideoPlaying(true)}
                className="w-12 h-12 rounded-full bg-[#A78BFA]/10 whitespace-nowrap cursor-pointer text-[#A78BFA] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-md border border-[#A78BFA]/20"
              >
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-[#2D2D2D] dark:text-zinc-100 text-sm">Visual Unboxing Video</h4>
                <p className="text-xs text-slate-400 dark:text-zinc-400">Watch the textured paper, ink flow & physical dimensions (45s)</p>
              </div>
            </div>
            <span className="text-[10px] uppercase font-display bg-[#F5F1E9] dark:bg-zinc-850 px-2.5 py-1.5 rounded-full font-bold text-slate-500">
              HD Video
            </span>
          </div>

          {/* Film playing screen state */}
          <AnimatePresence>
            {isVideoPlaying && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
              >
                <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden relative shadow-2xl flex flex-col justify-between">
                  <button 
                    onClick={() => setIsVideoPlaying(false)}
                    className="absolute top-4 right-4 p-2 bg-black/60 rounded-full hover:bg-black text-white hover:scale-105 active:scale-95 transition-transform"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="aspect-video w-full flex flex-col items-center justify-center relative bg-gradient-to-br from-purple-950/45 to-zinc-950 p-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#A78BFA] text-white flex items-center justify-center animate-bounce">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                    <div>
                      <h3 className="text-white text-xl font-display font-medium">Boutique Cinematic Film</h3>
                      <p className="text-zinc-400 text-xs">Simulated live-feed presentation of {product.name}</p>
                    </div>

                    {/* Animated volume visualizer */}
                    <div className="flex gap-1.5 items-end h-8 pt-4">
                      <span className="w-1 bg-[#A78BFA] h-4 rounded animate-pulse" />
                      <span className="w-1 bg-[#A78BFA] h-7 rounded animate-pulse-slow" />
                      <span className="w-1 bg-pink-400 h-5 rounded animate-pulse" />
                      <span className="w-1 bg-[#A78BFA] h-8 rounded animate-pulse-slow" />
                    </div>
                  </div>

                  <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
                    <span>⏳ Playback active: loop (0:45)</span>
                    <button 
                      onClick={() => setIsVideoPlaying(false)}
                      className="text-pink-400 font-semibold text-xs hover:underline"
                    >
                      Close Player
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Right Side Specs & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            
            {/* Category Breadcrumbs with Brand Name */}
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-sans font-semibold uppercase tracking-wider">
              <span>Home</span> <ChevronRight className="w-3 h-3" />
              <span>{product.category}</span> <ChevronRight className="w-3 h-3" />
              <span className="text-[#A78BFA] font-bold">{product.subcategory}</span>
              {product.brand && (
                <>
                  <span className="text-slate-200">|</span>
                  <span className="text-slate-500 font-medium">By {product.brand}</span>
                </>
              )}
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4.5xl leading-tight text-[#2D2D2D] dark:text-zinc-100">
              {product.name}
            </h1>

            {product.tagline && (
              <p className="font-sans text-[#A78BFA] dark:text-zinc-400 italic text-sm border-l-2 border-[#A78BFA]/30 pl-3">
                "{product.tagline}"
              </p>
            )}

            {/* Ratings Breakdown summary */}
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star 
                    key={idx} 
                    className={`w-4 h-4 ${idx < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="font-bold text-slate-700 dark:text-zinc-300">{product.rating} / 5</span>
              <span>•</span>
              <span className="underline cursor-pointer hover:text-[#A78BFA]">{product.reviewCount} Verified Reviews</span>
              <span>•</span>
              <span className={`font-semibold ${product.stock > 0 ? 'text-emerald-500' : 'text-red-400'}`}>
                {product.stock > 0 ? `${product.stock} left in library storage` : 'Out of Stock'}
              </span>
            </div>

            {/* Price section */}
            <div className="bg-[#F5F1E9]/50 dark:bg-zinc-950 p-4 rounded-3xl border border-editorial-border dark:border-zinc-800/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-sans font-bold tracking-wider">Boutique Price</span>
                <div className="flex items-baseline gap-3">
                  <span className="font-display font-black text-3.5xl text-[#2D2D2D] dark:text-zinc-100">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base line-through text-slate-400">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              {product.originalPrice && (
                <span className="text-xs text-emerald-500 font-bold bg-emerald-50 dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-950 px-3.5 py-2 rounded-xl flex items-center gap-1">
                  💡 Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed pt-2">
              {product.description}
            </p>

            {/* List of features */}
            {product.features && (
              <div className="space-y-2">
                <span className="text-xs uppercase font-sans font-bold text-slate-700 dark:text-zinc-300 tracking-wider">Key Aesthetics</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 bg-white/70 dark:bg-zinc-900 p-2 rounded-xl border border-editorial-border/40">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Delivery Shipping Input Forms */}
            <form onSubmit={checkDelivery} className="border-t border-b border-editorial-border dark:border-zinc-800 py-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-display font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-[#A78BFA]" /> Verify Shipping Speed
              </div>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit Pincode (e.g. 500081)"
                  className="flex-1 bg-[#F5F1E9] dark:bg-zinc-950 border border-editorial-border dark:border-zinc-800 px-3.5 py-2.5 rounded-xl text-xs outline-none focus:ring-1 focus:ring-[#A78BFA] transition-all"
                />
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white dark:bg-zinc-800 font-display text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Verify Speed
                </button>
              </div>
              {deliveryStatus ? (
                <p className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-zinc-900 border border-emerald-100 dark:border-emerald-950 p-2.5 rounded-xl flex items-center gap-1.5 leading-relaxed">
                  <Truck className="w-4 h-4 flex-shrink-0" /> {deliveryStatus}
                </p>
              ) : (
                <div className="text-[10px] text-slate-400 font-sans">
                  🚚 Free express delivery for orders above ₹999 on standard pin codes.
                </div>
              )}
            </form>
          </div>

          {/* Action Row */}
          <div className="space-y-4">
            
            {/* Quantity Selector */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-sans font-bold text-slate-600">Quantity</span>
              <div className="flex items-center border border-editorial-border dark:border-zinc-800 rounded-xl overflow-hidden bg-white">
                <button 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="px-3 py-1.5 hover:bg-slate-50 text-slate-500 font-bold transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-1 text-xs text-slate-800 font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="px-3 py-1.5 hover:bg-slate-50 text-slate-500 font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 bg-[#A78BFA] hover:bg-[#8B5CF6] text-white font-display font-semibold transition-all py-3.5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-500/10"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Basket
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-display font-semibold transition-all py-3.5 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                🚀 Buy Now
              </button>
              
              <button
                onClick={() => {
                  toggleWishlist(product);
                  if (isAlreadyInWishlist) {
                    showToast("Removed from stars.", "info");
                  } else {
                    showToast("Saved to starry wishlist!", "wishlist");
                  }
                }}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${isAlreadyInWishlist ? 'bg-red-50 text-red-500 border-red-200' : 'border-slate-200 hover:bg-slate-50 text-slate-400'}`}
              >
                <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>

            {/* Quality Cards & Return Policies */}
            <div className="grid grid-cols-2 gap-3.5 pt-2 border-t border-editorial-border/60">
              <div className="flex items-center gap-2 text-[10px] text-slate-500 bg-[#F5F1E9]/30 p-2 rounded-xl border border-editorial-border/40">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>100% Certified Original (By {product.brand || 'Boutique'})</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 bg-[#F5F1E9]/30 p-2 rounded-xl border border-editorial-border/40">
                <RefreshCw className="w-4 h-4 text-[#A78BFA] flex-shrink-0" />
                <span>Hassle-Free 10-Day Returns</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* FREQUENTLY BOUGHT TOGETHER BUNDLE */}
      <section className="bg-[#FFFDF8] dark:bg-zinc-950 rounded-3xl p-6 sm:p-8 border border-editorial-border dark:border-zinc-800 shadow-sm">
        <h3 className="font-display font-extrabold text-[#2D2D2D] dark:text-zinc-100 text-lg mb-6 flex items-center gap-2">
          🌸 Frequently Bought Together <span className="text-[10px] bg-pink-100 text-pink-700 font-display px-2.5 py-1 rounded-full font-bold">Save 10% on Combo Pack</span>
        </h3>
        
        <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
            {/* Main Item */}
            <div className="flex items-center gap-3 bg-[#F5F1E9]/50 dark:bg-zinc-900 p-3 rounded-2xl border border-editorial-border/50">
              <img src={product.images[0]} alt="" className="w-14 h-14 object-cover rounded-xl" />
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-zinc-200 truncate max-w-[140px] text-xs font-sans">{product.name}</h4>
                <p className="text-xs text-[#A78BFA] font-display font-medium">₹{product.price}</p>
              </div>
            </div>

            <Plus className="w-5 h-5 text-slate-400" />

            {/* Secondary Bundle Item */}
            <div className="flex items-center gap-3 bg-[#F5F1E9]/50 dark:bg-zinc-900 p-3 rounded-2xl border border-editorial-border/50">
              <img src={bundleProduct.images[0]} alt="" className="w-14 h-14 object-cover rounded-xl" />
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-zinc-200 truncate max-w-[140px] text-xs font-sans">{bundleProduct.name}</h4>
                <p className="text-xs text-[#A78BFA] font-display font-medium">₹{bundleProduct.price}</p>
              </div>
            </div>
          </div>

          {/* Pricing set box */}
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <div className="text-right">
              <span className="text-xs text-slate-400 block font-sans">Special Price Set</span>
              <span className="font-display font-black text-2xl text-slate-800 dark:text-zinc-100">₹{Math.round((product.price + bundleProduct.price) * 0.9)}</span>
              <span className="text-[10px] text-emerald-500 font-bold block">(Combo Save ₹{Math.round((product.price + bundleProduct.price) * 0.1)})</span>
            </div>
            
            <button
              onClick={handleBundleAddToCart}
              className="px-6 py-3 bg-[#F9A8D4] hover:bg-[#F472B6] text-white font-display text-xs font-semibold rounded-xl cursor-pointer shadow-sm shadow-pink-400/20"
            >
              Add Combo Set
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS SEGMENT */}
      <section className="space-y-8">
        <div className="border-b border-editorial-border dark:border-zinc-800 pb-5">
          <h3 className="font-display font-extrabold text-2xl text-slate-800 dark:text-zinc-100">
            Customer Journal & Unboxings ({localReviews.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Reviews Scoreboard / Snapshot Gallery Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFDF8] dark:bg-zinc-900 rounded-3xl p-6 border border-editorial-border dark:border-zinc-800 text-center space-y-3">
              <h4 className="font-display font-black text-5xl text-[#A78BFA]">{product.rating}</h4>
              <div className="flex justify-center text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star 
                    key={idx} 
                    className={`w-5 h-5 ${idx < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-xs text-slate-400 font-sans block">98% of readers recommend this curation</span>
            </div>

            {/* Aesthetic User Unboxing Photo Gallery */}
            <div className="space-y-2">
              <span className="text-xs uppercase font-sans font-bold text-slate-700 dark:text-zinc-300 tracking-wider flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5 text-pink-400" /> Customer Unboxing Gallery
              </span>
              <div className="grid grid-cols-5 gap-2">
                {unboxingImages.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden border border-editorial-border bg-slate-100">
                    <img src={img} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform" />
                  </div>
                ))}
              </div>
            </div>

            {/* Form to submit a verified journal entry */}
            <form onSubmit={handleAddReview} className="p-5 border border-editorial-border dark:border-zinc-800 bg-[#F5F1E9]/30 rounded-3xl space-y-3">
              <h4 className="text-xs uppercase font-sans font-bold text-slate-700 tracking-wider">Write Verified Review</h4>
              <input
                type="text"
                placeholder="Your Name (e.g., Harini Roy)"
                value={userReviewName}
                onChange={(e) => setUserReviewName(e.target.value)}
                className="w-full p-2.5 bg-white border border-editorial-border text-xs rounded-xl"
              />
              <textarea
                rows={3}
                placeholder="Share your paper quality or content experience with readers..."
                value={userReviewText}
                onChange={(e) => setUserReviewText(e.target.value)}
                className="w-full p-2.5 bg-white border border-editorial-border text-xs rounded-xl"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-500">Stars:</span>
                  <div className="flex text-amber-400 cursor-pointer">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        onClick={() => setUserReviewRating(s)}
                        className={`w-4 h-4 ${s <= userReviewRating ? 'fill-current' : 'text-slate-200'}`} 
                      />
                    ))}
                  </div>
                </div>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg"
                >
                  Post Review
                </button>
              </div>
            </form>
          </div>

          {/* Individual Reviews list right */}
          <div className="lg:col-span-7 space-y-4">
            {localReviews.map((rev) => (
              <div key={rev.id} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-editorial-border dark:border-zinc-800 space-y-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <img src={rev.avatar} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-[#A78BFA]/20" />
                    <div>
                      <h4 className="font-sans font-bold text-slate-800 dark:text-zinc-100 text-xs leading-none flex items-center gap-1.5">
                        {rev.userName} 
                        {rev.verified && <span className="text-[8px] tracking-wider text-emerald-500 font-bold uppercase bg-emerald-50 px-1 rounded">✓ Verified</span>}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-sans">{rev.date}</span>
                    </div>
                  </div>
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`w-3.5 h-3.5 ${idx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-zinc-300 font-sans leading-relaxed">
                  {rev.comment}
                </p>

                <div className="flex items-center gap-3 pt-2 text-[10px] text-slate-400">
                  <button className="flex items-center gap-1 hover:text-[#A78BFA]">
                    <ThumbsUp className="w-3 h-3" /> Helpful ({rev.likes})
                  </button>
                  <span>|</span>
                  <span>Flag Inappropriate</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Q&A SECTION */}
      <section className="bg-[#FFFDF8] dark:bg-zinc-950 rounded-3xl p-6 sm:p-8 border border-editorial-border dark:border-zinc-800 space-y-6 shadow-sm">
        <div className="border-b border-editorial-border dark:border-zinc-800 pb-4">
          <h3 className="font-display font-extrabold text-xl text-[#2D2D2D] dark:text-zinc-100 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#A78BFA]" /> Desk Q&A Panel
          </h3>
          <p className="text-xs text-slate-400 mt-1">Have queries regarding dimensions, binding, thickness, or accessories? Ask our library assistants.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* FAQs list accordion */}
          <div className="space-y-3">
            {faqData.map((faq, i) => (
              <div key={i} className="border border-editorial-border rounded-2xl bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left p-4 font-sans font-bold text-xs text-[#2D2D2D] hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>{faq.q}</span>
                  <span className="text-[#A78BFA]">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div className="p-4 bg-slate-50/50 border-t border-editorial-border text-xs text-slate-500 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}

            {submittedQuestions.map((q, idx) => (
              <div key={idx} className="border border-editorial-border rounded-2xl bg-white overflow-hidden p-4">
                <div className="font-sans font-bold text-xs text-[#2D2D2D] flex justify-between items-start">
                  <span>🙋‍♂️ {q}</span>
                  <span className="text-[8px] bg-[#A78BFA]/10 text-[#A78BFA] px-1.5 py-0.5 rounded uppercase font-bold tracking-widest">Pending Assist</span>
                </div>
                <p className="text-[10px] text-[#A78BFA] italic mt-2">Bookkeeping assistant is composing response...</p>
              </div>
            ))}
          </div>

          {/* Ask custom question */}
          <div className="bg-[#F5F1E9]/30 p-5 rounded-2xl border border-editorial-border/60 flex flex-col justify-between">
            <div>
              <h4 className="font-sans font-bold text-xs text-[#2D2D2D] uppercase tracking-wider mb-2">Can't Find Your Answer?</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">Post a custom inquiry. Our average Response delay is 15 minutes.</p>
            </div>
            <form onSubmit={handleAddQuestion} className="space-y-3">
              <textarea
                rows={3}
                placeholder="Ask e.g. Does it fit on standard size Kindles?"
                value={userQuestion}
                onChange={(e) => setUserQuestion(e.target.value)}
                className="w-full p-2.5 bg-white border border-editorial-border text-xs rounded-xl focus:ring-1 focus:ring-[#A78BFA] outline-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-display text-xs font-semibold rounded-xl cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* RELATED CREATIONS YOU MIGHT STAR */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8">
          <div className="border-b border-editorial-border dark:border-zinc-800 pb-5">
            <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-zinc-100">
              Related Creations You Might Star
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => {
              const discount = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
              return (
                <div 
                  key={p.id}
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="group bg-white dark:bg-zinc-900 border border-editorial-border dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-square w-full bg-slate-50 dark:bg-zinc-950 relative overflow-hidden">
                    <img 
                      src={p.images[0]} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {discount > 0 && (
                      <span className="absolute top-2.5 left-2.5 bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                        -{discount}%
                      </span>
                    )}
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-[9px] text-[#A78BFA] font-bold uppercase">{p.subcategory}</span>
                    <h4 className="font-display font-bold text-xs text-slate-800 dark:text-zinc-100 truncate group-hover:text-[#A78BFA] transition-colors">{p.name}</h4>
                    <p className="text-xs text-slate-400 italic line-clamp-1">By {p.brand || 'Boutique'}</p>
                    <div className="flex items-baseline gap-1.5 pt-1">
                      <span className="text-xs font-bold text-slate-800 dark:text-zinc-100">₹{p.price}</span>
                      {p.originalPrice && <span className="text-[10px] line-through text-slate-400">₹{p.originalPrice}</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
};
