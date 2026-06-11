import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../store';
import { useToast } from '../components/Toast';
import { productsData } from '../data/products';
import { 
  User, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Tag, 
  History, 
  LogOut, 
  Mail, 
  Lock, 
  Sparkles, 
  Eye, 
  Check, 
  Trash2,
  Calendar,
  AlertCircle,
  Copy,
  Plus,
  Flame,
  Award,
  Trophy,
  BookOpen,
  Layers,
  Gift,
  CheckCircle2,
  HelpCircle,
  Sparkle,
  BookMarked,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Dashboard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { 
    user, 
    loginUser, 
    logoutUser, 
    orders, 
    wishlist, 
    toggleWishlist,
    addToCart, 
    recentlyViewed, 
    addresses, 
    addAddress, 
    removeAddress,
    coupons 
  } = useStore();
  const { showToast } = useToast();

  // Tab State syncing
  const initialTab = searchParams.get("tab") || "orders";
  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // --- PASTEL PAGES NOVEL FEATURES STATES ---
  // 1. Rewards & Gamification
  const [xp, setXp] = useState(2450);
  const [coins, setCoins] = useState(480);
  const [streakCount, setStreakCount] = useState(12);
  const [habitsCompleted, setHabitsCompleted] = useState<string[]>([]);
  const [claimedRewardCoupons, setClaimedRewardCoupons] = useState<string[]>([]);

  // 2. Dream Bookshelf
  const [bookshelf, setBookshelf] = useState([
    { id: 'prod-book-1', title: 'Atomic Habits', category: 'Reading Now', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200', spineColor: 'from-amber-400 to-amber-500' },
    { id: 'prod-book-3', title: 'Ikigai', category: 'Finished', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=200', spineColor: 'from-teal-400 to-teal-500' },
    { id: 'prod-book-5', title: 'Deep Work', category: 'Want to Read', cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=200', spineColor: 'from-indigo-400 to-indigo-500' },
  ]);
  const [searchBookTerm, setSearchBookTerm] = useState("");
  const [selectedBookForShelf, setSelectedBookForShelf] = useState<any>(null);
  const [newShelfCat, setNewShelfCat] = useState("Reading Now");
  const [shelfModalOpen, setShelfModalOpen] = useState(false);

  // 3. Stationery Box Creator
  const [boxSize, setBoxSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [fillerColor, setFillerColor] = useState<'pink' | 'mint' | 'lavender' | 'kraft'>('pink');
  const [chosenStationeryIds, setChosenStationeryIds] = useState<string[]>([]);
  const [cardMessage, setCardMessage] = useState("");

  // 4. AI Desk & Quiz
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<string | null>(null);
  
  // Custom Study Planner Generator fields
  const [plannerTopic, setPlannerTopic] = useState("");
  const [plannerGoal, setPlannerGoal] = useState("Bullet Journal Mode");
  const [generatedPlan, setGeneratedPlan] = useState<{ time: string, task: string, done: boolean }[] | null>(null);

  // Auth States
  const [isLoginView, setIsLoginView] = useState(true);
  const [emailInput, setEmailInput] = useState("");
  const [passInput, setPassInput] = useState("");
  const [nameInput, setNameInput] = useState("");

  // Pincode address state inputs
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddrName, setNewAddrName] = useState("");
  const [newAddrStreet, setNewAddrStreet] = useState("");
  const [newAddrCity, setNewAddrCity] = useState("");
  const [newAddrState, setNewAddrState] = useState("");
  const [newAddrZip, setNewAddrZip] = useState("");
  const [newAddrPhone, setNewAddrPhone] = useState("");

  // Expands order tracker status tracking mapping
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(null);

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !passInput) return;
    
    loginUser({
      uid: "usr-custom",
      email: emailInput,
      displayName: nameInput || emailInput.split('@')[0],
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    });
    showToast(`Welcome back, dreamer! 🌸`, 'success');
  };

  const handleGoogleLogin = () => {
    loginUser({
      uid: "usr-google",
      email: "pampanalekhya19@gmail.com",
      displayName: "Lekhya Pampana",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    });
    showToast(`Successfully logged in with Google! 💫`, 'success');
  };

  const handleForgotPassword = () => {
    if (!emailInput) {
      showToast("Please enter your email above first.", "error");
      return;
    }
    showToast(`Sent magical reset link to ${emailInput} ✉️`, 'info');
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrName || !newAddrStreet || !newAddrZip) {
      showToast("Please fill standard address fields.", "error");
      return;
    }
    addAddress({
      id: Math.random().toString(),
      name: newAddrName,
      street: newAddrStreet,
      city: newAddrCity,
      state: newAddrState,
      zipCode: newAddrZip,
      phone: newAddrPhone,
      isDefault: false
    });
    showToast("Added new shipment reference code!", "success");
    setIsAddingAddress(false);
    // Reset parameters
    setNewAddrName("");
    setNewAddrStreet("");
    setNewAddrCity("");
    setNewAddrZip("");
    setNewAddrPhone("");
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast(`Copied coupon ${code} to clipboard! 🏷️`, 'info');
  };

  const trackingStages = ['Ordered', 'Packed', 'Shipped', 'Out For Delivery', 'Delivered'];

  // 1. AUTHENTICATION VIEW FIRST (If logged out)
  if (!user) {
    return (
      <div className="max-w-md mx-auto my-16 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-8 shadow-xl space-y-6"
        >
          <div className="text-center space-y-2">
            <span className="text-4xl inline-block animate-float">🗝️</span>
            <h1 className="font-display font-black text-2.5xl tracking-tight text-slate-800 dark:text-zinc-100">
              {isLoginView ? "Welcome Dreamer" : "Create Account"}
            </h1>
            <p className="text-xs text-slate-400 dark:text-zinc-400 font-sans max-w-xs mx-auto">
              Join **Pastel Pages** where stories begin and creativity blooms across your desk.
            </p>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-4">
            {!isLoginView && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-display font-black text-slate-500 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Lekhya Pampana"
                  className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-primary"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-display font-black text-slate-500 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-display font-black text-slate-500 uppercase tracking-widest">Secret Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-xs focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {isLoginView && (
              <div className="text-right">
                <button 
                  type="button" 
                  onClick={handleForgotPassword}
                  className="text-[10px] text-primary-dark font-display font-semibold hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-display font-semibold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-primary/10"
            >
              {isLoginView ? "Enter My Greenhouse" : "Register and Bloom"}
            </button>
          </form>

          {/* Google Login button split */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-100 dark:border-zinc-800"></div>
            <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-mono">Or connect via OAuth</span>
            <div className="flex-grow border-t border-slate-100 dark:border-zinc-800"></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 font-display font-semibold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            {/* Custom Google G vector */}
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.62-.03-1.21-.21-1.85-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Continue with Google Session
          </button>

          <p className="text-center text-[10px] text-slate-400">
            {isLoginView ? "Don't have a seedling profile?" : "Already standard citizen?"}{" "}
            <button 
              onClick={() => setIsLoginView(!isLoginView)}
              className="text-primary-dark font-display font-semibold hover:underline cursor-pointer"
            >
              {isLoginView ? "Sign up here" : "Login here"}
            </button>
          </p>

        </motion.div>
      </div>
    );
  }

  // 2. DASHBOARD VIEW FOR AUTHORIZED USERS
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Panel Left */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* User brief profile card */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 text-center space-y-4 shadow-sm relative">
            <button 
              onClick={logoutUser}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
            
            <img 
              src={user.photoURL} 
              alt="" 
              className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-primary/20" 
            />
            
            <div>
              <h2 className="font-display font-bold text-slate-800 dark:text-zinc-100 text-lg leading-tight">
                {user.displayName}
              </h2>
              <span className="text-xs text-slate-400 font-sans">{user.email}</span>
            </div>

            <div className="pt-2">
              <span className="inline-block bg-primary/10 text-primary-dark font-display font-extrabold text-[10px] px-3 py-1.5 rounded-full uppercase tracking-wider">
                🌸 Creative Citizen
              </span>
            </div>
          </div>

          {/* Navigation selections */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-4 shadow-sm flex flex-row lg:flex-col gap-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "orders" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <ShoppingBag className="w-4 h-4" /> Active Orders
            </button>
            <button
              onClick={() => setActiveTab("wishlist")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "wishlist" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Heart className="w-4 h-4" /> My Wishlist
            </button>
            <button
              onClick={() => setActiveTab("addresses")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "addresses" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <MapPin className="w-4 h-4" /> Shipment Addresses
            </button>
            <button
              onClick={() => setActiveTab("coupons")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "coupons" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Tag className="w-4 h-4" /> My Coupons
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "history" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <History className="w-4 h-4" /> Recently Viewed
            </button>
            <button
              onClick={() => setActiveTab("rewards")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "rewards" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" /> Habits & Badges
            </button>
            <button
              onClick={() => setActiveTab("bookshelf")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "bookshelf" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <BookOpen className="w-4 h-4 text-sky-400" /> Dream Bookshelf
            </button>
            <button
              onClick={() => setActiveTab("hamper")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "hamper" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Gift className="w-4 h-4 text-[#F9A8D4]" /> Hamper Creator
            </button>
            <button
              onClick={() => setActiveTab("studio")}
              className={`w-full text-left text-xs font-semibold font-display py-3 px-4 rounded-2xl flex items-center gap-2.5 transition-all cursor-pointer ${activeTab === "studio" ? 'bg-primary text-white shadow-md shadow-purple-500/10' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Sparkles className="w-4 h-4 text-yellow-500" /> AI Desk & Quiz
            </button>
          </div>

        </div>

        {/* Details Panel Right */}
        <div className="lg:col-span-9 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm">
          
          <AnimatePresence mode="wait">
            
            {/* 1. ORDERS TAB */}
            {activeTab === "orders" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight">Active Shipments & Order History</h3>
                  <p className="text-xs text-slate-400 mt-1">Track physical progress of your parcels live.</p>
                </div>

                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const expanded = trackedOrderId === order.id;
                      const activeIndex = trackingStages.indexOf(order.status);

                      return (
                        <div 
                          key={order.id}
                          className="border border-slate-100 dark:border-zinc-800 rounded-2.5xl p-4 sm:p-6 space-y-4 bg-slate-50/40"
                        >
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white pb-4">
                            <div>
                              <span className="text-[10px] text-slate-400 font-mono block">DATE: {order.date}</span>
                              <span className="font-display font-extrabold text-sm text-slate-700 dark:text-zinc-200">ID: {order.id}</span>
                            </div>
                            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                              <span className="font-display font-extrabold text-sm text-slate-800 dark:text-zinc-200">₹{order.total}</span>
                              <span className={`text-[10px] font-display font-extrabold px-3 py-1.5 rounded-full ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                                {order.status}
                              </span>
                            </div>
                          </div>

                          {/* Items brief */}
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-3">
                                <img src={item.image} alt="" className="w-8 h-8 rounded-lg object-cover" />
                                <span className="text-xs font-medium text-slate-700 dark:text-zinc-300 flex-1 truncate">{item.name}</span>
                                <span className="text-xs text-slate-400 font-mono">x{item.quantity}</span>
                              </div>
                            ))}
                          </div>

                          {/* Tracker toggle button */}
                          <div className="pt-2">
                            <button
                              onClick={() => setTrackedOrderId(expanded ? null : order.id)}
                              className="text-xs font-display font-extrabold text-primary-dark hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              {expanded ? "Collapse Tracker Details" : "🚚 Show Physical Progress live"}
                            </button>
                          </div>

                          {/* Tracking Stages expand block */}
                          {expanded && (
                            <div className="bg-white dark:bg-zinc-950 rounded-2xl p-4 border border-slate-100 dark:border-zinc-800/80 pt-6 mt-2 space-y-6">
                              <h4 className="text-[10px] font-display font-black text-slate-400 uppercase tracking-widest text-center sm:text-left">
                                Tracking Route: {order.trackingNumber}
                              </h4>
                              
                              {/* Horizontal Stage indicators */}
                              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center relative gap-6 sm:gap-2">
                                {/* Gray base line */}
                                <div className="absolute left-4 sm:left-0 sm:right-0 top-0 sm:top-1/2 h-[90%] sm:h-0.5 w-0.5 sm:w-full bg-slate-100 dark:bg-zinc-800 z-0" />
                                
                                {/* Emerald active progress line */}
                                <div 
                                  className="absolute left-4 sm:left-0 top-0 sm:top-1/2 h-[75%] sm:h-0.5 w-0.5 sm:w-[75%] bg-emerald-400 z-0"
                                  style={{ // conditional width representation based on indices
                                    width: activeIndex >= 0 ? `${(activeIndex / (trackingStages.length - 1)) * 100}%` : '0%',
                                    height: 'auto'
                                  }}
                                />

                                {trackingStages.map((stg, sIdx) => {
                                  const done = sIdx <= activeIndex;
                                  const active = sIdx === activeIndex;

                                  return (
                                    <div key={stg} className="flex sm:flex-col items-center gap-4 sm:gap-2 z-10 w-full sm:w-auto relative">
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shadow-sm ${done ? 'bg-emerald-500 border-emerald-400 text-white' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                                        {done ? <Check className="w-4.5 h-4.5" /> : <span className="text-[10px] font-bold">{sIdx + 1}</span>}
                                      </div>
                                      <div className="text-left sm:text-center">
                                        <span className={`block font-display text-[11px] font-bold uppercase leading-none ${active ? 'text-primary-dark' : done ? 'text-slate-800' : 'text-slate-400'}`}>
                                          {stg}
                                        </span>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <p className="text-[10px] font-mono text-center text-slate-400 pt-2 border-t border-slate-50">
                                Estimated Delivery: Within 24-48 business hours with Razorpay SSL guarantee.
                              </p>
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-slate-50 dark:bg-zinc-950 p-12 text-center rounded-3xl border border-slate-100">
                    <span className="text-3xl">🫙</span>
                    <p className="text-sm text-slate-400 mt-2 font-medium">You haven't purchased any magical books yet!</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 2. WISHLIST TAB */}
            {activeTab === "wishlist" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight">Saved Inspiration ({wishlist.length})</h3>
                  <p className="text-xs text-slate-400 mt-1">Star items to keep them within your gaze.</p>
                </div>

                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlist.map((item) => (
                      <div 
                        key={item.id}
                        className="bg-slate-50/50 dark:bg-zinc-950 p-4 rounded-2.5xl border border-slate-100 dark:border-zinc-800 flex gap-4 items-center justify-between"
                      >
                        <div className="flex items-center gap-3.5">
                          <img src={item.images[0]} alt="" className="w-14 h-14 rounded-xl object-cover" />
                          <div>
                            <span className="text-[9px] text-slate-400 font-display font-bold uppercase">{item.subcategory}</span>
                            <h4 className="font-display font-bold text-xs text-slate-800 dark:text-zinc-200 line-clamp-1">{item.name}</h4>
                            <p className="text-xs font-display font-extrabold text-primary-dark">₹{item.price}</p>
                          </div>
                        </div>

                        <div className="flex gap-1.5 flex-shrink-0">
                          <button
                            onClick={() => {
                              addToCart(item, 1);
                              showToast(`Added ${item.name} to cart!`, 'cart');
                            }}
                            className="p-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all cursor-pointer font-semibold justify-center flex items-center shadow-sm"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => toggleWishlist(item)}
                            className="p-2.5 bg-slate-100 dark:bg-zinc-800 text-slate-400 hover:text-red-500 rounded-xl transition-all cursor-pointer shadow-sm"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50 dark:bg-zinc-950 p-12 text-center rounded-3xl border border-slate-100">
                    <span className="text-3xl">🥀</span>
                    <p className="text-sm text-slate-400 mt-2 font-medium">Your starry skies are currently empty.</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 3. ADDRESSES TAB */}
            {activeTab === "addresses" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight">Shipment Address Book</h3>
                    <p className="text-xs text-slate-400 mt-1">Configure your physical drop zones.</p>
                  </div>
                  <button
                    onClick={() => setIsAddingAddress(!isAddingAddress)}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl font-display text-xs font-semibold cursor-pointer hover:bg-slate-800 transition-colors"
                  >
                    {isAddingAddress ? "Cancel" : "Add New Card"}
                  </button>
                </div>

                {isAddingAddress && (
                  <form onSubmit={handleCreateAddress} className="bg-slate-50/50 p-6 rounded-2.5xl border border-slate-100 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-display font-bold text-slate-600 block uppercase">Recipient Name</label>
                        <input
                          type="text"
                          required
                          value={newAddrName}
                          onChange={(e) => setNewAddrName(e.target.value)}
                          placeholder="Lekhya Pampana"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-display font-bold text-slate-600 block uppercase">Mobile Number</label>
                        <input
                          type="text"
                          required
                          value={newAddrPhone}
                          onChange={(e) => setNewAddrPhone(e.target.value)}
                          placeholder="9876543210"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-display font-bold text-slate-600 block uppercase">Street Address</label>
                      <input
                        type="text"
                        required
                        value={newAddrStreet}
                        onChange={(e) => setNewAddrStreet(e.target.value)}
                        placeholder="Flat 402, Lavender Skies"
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-display font-bold text-slate-600 block uppercase">City</label>
                        <input
                          type="text"
                          required
                          value={newAddrCity}
                          onChange={(e) => setNewAddrCity(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-display font-bold text-slate-600 block uppercase">State</label>
                        <input
                          type="text"
                          required
                          value={newAddrState}
                          onChange={(e) => setNewAddrState(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-display font-bold text-slate-600 block uppercase">Pin Code</label>
                        <input
                          type="text"
                          required
                          value={newAddrZip}
                          onChange={(e) => setNewAddrZip(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-primary text-white font-display text-xs font-semibold rounded-xl cursor-pointer"
                    >
                      Save Address Reference
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id}
                      className="bg-slate-50/50 p-5 rounded-2.5xl border border-slate-100 flex justify-between gap-4 h-full"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display font-black text-sm text-slate-800">{addr.name}</h4>
                          {addr.isDefault && (
                            <span className="text-[8px] bg-emerald-50 text-emerald-600 font-bold tracking-widest uppercase px-2 py-0.5 rounded border border-emerald-200">Default</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed max-w-xs pt-1">
                          {addr.street}, {addr.city}, {addr.state} - {addr.zipCode}
                        </p>
                        <span className="text-[10px] text-slate-400 font-mono block pt-1">Phone: +91 {addr.phone}</span>
                      </div>
                      {addresses.length > 1 && (
                        <button
                          onClick={() => removeAddress(addr.id)}
                          className="text-slate-400 hover:text-red-500 cursor-pointer self-start p-1 bg-white hover:bg-red-50 rounded-xl"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 4. COUPONS TAB */}
            {activeTab === "coupons" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight">Active Coupons Locker</h3>
                  <p className="text-xs text-slate-400 mt-1">Tap a card to copy active code discounts.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {coupons.map((c) => (
                    <div 
                      key={c.code}
                      onClick={() => handleCopyCoupon(c.code)}
                      className="bg-gradient-to-tr from-purple-50/60 to-pink-50/60 hover:from-purple-100/60 hover:to-pink-100/60 p-5 rounded-2.5xl border border-dashed border-primary/40 flex justify-between items-center cursor-pointer transition-colors shadow-sm"
                    >
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-extrabold tracking-widest text-[#FFF] bg-primary-dark text-white px-3 py-1 rounded">
                          {c.code}
                        </span>
                        <p className="text-[11px] text-slate-600 font-sans  pt-2.5 font-medium">{c.description}</p>
                      </div>
                      <Copy className="w-4 h-4 text-primary-dark" />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 5. HISTORY TAB */}
            {activeTab === "history" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6 animate-fade-in"
              >
                <div>
                  <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight">Dreamers History</h3>
                  <p className="text-xs text-slate-400 mt-1">These are items you looked at recently during your session exploration.</p>
                </div>

                {recentlyViewed.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recentlyViewed.map((item) => (
                      <div 
                        key={item.id}
                        className="bg-slate-50/55 dark:bg-zinc-800/50 p-4 rounded-2.5xl border border-slate-100 dark:border-zinc-800 flex items-center gap-3"
                      >
                        <img src={item.images[0]} alt="" className="w-12 h-12 object-cover rounded-xl" />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-display font-bold text-xs truncate text-slate-800 dark:text-zinc-200">{item.name}</h4>
                          <p className="text-xs font-display font-extrabold text-primary-dark mt-0.5">₹{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50 dark:bg-zinc-950 p-12 text-center rounded-3xl border border-slate-100 dark:border-zinc-800">
                    <span className="text-3xl">👓</span>
                    <p className="text-sm text-slate-400 mt-2 font-medium">No files in exploration stack yet.</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 6. HABITS & CHECKPOINTS TAB */}
            {activeTab === "rewards" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-[#A78BFA]/10 to-[#F9A8D4]/10 p-6 rounded-3xl border border-[#A78BFA]/20">
                  <div>
                    <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 flex items-center gap-2">
                      <Flame className="w-5 h-5 text-orange-500 animate-bounce" /> Citizens Streaks & Rewards
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Complete habits daily to earn XP and Coins. Redeem Coins for cash discounts!</p>
                  </div>
                  <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 p-3 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-850">
                    <div className="text-center px-2 border-r border-slate-100 dark:border-zinc-800">
                      <span className="block text-[10px] text-slate-400 font-bold uppercase">Streak</span>
                      <span className="font-display font-black text-lg text-orange-500 flex items-center gap-0.5 justify-center">
                        🔥 {streakCount} Days
                      </span>
                    </div>
                    <div className="text-center px-2 border-r border-slate-100 dark:border-zinc-800">
                      <span className="block text-[10px] text-slate-400 font-bold uppercase">Gold Coins</span>
                      <span className="font-display font-black text-lg text-yellow-500">🪙 {coins}</span>
                    </div>
                    <div className="text-center px-1">
                      <span className="block text-[10px] text-slate-400 font-bold uppercase">Level</span>
                      <span className="font-display font-black text-lg text-[#A78BFA]">Lv.{Math.floor(xp/1000)}</span>
                    </div>
                  </div>
                </div>

                {/* Level XP Progress Meter */}
                <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 p-5 rounded-2.5xl space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500">XP Progress: {xp} XP</span>
                    <span className="text-[#A78BFA]">{Math.floor(xp/1000 + 1) * 1000 - xp} XP to Level {Math.floor(xp/1000) + 1}</span>
                  </div>
                  <div className="h-3 bg-slate-100 dark:bg-zinc-950 rounded-full overflow-hidden border dark:border-zinc-800">
                    <div 
                      className="h-full bg-gradient-to-r from-[#A78BFA] to-[#F9A8D4] rounded-full transition-all duration-1000" 
                      style={{ width: `${(xp % 1000) / 10}%` }}
                    />
                  </div>
                </div>

                {/* Left Habits & Right Redeem Store */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Habits Board */}
                  <div className="bg-white dark:bg-zinc-900 p-5 rounded-2.5xl border border-slate-100 dark:border-zinc-850 space-y-4">
                    <h4 className="font-display font-bold text-sm text-slate-700 dark:text-zinc-200 border-b pb-2 flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-orange-400" /> Daily Creativity Quests
                    </h4>
                    
                    <div className="space-y-3 font-sans">
                      {[
                        { id: 'habit-1', title: 'Start a 30-min Reading Block', xpG: 120, coinG: 40, desc: 'Pick any bookstore choice and complete focused reading' },
                        { id: 'habit-2', title: 'Design/Check Study Planner Layout', xpG: 100, coinG: 30, desc: 'Organize study modules in AI planner studio' },
                        { id: 'habit-3', title: 'Customize your Stationery Hamper', xpG: 150, coinG: 60, desc: 'Mix colors and craft custom product selections' },
                      ].map((h) => {
                        const done = habitsCompleted.includes(h.id);
                        return (
                          <div 
                            key={h.id}
                            className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${done ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900' : 'bg-slate-50 border-slate-100 dark:bg-zinc-850 dark:border-zinc-800'}`}
                          >
                            <div className="space-y-0.5 pr-2">
                              <h5 className={`text-xs font-bold ${done ? 'text-emerald-800 dark:text-emerald-400 line-through' : 'text-slate-800 dark:text-zinc-200'}`}>
                                {h.title}
                              </h5>
                              <p className="text-[10px] text-slate-400">{h.desc}</p>
                              <div className="flex gap-2 pt-1 font-mono text-[9px] font-bold">
                                <span className="text-[#A78BFA]">+{h.xpG} XP</span>
                                <span className="text-yellow-500">+{h.coinG} Coins</span>
                              </div>
                            </div>
                            <button
                              disabled={done}
                              onClick={() => {
                                setHabitsCompleted([...habitsCompleted, h.id]);
                                setXp(prev => prev + h.xpG);
                                setCoins(prev => prev + h.coinG);
                                showToast(`${h.title} recorded! Earned +${h.xpG} XP & +${h.coinG} Gold Coins! 🌟`, 'success');
                              }}
                              className={`p-2 rounded-xl transition-all font-display text-[10px] font-bold shrink-0 cursor-pointer ${done ? 'bg-emerald-200 text-emerald-800 dark:bg-emerald-850' : 'bg-primary text-white hover:opacity-90'}`}
                            >
                              {done ? <CheckCircle2 className="w-4 h-4 text-emerald-800 dark:text-emerald-400" /> : 'Log Done'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Redeem Coupon Store */}
                  <div className="bg-white dark:bg-zinc-900 p-5 rounded-2.5xl border border-slate-100 dark:border-zinc-850 space-y-4">
                    <h4 className="font-display font-bold text-sm text-slate-700 dark:text-zinc-200 border-b pb-2 flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-500" /> Coin Exchange & Coupons
                    </h4>
                    
                    <div className="space-y-3 font-sans text-xs">
                      {[
                        { code: 'COIN50', desc: 'Flat ₹50 Storewide Discount Coupon', cost: 150 },
                        { code: 'COIN100', desc: 'Flat ₹100 Storewide Discount Coupon', cost: 250 },
                        { code: 'LUCKYBOX', desc: 'Free stationery item surprise in cart', cost: 350 },
                      ].map((cp) => {
                        const inHistory = claimedRewardCoupons.includes(cp.code);
                        return (
                          <div 
                            key={cp.code}
                            className="p-3 bg-pink-50/20 dark:bg-zinc-850 rounded-2xl border border-pink-100/30 flex items-center justify-between"
                          >
                            <div className="space-y-1">
                              <span className="font-mono font-bold text-[#A78BFA] dark:text-zinc-300 text-xs tracking-wider bg-slate-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                                {cp.code}
                              </span>
                              <p className="text-[10px] text-slate-500">{cp.desc}</p>
                              <div className="text-[10px] text-slate-400 font-medium">Cost: <span className="text-yellow-600 font-extrabold">🪙 {cp.cost} Coins</span></div>
                            </div>
                            <button
                              disabled={inHistory}
                              onClick={() => {
                                if (coins < cp.cost) {
                                  showToast("Aww! You do not have enough Gold Coins yet! Complete tasks to earn more! 🪙", 'error');
                                  return;
                                }
                                setCoins(prev => prev - cp.cost);
                                setClaimedRewardCoupons([...claimedRewardCoupons, cp.code]);
                                showToast(`Redeemed ${cp.code}! Check your Clipboard and enter it during checkout! 🎉`, 'success');
                              }}
                              className={`px-3 py-2 rounded-xl text-[10px] font-display font-black transition-all ${inHistory ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-secondary text-white hover:scale-105'}`}
                            >
                              {inHistory ? 'CLAIMED' : 'REDEEM CODE'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* 7. DREAM BOOKSHELF */}
            {activeTab === "bookshelf" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-sky-400" /> Build Your Dream Bookshelf
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Organize books you read, finished or dream of collecting on physical visual planks.</p>
                  </div>
                  
                  <button
                    onClick={() => setShelfModalOpen(true)}
                    className="w-full sm:w-auto bg-[#A78BFA] hover:opacity-90 text-white font-display font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 justify-center"
                  >
                    <Plus className="w-4 h-4" /> Add Book to Planks
                  </button>
                </div>

                {/* The 3 Shelves */}
                {['Reading Now', 'Want to Read', 'Finished'].map((shelfCat) => {
                  const shelfBooks = bookshelf.filter(b => b.category === shelfCat);
                  return (
                    <div key={shelfCat} className="space-y-2">
                      <span className="text-xs font-display font-black text-slate-500 uppercase tracking-widest pl-2">
                        🌟 {shelfCat} ({shelfBooks.length})
                      </span>
                      
                      {/* Visual wooden shelf plank */}
                      <div className="bg-amber-100/30 dark:bg-amber-950/20 border border-amber-600/10 shadow-inner rounded-2.5xl p-5 min-h-[160px] flex flex-wrap items-end gap-6 relative">
                        {shelfBooks.length > 0 ? (
                          shelfBooks.map((b) => (
                            <div 
                              key={b.id} 
                              className="group relative flex flex-col items-center hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                            >
                              {/* Physical Book Spine */}
                              <div className={`w-10 h-32 bg-gradient-to-r ${b.spineColor || 'from-[#FFDEE9] to-[#B5FFFC]'} rounded shadow-lg border-l-2 border-white/40 flex flex-col justify-between p-1 text-center`}>
                                <div className="text-[7px] text-slate-800 font-mono font-black break-words select-none leading-tight pt-1">
                                  {b.title}
                                </div>
                                <span className="text-[6px] text-white/80 font-black tracking-widest leading-none pb-1 uppercase font-display">
                                  P.P.
                                </span>
                              </div>
                              
                              {/* Hover drop action */}
                              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/90 text-white p-2 rounded-lg text-[9px] -top-14 z-20 space-y-1 text-center font-display w-24 shadow-2xl">
                                <p className="font-bold font-sans truncate">{b.title}</p>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const nextCat = shelfCat === 'Reading Now' ? 'Finished' : 'Reading Now';
                                    setBookshelf(prev => prev.map(book => book.id === b.id ? { ...book, category: nextCat } : book));
                                    showToast(`Moved ${b.title} to ${nextCat}!`, 'success');
                                  }}
                                  className="block w-full bg-[#A78BFA] text-white text-[8px] py-1 rounded"
                                >
                                  Move to {shelfCat === 'Reading Now' ? 'Finished' : 'Reading Now'}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setBookshelf(prev => prev.filter(book => book.id !== b.id));
                                    showToast(`Removed from Bookshelf!`, 'info');
                                  }}
                                  className="block w-full bg-red-500 text-white text-[8px] py-1 rounded"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="w-full flex items-center justify-center py-6 text-slate-400 font-sans text-xs">
                            This shelf is currently empty. Bring books from the bookstore!
                          </div>
                        )}
                        {/* Shelf shadow bottom edge */}
                        <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-amber-600/40 via-amber-700/60 to-amber-600/40 shadow rounded-b-2.5xl" />
                      </div>
                    </div>
                  );
                })}

                {/* Add Book Modal Overlay */}
                {shelfModalOpen && (
                  <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-zinc-900 border border-slate-100 p-6 rounded-3xl max-w-sm w-full space-y-4 shadow-2xl">
                      <div className="flex justify-between items-center pb-2 border-b">
                        <span className="font-display font-bold text-slate-800 dark:text-zinc-200">Catalog selectors</span>
                        <button onClick={() => setShelfModalOpen(false)}>
                          <X className="w-4 h-4 text-slate-400" />
                        </button>
                      </div>

                      <div className="space-y-3 font-sans text-xs">
                        <div>
                          <label className="block text-slate-500 mb-1 font-bold">Search and pick book:</label>
                          <input 
                            type="text" 
                            placeholder="Enter book title (e.g. Rich Dad, Wings of Fire)" 
                            value={searchBookTerm}
                            onChange={(e) => {
                              setSearchBookTerm(e.target.value);
                              // Lookup book list from existing data
                              const found = productsData.find(p => p.name.toLowerCase().includes(e.target.value.toLowerCase()));
                              if (found) {
                                setSelectedBookForShelf(found);
                              }
                            }}
                            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs outline-none"
                          />
                          {selectedBookForShelf && (
                            <div className="text-[10px] text-[#A78BFA] pt-1.5 font-bold">
                              ✓ Auto-matched: {selectedBookForShelf.name} by {selectedBookForShelf.brand || 'Unsolved Brand'}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-slate-500 mb-1 font-bold">Select Plank:</label>
                          <select 
                            value={newShelfCat} 
                            onChange={(e) => setNewShelfCat(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs outline-none"
                          >
                            <option>Reading Now</option>
                            <option>Want to Read</option>
                            <option>Finished</option>
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const title = selectedBookForShelf ? selectedBookForShelf.name : (searchBookTerm || "Aesthetic Journal");
                          const spineColors = ['from-purple-400 to-purple-500', 'from-pink-400 to-pink-500', 'from-sky-400 to-sky-500', 'from-emerald-400 to-emerald-500', 'from-orange-400 to-orange-500'];
                          const randomSpine = spineColors[Math.floor(Math.random() * spineColors.length)];
                          
                          setBookshelf(prev => [
                            ...prev, 
                            { 
                              id: `custom-book-${Date.now()}`, 
                              title, 
                              category: newShelfCat, 
                              cover: selectedBookForShelf ? selectedBookForShelf.images[0] : 'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
                              spineColor: randomSpine
                            }
                          ]);
                          showToast(`Added ${title} to ${newShelfCat}! 📚`, 'success');
                          setSearchBookTerm("");
                          setSelectedBookForShelf(null);
                          setShelfModalOpen(false);
                        }}
                        className="w-full bg-[#A78BFA] text-white py-2.5 rounded-xl text-xs font-display font-bold transition-all hover:opacity-95"
                      >
                        Place on Spine Plank
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* 8. CURATED HAMPER BOX CREATOR */}
            {activeTab === "hamper" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight flex items-center gap-2">
                    <Gift className="w-5 h-5 text-secondary" /> Build Your Custom Stationery Box
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Design, pack and write letters for custom pastel hampers, complete with customized shredding paper!</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Controls */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Size selectors */}
                    <div className="space-y-2">
                      <span className="text-xs font-display font-black text-slate-400 uppercase tracking-widest">Step 1: Choose Luxury Box Size</span>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { size: 'small', title: 'Cozy Mini', price: 199, items: 'Fits 2 items', color: 'bg-[#F9A8D4]' },
                          { size: 'medium', title: 'Planner Kit', price: 299, items: 'Fits 4 items', color: 'bg-[#A78BFA]' },
                          { size: 'large', title: 'Kreative Box', price: 499, items: 'Fits 8 items', color: 'bg-sky-400' },
                        ].map((sz) => (
                          <div 
                            key={sz.size}
                            onClick={() => setBoxSize(sz.size as any)}
                            className={`p-4 rounded-2.5xl cursor-pointer border text-center transition-all ${boxSize === sz.size ? 'ring-2 ring-primary bg-[#FFFDF8] dark:bg-zinc-850 shadow-md border-primary-dark/30' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'}`}
                          >
                            <span className="block text-xs font-bold text-slate-700 dark:text-zinc-200">{sz.title}</span>
                            <span className="block text-xs font-extrabold text-primary-dark mt-1">₹{sz.price}</span>
                            <span className="block text-[8px] text-slate-400 font-sans mt-0.5">{sz.items}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Filler options */}
                    <div className="space-y-2">
                      <span className="text-xs font-display font-black text-slate-400 uppercase tracking-widest">Step 2: Choose Shredding filler paper style</span>
                      <div className="flex gap-4">
                        {[
                          { key: 'pink', colorBg: 'bg-[#F9A8D4]', title: 'Pastel Pink' },
                          { key: 'mint', colorBg: 'bg-teal-300', title: 'Mint Green' },
                          { key: 'lavender', colorBg: 'bg-[#A78BFA]', title: 'Sweet Lavender' },
                          { key: 'kraft', colorBg: 'bg-amber-300', title: 'Natural Kraft' },
                        ].map((fil) => (
                          <div 
                            key={fil.key}
                            onClick={() => setFillerColor(fil.key as any)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border cursor-pointer text-xs ${fillerColor === fil.key ? 'bg-[#FFF] shadow ring-2 ring-primary/40 text-slate-800' : 'bg-slate-50 text-slate-500'}`}
                          >
                            <span className={`w-3.5 h-3.5 rounded-full ${fil.colorBg}`} />
                            <span className="text-[10px] font-sans font-bold">{fil.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stationery selection */}
                    <div className="space-y-2">
                      <span className="text-xs font-display font-black text-slate-400 uppercase tracking-widest">Step 3: Select up to 4 stationery items</span>
                      <div className="grid grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-2">
                        {productsData.filter(p => p.category === 'Stationery' || p.category === 'Art Supplies').map((item) => {
                          const added = chosenStationeryIds.includes(item.id);
                          return (
                            <div 
                              key={item.id}
                              onClick={() => {
                                if (added) {
                                  setChosenStationeryIds(p => p.filter(id => id !== item.id));
                                } else {
                                  if (chosenStationeryIds.length >= 4) {
                                    showToast("Limit reached! Choose up to 4 lovely items for box balance.", 'info');
                                    return;
                                  }
                                  setChosenStationeryIds([...chosenStationeryIds, item.id]);
                                }
                              }}
                              className={`p-2.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-2 ${added ? 'bg-indigo-50/60 border-primary ring-1 ring-primary/30' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'}`}
                            >
                              <img src={item.images[0]} alt="" className="w-10 h-10 object-cover rounded-md" />
                              <div className="min-w-0 flex-1">
                                <h5 className="font-bold text-[10px] truncate text-slate-700 dark:text-zinc-200">{item.name}</h5>
                                <span className="text-[10px] text-primary-dark font-extrabold">₹{item.price}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Card Writing */}
                    <div className="space-y-1">
                      <span className="text-xs font-display font-black text-slate-400 uppercase tracking-widest block">Step 4: Custom Gift Card Message</span>
                      <textarea
                        rows={2}
                        placeholder="Write a warm note to your special ones (e.g. Happy Birthday to the most creative soul!)"
                        value={cardMessage}
                        onChange={(e) => setCardMessage(e.target.value)}
                        className="w-full bg-[#FFFDF8] dark:bg-zinc-950 border border-editorial-border/60 p-3 rounded-2xl text-xs font-sans outline-none focus:ring-1 focus:ring-[#A78BFA]"
                      />
                    </div>
                  </div>

                  {/* Right Assembly Preview */}
                  <div className="lg:col-span-5 bg-slate-50/50 dark:bg-zinc-850 p-5 rounded-3xl border border-slate-100 dark:border-zinc-800 space-y-4">
                    <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-widest border-b pb-2">3D Box Assembly Preview</h4>
                    
                    {/* Visual box wrapper representation */}
                    <div className="aspect-video bg-gradient-to-tr from-purple-100 to-pink-100 dark:from-indigo-950 dark:to-rose-950 rounded-2xl flex flex-col justify-between p-4 border border-indigo-200/40 relative overflow-hidden">
                      <div className="z-10">
                        <span className="text-[10px] bg-white/90 text-slate-700 font-extrabold px-3 py-1 rounded-full border uppercase shadow-sm">
                          {boxSize === 'small' ? 'Cozy Mini Box' : boxSize === 'medium' ? 'Planner Box' : 'Kreative kit'}
                        </span>
                      </div>
                      
                      {/* Shredding mockup strip */}
                      <div className="absolute inset-x-0 bottom-0 h-10 flex gap-1 opacity-65 z-0 pb-1 px-4 items-end">
                        {Array.from({ length: 40 }).map((_, i) => (
                          <span 
                            key={i} 
                            style={{ height: `${20 + Math.sin(i) * 10}px` }} 
                            className={`w-1 rounded-full ${fillerColor === 'pink' ? 'bg-[#F9A8D4]' : fillerColor === 'mint' ? 'bg-teal-300' : fillerColor === 'lavender' ? 'bg-[#A78BFA]' : 'bg-amber-300'}`} 
                          />
                        ))}
                      </div>

                      <div className="z-15 flex justify-between items-end">
                        <span className="font-display font-black text-sm text-slate-700 dark:text-zinc-200 uppercase tracking-widest">Pastel Pages</span>
                        <div className="text-right">
                          <span className="text-[9px] block text-slate-400">Total Items Packed:</span>
                          <span className="font-mono text-xs font-black text-[#A78BFA]">{chosenStationeryIds.length} Packed</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 border-t pt-2.5 font-sans text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Luxury Cardboard Box:</span>
                        <span className="font-extrabold text-[#2D2D2D] dark:text-zinc-100">₹{boxSize === 'small' ? 199 : boxSize === 'medium' ? 299 : 499}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Shredding Filler Premium:</span>
                        <span className="font-bold text-emerald-600">FREE</span>
                      </div>
                      {chosenStationeryIds.map(id => {
                        const product = productsData.find(p => p.id === id);
                        return (
                          <div key={id} className="flex justify-between text-[11px] text-slate-400">
                            <span className="truncate max-w-[200px]">{product?.name}</span>
                            <span>₹{product?.price}</span>
                          </div>
                        );
                      })}
                      
                      <div className="flex justify-between border-t pt-2 font-display text-base font-black">
                        <span className="text-slate-800 dark:text-zinc-300">Total Hamper Price:</span>
                        <span className="text-primary-dark">
                          ₹{(boxSize === 'small' ? 199 : boxSize === 'medium' ? 299 : 499) + 
                            chosenStationeryIds.reduce((acc, id) => acc + (productsData.find(p => p.id === id)?.price || 0), 0)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const price = (boxSize === 'small' ? 199 : boxSize === 'medium' ? 299 : 499) + 
                          chosenStationeryIds.reduce((acc, id) => acc + (productsData.find(p => p.id === id)?.price || 0), 0);
                        
                        // Add package item to Cart
                        addToCart({
                          id: `custom-hamper-${Date.now()}`,
                          name: `Creative Stationery Hamper (${boxSize.toUpperCase()} Size)`,
                          price: price,
                          originalPrice: price + 150,
                          rating: 5,
                          reviewCount: 1,
                          stock: 99,
                          images: ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=300'],
                          category: 'Gifts & Subscription Boxes',
                          subcategory: 'Custom Boxes',
                          description: `A custom-packed stationery box containing ${chosenStationeryIds.length} unique items. Filler: ${fillerColor} shredding paper. Greetings: ${cardMessage || 'None'}`,
                          details: [`Size: ${boxSize.toUpperCase()}`, `Filler: ${fillerColor}`, `Gift Message: ${cardMessage || 'None'}`],
                          brand: 'Pastel Curated'
                        }, 1);
                        showToast(`Beautiful Stationery Hamper packed and placed in your cart! 🛍️`, 'success');
                        
                        // Reset hamper selector
                        setChosenStationeryIds([]);
                        setCardMessage("");
                      }}
                      className="w-full bg-[#A78BFA] hover:bg-opacity-95 text-white font-display font-black text-xs py-3 rounded-2xl shadow transition-all"
                    >
                      Assemble & Add Hamper to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 9. AI CREATIVE STUDIO (Personality Quiz & Desk Setup Architect) */}
            {activeTab === "studio" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-display font-black text-xl text-slate-800 dark:text-zinc-100 tracking-tight flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" /> Citizens AI Creative Space
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Generate beautiful hourly study schedules, test cozy aesthetic desks, or take animal quizzes!</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left: AI Study Planner Generator */}
                  <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 p-5 rounded-2.5xl space-y-4">
                    <h4 className="font-display font-bold text-sm text-slate-700 dark:text-zinc-200 border-b pb-2 flex items-center gap-1.5">
                      <BookMarked className="w-4 h-4 text-[#A78BFA]" /> Study Schedule Planner Generator
                    </h4>

                    <div className="space-y-3 font-sans text-xs">
                      <div>
                        <label className="block text-slate-500 mb-1 font-bold">Focus Subject Topic:</label>
                        <input
                          type="text"
                          placeholder="e.g. UPSC Prelims Hist, Coding React, kids stem..."
                          value={plannerTopic}
                          onChange={(e) => setPlannerTopic(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 p-2.5 rounded-xl text-xs outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-500 mb-1 font-bold">Aesthetic layout style:</label>
                        <select
                          value={plannerGoal}
                          onChange={(e) => setPlannerGoal(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs outline-none"
                        >
                          <option>Bullet Journal Mode</option>
                          <option>UPSC Intense Marathon</option>
                          <option>Aesthetic Kids STEM</option>
                          <option>Creative Pastel Bulleting</option>
                        </select>
                      </div>

                      <button
                        onClick={() => {
                          if (!plannerTopic.trim()) {
                            showToast("Please specify focus topic first!", "info");
                            return;
                          }
                          // Mock schedule builder blocks
                          setGeneratedPlan([
                            { time: "09:00 AM", task: `Aesthetic journal goal mapping of ${plannerTopic}`, done: false },
                            { time: "11:30 AM", task: `Active recall study loop and card tagging`, done: false },
                            { time: "02:00 PM", task: `Kids/Self-directed worksheet reading checkpoint`, done: false },
                            { time: "04:30 PM", task: `Art-therapy break - sketchbook exercise`, done: false },
                          ]);
                          showToast("Custom schedule maps built successfully! ⏱️", 'success');
                        }}
                        className="w-full bg-primary text-white py-2.5 rounded-xl text-xs font-display font-medium"
                      >
                        Generate Study Schedule map
                      </button>
                    </div>

                    {/* Display plan with checkboxes */}
                    {generatedPlan && (
                      <div className="space-y-2 bg-slate-50 p-4 rounded-xl font-sans text-xs border border-dashed border-primary/20">
                        <span className="font-bold text-[10px] uppercase text-primary-dark">Planned Study Intervals:</span>
                        <div className="space-y-1.5 pt-1">
                          {generatedPlan.map((p, idx) => (
                            <div key={idx} className="flex items-center gap-2 justify-between">
                              <span className="text-[10px] text-slate-400 font-bold">{p.time}</span>
                              <span className={`text-[11px] truncate max-w-[200px] ${p.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>{p.task}</span>
                              <input 
                                type="checkbox" 
                                checked={p.done}
                                onChange={() => {
                                  setGeneratedPlan(prev => prev?.map((item, id) => id === idx ? { ...item, done: !item.done } : item) || null);
                                  showToast("Aesthetic milestone checked off!", "success");
                                }}
                                className="accent-primary" 
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: Space Architecture & Personality Quiz */}
                  <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-850 p-5 rounded-2.5xl space-y-4">
                    <h4 className="font-display font-bold text-sm text-slate-700 dark:text-zinc-200 border-b pb-2 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-secondary" /> Kawaii Personality Quiz
                    </h4>

                    {quizResult ? (
                      <div className="text-center p-4 space-y-3 font-sans">
                        <span className="text-4xl">🌸</span>
                        <h5 className="font-display font-extrabold text-sm text-primary">Result: {quizResult}</h5>
                        <p className="text-[11px] text-slate-500">
                          {quizResult.includes("Panda") 
                            ? "You are deeply structured, analytical and highly cataloged. We recommend premium black leather journals and engineering planners." 
                            : "You love colorful pastel layouts, cute bunny stamps, washi tape packs, and deep visual note aesthetic maps!"}
                        </p>
                        <button
                          onClick={() => {
                            setQuizStep(1);
                            setQuizResult(null);
                          }}
                          className="bg-slate-100 text-slate-700 font-medium text-xs px-4 py-2 rounded-xl"
                        >
                          Retake Quiz
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4 font-sans text-xs">
                        {quizStep === 1 && (
                          <div className="space-y-2">
                            <p className="font-bold text-slate-600">Q1. What is your absolute perfect desk accessory?</p>
                            <div className="space-y-1.5">
                              {["Cute pastel bunny sticky notes", "Heavy black metal pen stand", "Aesthetic botanical bookmark"].map((ans) => (
                                <button
                                  key={ans}
                                  onClick={() => {
                                    setQuizAnswers({ ...quizAnswers, 1: ans });
                                    setQuizStep(2);
                                  }}
                                  className="w-full text-left p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl"
                                >
                                  {ans}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {quizStep === 2 && (
                          <div className="space-y-2">
                            <p className="font-bold text-slate-600">Q2. How long do you usually read in one single turn?</p>
                            <div className="space-y-1.5">
                              {["Cozy 10 mins before cozy sleep", "Deep 3 hours intense focus", "Variable, when coffee is hot"].map((ans) => (
                                <button
                                  key={ans}
                                  onClick={() => {
                                    setQuizAnswers({ ...quizAnswers, 2: ans });
                                    // Evaluate results immediately
                                    if (ans.includes("intense")) {
                                      setQuizResult("Structured Focused Panda 🪙");
                                    } else {
                                      setQuizResult("Dreamy Pastel Bunny 🌸");
                                    }
                                  }}
                                  className="w-full text-left p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl"
                                >
                                  {ans}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
};
