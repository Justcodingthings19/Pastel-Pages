import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { productsData } from '../data/products';
import { 
  BookOpen, 
  ShoppingBag, 
  Heart, 
  User, 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  X, 
  Settings,
  Sparkles,
  Command,
  Mic,
  TrendingUp,
  RotateCcw,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { cart, wishlist, user, darkMode, toggleDarkMode, searchQuery, setSearchQuery, addToCart } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  
  // Custom smart search states
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [voiceListening, setVoiceListening] = useState(false);
  const [voicePulse, setVoicePulse] = useState(0);

  // Load recent searches
  useEffect(() => {
    const saved = localStorage.getItem('pastel_recent_searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        setRecentSearches(["Pink kawaii notebook", "Study planner under ₹500", "Atomic Habits"]);
      }
    } else {
      const defaults = ["Pink kawaii notebook", "Study planner under ₹500", "Atomic Habits"];
      setRecentSearches(defaults);
      localStorage.setItem('pastel_recent_searches', JSON.stringify(defaults));
    }
  }, []);

  // Sync recent searches helper
  const saveSearchItem = (query: string) => {
    if (!query.trim()) return;
    const filtered = recentSearches.filter(s => s.toLowerCase() !== query.toLowerCase());
    const next = [query, ...filtered].slice(0, 5);
    setRecentSearches(next);
    localStorage.setItem('pastel_recent_searches', JSON.stringify(next));
  };

  const deleteRecentSearch = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    const next = recentSearches.filter(s => s !== text);
    setRecentSearches(next);
    localStorage.setItem('pastel_recent_searches', JSON.stringify(next));
  };

  // Autocomplete matching
  const suggestedTrending = [
    "Atomic Habits",
    "Pink kawaii notebook",
    "Study planner under ₹500",
    "Kids educational toys",
    "Watercolor paint set"
  ];

  // Smart matching logic for live dropdown
  const getAutocompleteMatches = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    
    // Check if query is looking for pricing condition like "under 500"
    const priceMatch = query.match(/under\D*(\d+)/) || query.match(/below\D*(\d+)/) || query.match(/under\s*₹?\s*(\d+)/);
    let priceLimit: number | null = null;
    let baseQuery = query;

    if (priceMatch && priceMatch[1]) {
      priceLimit = parseInt(priceMatch[1]);
      baseQuery = query.replace(priceMatch[0], "").trim();
    }

    return productsData.filter(p => {
      const matchText = `${p.name} ${p.category} ${p.subcategory} ${p.description} ${p.brand || ''} ${p.tagline || ''}`.toLowerCase();
      
      // If there is a price limit and search query contains other terms
      if (priceLimit) {
        if (baseQuery.length > 1) {
          return matchText.includes(baseQuery) && p.price <= priceLimit;
        }
        return p.price <= priceLimit;
      }
      
      return matchText.includes(query);
    }).slice(0, 5);
  };

  const matches = getAutocompleteMatches();

  // Quick total cart items
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    saveSearchItem(searchQuery);
    navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    setSearchFocused(false);
  };

  const handleSelectSearch = (text: string) => {
    setSearchQuery(text);
    saveSearchItem(text);
    navigate(`/shop?search=${encodeURIComponent(text)}`);
    setSearchFocused(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  // Voice recognition simulation
  const handleVoiceSearch = () => {
    setVoiceListening(true);
    let count = 0;
    const interval = setInterval(() => {
      setVoicePulse(p => (p + 1) % 4);
      count++;
      if (count > 8) {
        clearInterval(interval);
        // choose random aesthetic query from suggestion lists
        const queries = [
          "Study planner under ₹500",
          "Pink kawaii notebook",
          "Watercolor paint set",
          "Kids educational toys",
          "Diary under ₹600"
        ];
        const picked = queries[Math.floor(Math.random() * queries.length)];
        setSearchQuery(picked);
        setVoiceListening(false);
        saveSearchItem(picked);
        navigate(`/shop?search=${encodeURIComponent(picked)}`);
      }
    }, 250);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-shadow duration-200 border-b border-editorial-border dark:border-zinc-800 bg-[#FFFDF8]/90 dark:bg-zinc-950/90 shadow-sm backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none" id="nav-brand-link">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#A78BFA] to-[#F9A8D4] text-white shadow-sm transition-transform group-hover:scale-105 duration-300">
              <BookOpen className="w-5 h-5 absolute transition-transform group-hover:scale-95" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight text-[#2D2D2D] dark:text-zinc-100 flex items-center gap-1.5 leading-none">
                Pastel <span className="text-[#A78BFA]">Pages</span>
              </span>
              <span className="font-sans text-[10px] text-[#A78BFA] dark:text-zinc-400 font-semibold tracking-widest uppercase">
                Est. 2026
              </span>
            </div>
          </Link>

          {/* Search bar desk */}
          <div className="hidden md:flex flex-1 max-w-lg mx-6 relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <div className={`relative w-full rounded-full transition-all duration-300 ${searchFocused ? 'ring-2 ring-primary/30 shadow-md bg-white dark:bg-zinc-900' : 'bg-[#F5F1E9] dark:bg-zinc-900 border border-editorial-border/40'}`}>
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-zinc-500">
                  <Search className="h-4 w-4" />
                </div>
                
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 250)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products by brand, author or emotion (e.g. UPSC, pink kawaii)..."
                  className="block w-full pl-10 pr-24 py-2.5 bg-transparent border-none rounded-full text-xs font-sans placeholder-slate-400 dark:placeholder-zinc-500 text-[#2D2D2D] dark:text-zinc-200 outline-none"
                />

                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center gap-2">
                  {searchQuery && (
                    <button 
                      type="button" 
                      onClick={clearSearch}
                      className="p-1 hover:bg-slate-200/50 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  
                  {/* Voice search button */}
                  <button
                    type="button"
                    onClick={handleVoiceSearch}
                    className="p-1.5 bg-purple-100 hover:bg-purple-200 text-primary-dark rounded-full transition-all cursor-pointer flex items-center justify-center"
                    title="Simulate Voice Search"
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>

                  <span className="hidden lg:flex text-[10px] px-1.5 py-0.5 rounded-full bg-[#EAE5DA] dark:bg-zinc-850 text-slate-500 dark:text-zinc-400 font-mono items-center gap-0.5">
                    <Command className="w-2.5 h-2.5" /> K
                  </span>
                </div>
              </div>
            </form>

            {/* Smart Expandable Search Dropdown */}
            <AnimatePresence>
              {searchFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2.5xl shadow-2xl p-4 z-50 max-h-[420px] overflow-y-auto"
                >
                  {/* Display autocomplete matched items */}
                  {searchQuery.trim().length > 0 ? (
                    <div>
                      <div className="flex items-center justify-between border-b pb-2 mb-2">
                        <span className="text-[10px] text-slate-400 font-display font-semibold uppercase tracking-wider flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-secondary animate-float" /> AI Smart Matches ({matches.length})
                        </span>
                        <span className="text-[9px] text-primary-dark font-display font-medium">Instantly Updates</span>
                      </div>
                      
                      {matches.length > 0 ? (
                        <div className="space-y-1.5">
                          {matches.map(p => (
                            <div
                              key={p.id}
                              onMouseDown={() => {
                                navigate(`/product/${p.id}`);
                                setSearchFocused(false);
                              }}
                              className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer group"
                            >
                              <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-display font-bold text-xs text-slate-700 dark:text-zinc-200 group-hover:text-primary transition-colors truncate">
                                  {p.name}
                                </h4>
                                <p className="text-[10px] text-slate-400 font-sans mt-0.5 max-w-md truncate">
                                  {p.subcategory} by {p.brand || 'Pastel Pages'}
                                </p>
                              </div>
                              <div className="text-right flex-shrink-0">
                                <span className="font-display font-extrabold text-xs text-slate-800 dark:text-zinc-200">
                                  ₹{p.price}
                                </span>
                                {p.originalPrice && (
                                  <span className="block text-[9px] text-slate-400 line-through">
                                    ₹{p.originalPrice}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-6">
                          <span className="text-2xl">🌱</span>
                          <p className="text-xs text-slate-400 mt-1 font-medium">No results found for "{searchQuery}". Try "pink notebook under 500"</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      {/* Left: Recent Searches */}
                      <div className="space-y-3">
                        <h4 className="text-[10px] text-slate-400 font-display font-semibold uppercase tracking-wider flex items-center gap-1 border-b pb-1">
                          <RotateCcw className="w-3 h-3" /> Recent Searches
                        </h4>
                        <div className="space-y-1 font-sans text-xs">
                          {recentSearches.map((s, idx) => (
                            <div 
                              key={idx}
                              onMouseDown={() => handleSelectSearch(s)}
                              className="flex items-center justify-between p-1.5 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-800 cursor-pointer text-slate-600 dark:text-zinc-300"
                            >
                              <span className="truncate">{s}</span>
                              <button 
                                onMouseDown={(e) => deleteRecentSearch(e, s)}
                                className="p-0.5 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded text-slate-400 hover:text-slate-600"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Trending Searches */}
                      <div className="space-y-3">
                        <h4 className="text-[10px] text-slate-400 font-display font-semibold uppercase tracking-wider flex items-center gap-1 border-b pb-1">
                          <TrendingUp className="w-3 h-3" /> Trending Now
                        </h4>
                        <div className="space-y-1.5 text-xs font-medium font-sans">
                          {suggestedTrending.map((t, idx) => (
                            <div 
                              key={idx}
                              onMouseDown={() => handleSelectSearch(t)}
                              className="p-1.5 px-2 rounded-lg bg-pink-50/40 dark:bg-zinc-850 hover:bg-pink-100/40 dark:hover:bg-zinc-800 cursor-pointer text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                              <span>{t}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Nav Items desk */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <Link to="/shop" className="font-sans font-medium text-[#2D2D2D] dark:text-zinc-300 hover:text-[#A78BFA] transition-colors">
              Collection All
            </Link>
            <Link to="/shop?category=Gifts%20%26%20Subscription%20Boxes" className="font-sans font-medium text-[#2D2D2D]/85 hover:text-[#A78BFA] transition-colors flex items-center gap-1">
              Subscription Boxes
            </Link>
            <Link to="/admin" className="font-sans font-medium text-[#2D2D2D]/85 hover:text-[#A78BFA] transition-colors flex items-center gap-1">
              Admin Control
            </Link>
          </nav>

          {/* Action Icons right side */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl text-slate-500 hover:text-[#A78BFA] hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-yellow-400 dark:hover:bg-zinc-900 cursor-pointer transition-colors"
              aria-label="Toggle Dark Mode"
              id="theme-toggle-btn"
            >
              {darkMode ? <Sun className="w-5 h-5 animate-float" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Wishlist Icon */}
            <Link 
              to="/dashboard?tab=wishlist" 
              className="p-2.5 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-50/50 dark:text-zinc-400 dark:hover:text-red-400 dark:hover:bg-rose-950/20 relative transition-all duration-300"
              aria-label="My Wishlist"
              id="wishlist-nav-link"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-red-400 text-red-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link 
              to="/checkout" 
              className="p-2.5 rounded-xl text-slate-500 hover:text-[#A78BFA] hover:bg-indigo-50/50 dark:text-zinc-400 dark:hover:text-primary dark:hover:bg-zinc-900 relative transition-colors"
              aria-label="My Cart"
              id="cart-nav-link"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-extrabold w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-950 shadow-md">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Dashboard Profile */}
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 p-1.5 sm:p-2 hover:bg-slate-50 dark:hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer group"
              id="profile-nav-link"
            >
              {user ? (
                <img 
                  src={user.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"} 
                  alt={user.displayName} 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-primary/40 group-hover:ring-primary transition-all"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center text-slate-500 dark:text-zinc-400">
                  <User className="w-4 h-4" />
                </div>
              )}
              {user && (
                <span className="hidden xl:inline text-xs font-display font-semibold text-slate-700 dark:text-zinc-300">
                  {user.displayName.split(' ')[0]}
                </span>
              )}
            </Link>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-900 cursor-pointer"
              aria-label="Open Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Voice Search Animated Simulation Modal */}
      <AnimatePresence>
        {voiceListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 p-8 rounded-3xl text-center shadow-2xl max-w-sm w-full space-y-6"
            >
              <div className="relative flex items-center justify-center mx-auto w-16 h-16 rounded-full bg-[#A78BFA]/10 text-primary-dark">
                {/* 3 pulsing waves */}
                <div className={`absolute inset-0 rounded-full bg-[#A78BFA] opacity-20 animate-ping`} style={{ animationDuration: '1.5s' }} />
                {voicePulse >= 1 && <div className="absolute -inset-2 rounded-full bg-[#A78BFA]/10 border border-[#A78BFA]/20 animate-pulse" />}
                <Mic className="w-6 h-6 z-10 animate-pulse text-[#A78BFA]" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-[#A78BFA] text-lg uppercase tracking-wider animate-pulse">
                  Listening to voice...
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  "Recommend pink study planners under ₹500"
                </p>
              </div>

              <div className="flex gap-1.5 justify-center py-2">
                <span className="w-1.5 h-3 bg-[#A78BFA] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-5 bg-[#F9A8D4] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-3.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                <span className="w-1.5 h-6 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '450ms' }} />
                <span className="w-1.5 h-4 bg-[#A78BFA] rounded-full animate-bounce" style={{ animationDelay: '600ms' }} />
              </div>

              <p className="text-[10px] text-slate-400">
                Ensure microphone is functional or click cancel to abort voice.
              </p>

              <button
                type="button"
                onClick={() => setVoiceListening(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-600 dark:text-zinc-300 font-medium text-xs py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Cancel Simulation
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-inner px-4 pt-3 pb-6 space-y-4"
          >
            {/* Search bar inside mobile drawer */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 pl-10 pr-4 py-2.5 rounded-xl text-sm"
              />
            </form>
            <div className="flex flex-col gap-2">
              <Link 
                to="/shop" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-display font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-primary transition-colors"
              >
                Shop All Categories
              </Link>
              <Link 
                to="/shop?category=Gifts%20%26%20Subscription%20Boxes" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-display font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-secondary" /> Gift Subscription Boxes
              </Link>
              <Link 
                to="/dashboard" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-display font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-primary transition-colors"
              >
                My Account Dashboard
              </Link>
              <Link 
                to="/admin" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-display font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-primary transition-colors flex items-center gap-2"
              >
                <Settings className="w-4 h-4 text-slate-400" /> Admin Control
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
