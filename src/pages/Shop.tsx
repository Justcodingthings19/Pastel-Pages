import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { productsData, productCategories } from '../data/products';
import { Product } from '../types';
import { useStore } from '../store';
import { useToast } from '../components/Toast';
import { QuickView } from '../components/QuickView';
import { 
  Filter, 
  Search, 
  Star, 
  ShoppingBag, 
  Heart, 
  Eye, 
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  Check,
  ChevronRight
} from 'lucide-react';

export const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const { showToast } = useToast();

  // Selected Quickview product
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // States
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [minRating, setMinRating] = useState<number>(0);
  const [showInStockOnly, setShowInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("popular");
  const [localSearch, setLocalSearch] = useState<string>("");

  // Sync category & search from query params when page loads
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      setActiveCategory(catParam);
    } else {
      setActiveCategory("All");
    }

    const searchParam = searchParams.get("search");
    if (searchParam) {
      setLocalSearch(searchParam);
    } else {
      setLocalSearch("");
    }

    // Reset subcategories when main category switches
    setSelectedSubcategories([]);

  }, [searchParams, location]);

  // Subcategories available for active category
  const activeSubcategories = useMemo(() => {
    if (activeCategory === "All") return [];
    const catObj = productCategories.find(c => c.name === activeCategory);
    return catObj ? catObj.subcategories : [];
  }, [activeCategory]);

  const toggleSubcategory = (sub: string) => {
    setSelectedSubcategories(prev => 
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    );
  };

  const resetFilters = () => {
    setActiveCategory("All");
    setSelectedSubcategories([]);
    setMaxPrice(2000);
    setMinRating(0);
    setShowInStockOnly(false);
    setLocalSearch("");
    setSortBy("popular");
    navigate('/shop');
  };

  // Perform full filtering logic
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // Main Category filter
    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }

    // Subcategory check
    if (selectedSubcategories.length > 0) {
      result = result.filter(p => selectedSubcategories.includes(p.subcategory));
    }

    // Native Search input
    if (localSearch.trim()) {
      const q = localSearch.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        (p.tagline && p.tagline.toLowerCase().includes(q))
      );
    }

    // Max Price slider
    result = result.filter(p => p.price <= maxPrice);

    // Minimum Rating
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Availablity check
    if (showInStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      // simulate newest by ID mapping or higher price
      result.sort((a, b) => b.id.localeCompare(a.id));
    } else {
      // rating as popular
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, selectedSubcategories, localSearch, maxPrice, minRating, showInStockOnly, sortBy]);


  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added ${product.name} to card!`, 'cart');
  };

  const handleWishlistToggle = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    const inWish = wishlist.some(item => item.id === product.id);
    if (inWish) {
      showToast(`Removed from your heart.`, 'info');
    } else {
      showToast(`Added ${product.name} to wishlist!`, 'wishlist');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen">
      
      {/* Header banner */}
      <div className="bg-gradient-to-r from-[#A78BFA]/10 to-[#F9A8D4]/10 rounded-3xl p-8 sm:p-12 text-center sm:text-left shadow-sm border border-editorial-border dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-[10px] bg-primary/20 text-primary-dark font-display font-extrabold uppercase px-2.5 py-1 rounded">Sweet Catalog</span>
          <h1 className="font-display font-black text-3.5xl sm:text-4.5xl tracking-tight text-slate-800 dark:text-zinc-100 mt-2">
            The Creative Market
          </h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1 max-w-md">
            Wander these shelves filled with botanical bookmarks, soft journals, study guides, and cute items.
          </p>
        </div>
        <div className="flex gap-2">
          {productCategories.map((c) => (
            <button
              key={c.name}
              onClick={() => navigate(`/shop?category=${encodeURIComponent(c.name)}`)}
              className={`text-xs px-4 py-2.5 rounded-xl border font-semibold font-display transition-all cursor-pointer ${activeCategory === c.name ? 'bg-primary text-white border-primary shadow-md' : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:border-primary/40'}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main filterable view */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filter panel Left */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-editorial-border dark:border-zinc-800 shadow-sm h-fit space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-editorial-border/60 dark:border-zinc-800/80">
            <h2 className="font-display font-bold text-base text-slate-800 dark:text-zinc-100 flex items-center gap-2">
              <SlidersHorizontal className="w-4.5 h-4.5 text-primary-dark" /> Filters
            </h2>
            <button 
              onClick={resetFilters}
              className="text-xs text-primary-dark dark:text-primary hover:underline hover:scale-105 transition-all cursor-pointer flex items-center gap-1 font-semibold"
            >
              <RotateCcw className="w-3 h-3" /> Reset All
            </button>
          </div>

          {/* Quick text search within panel */}
          <div className="space-y-2">
            <label className="text-xs font-display font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-widest">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Type keywords..."
                className="w-full bg-editorial-bg dark:bg-zinc-950 border border-editorial-border dark:border-zinc-800 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:ring-1 focus:ring-primary text-slate-800 dark:text-zinc-200"
              />
            </div>
          </div>

          {/* Subcategories (only populated if category selected) */}
          {activeSubcategories.length > 0 && (
            <div className="space-y-3">
              <label className="text-xs font-display font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-widest block">Subcategory</label>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {activeSubcategories.map((sub) => {
                  const checked = selectedSubcategories.includes(sub);
                  return (
                    <button
                      key={sub}
                      onClick={() => toggleSubcategory(sub)}
                      className={`w-full flex items-center justify-between text-left text-xs py-2 px-3 rounded-xl border transition-all cursor-pointer ${checked ? 'bg-[#A78BFA]/10 border-[#A78BFA]/40 text-primary-dark' : 'bg-[#F5F1E9]/50 dark:bg-[#121210]/25 border-editorial-border dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-[#F5F1E9]'}`}
                    >
                      <span className="font-medium">{sub}</span>
                      {checked && <Check className="w-3.5 h-3.5 text-primary-dark" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Price slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-display font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-widest">Max Price</label>
              <span className="text-sm font-semibold text-primary-dark bg-purple-50 dark:bg-zinc-800 px-2.5 py-1 rounded">₹{maxPrice}</span>
            </div>
            <input 
              type="range"
              min="100"
              max="2000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>₹100</span>
              <span>₹2000</span>
            </div>
          </div>

          {/* Star rating picker */}
          <div className="space-y-3">
            <label className="text-xs font-display font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-widest block">Minimum Rating</label>
            <div className="flex gap-1">
              {[0, 3, 4, 4.5].map((val) => (
                <button
                  key={val}
                  onClick={() => setMinRating(val)}
                  className={`flex-1 text-xs py-2 rounded-xl border transition-all cursor-pointer font-sans font-semibold flex items-center justify-center gap-1 ${minRating === val ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/20 dark:border-amber-950 dark:text-amber-400' : 'bg-[#F5F1E9]/50 dark:bg-[#121210]/20 border-editorial-border dark:border-zinc-800 text-slate-600 hover:bg-[#F5F1E9]'}`}
                >
                  {val === 0 ? "All" : `${val}★`}
                </button>
              ))}
            </div>
          </div>

          {/* Availability toggle */}
          <div className="flex items-center justify-between pt-4 border-t border-editorial-border/60 dark:border-zinc-800/80">
            <span className="text-xs font-display font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-widest">In Stock Only</span>
            <button
              onClick={() => setShowInStockOnly(!showInStockOnly)}
              className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${showInStockOnly ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-zinc-800'}`}
            >
              <div className={`w-4.5 h-4.5 rounded-full bg-white absolute top-0.75 shadow-sm transition-transform ${showInStockOnly ? 'translate-x-5.5' : 'translate-x-1'}`} />
            </button>
          </div>

        </div>

        {/* Shop Grid Right */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-sans text-slate-400 dark:text-zinc-400 font-medium">
              Showing <span className="text-slate-700 dark:text-zinc-200 font-semibold">{filteredProducts.length}</span> magical creations
            </p>

            {/* Sorting */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-sans hidden sm:inline">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-xs py-2 px-3 focus:ring-1 focus:ring-primary text-slate-700"
              >
                <option value="popular">Popular Rating ★</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Additions</option>
              </select>
            </div>
          </div>

          {/* Catalog grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => {
                const inWish = wishlist.some(item => item.id === p.id);
                return (
                  <div 
                    key={p.id}
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="group bg-white dark:bg-zinc-900 rounded-3xl border border-editorial-border dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="aspect-square w-full bg-slate-50 dark:bg-zinc-950 relative overflow-hidden">
                      <img 
                        src={p.images[0]} 
                        alt={p.name} 
                        className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500" 
                      />
                      {p.isBestSeller && (
                        <span className="absolute top-3 left-3 bg-white/95 dark:bg-zinc-900/90 text-[9px] font-display font-extrabold px-3 py-1.5 rounded-full shadow-sm text-primary-dark tracking-wider uppercase">
                          🌟 Best Seller
                        </span>
                      )}

                      {/* Floating operations */}
                      <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => handleWishlistToggle(p, e)}
                          className={`p-2 rounded-xl bg-white dark:bg-zinc-800 border cursor-pointer border-editorial-border dark:border-zinc-700 shadow-sm transition-colors ${inWish ? 'text-red-400' : 'text-slate-400 hover:text-red-500'}`}
                        >
                          <Heart className={`w-4 h-4 ${inWish ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(p);
                          }}
                          className="p-2 rounded-xl bg-white dark:bg-zinc-800 border cursor-pointer border-editorial-border dark:border-zinc-700 shadow-sm text-slate-400 hover:text-primary"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 font-display font-black uppercase tracking-wider">
                          {p.subcategory}
                        </span>
                        <h3 className="font-display font-bold text-slate-800 dark:text-zinc-100 text-sm mt-1 leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                          {p.name}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-2 mb-3.5">
                          <div className="flex text-amber-400">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star 
                                key={idx} 
                                className={`w-3 h-3 ${idx < Math.floor(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-zinc-800'}`} 
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-slate-400 font-medium">({p.reviewCount})</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-editorial-border/60 dark:border-zinc-800/80 pt-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display font-extrabold text-slate-800 dark:text-zinc-100 text-base">₹{p.price}</span>
                          {p.originalPrice && (
                            <span className="text-[11px] line-through text-slate-400">₹{p.originalPrice}</span>
                          )}
                        </div>

                        <button
                          onClick={(e) => handleAddToCart(p, e)}
                          disabled={p.stock <= 0}
                          className="p-2.5 rounded-xl bg-editorial-bg hover:bg-primary hover:text-white transition-all cursor-pointer shadow-sm text-slate-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-primary dark:border-zinc-700 disabled:opacity-40"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-12 text-center space-y-4">
              <span className="text-4xl inline-block animate-float">🧹</span>
              <h3 className="font-display font-bold text-slate-700 dark:text-zinc-300 text-lg">No matching creations found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">We couldn't locate items under your filters. Clear some criteria or search with a different keyword!</p>
              <button 
                onClick={resetFilters}
                className="px-6 py-2.5 bg-primary text-white font-display text-xs font-semibold rounded-xl hover:bg-primary-dark transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

      </div>

      {/* QUICK VIEW TRIGGER */}
      <QuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} />

    </div>
  );
};
