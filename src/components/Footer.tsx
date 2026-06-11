import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from './Toast';
import { 
  BookOpen, 
  Instagram, 
  Twitter, 
  Heart, 
  Send, 
  ShieldCheck, 
  Sparkles,
  Search
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showToast(`Sweet! Thank you for subscribing with ${email}`, 'info');
    setEmail("");
  };

  return (
    <footer className="bg-editorial-bg dark:bg-[#121210] border-t border-editorial-border dark:border-zinc-800 transition-colors">
      {/* Editorial Feature Bar top slice */}
      <div className="border-b border-editorial-border/60 dark:border-zinc-800 py-6 mb-12 bg-editorial-bg/60 dark:bg-zinc-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-editorial-border/60">
          <div className="flex items-center justify-center gap-4 py-2 md:py-0">
            <div className="bg-white dark:bg-zinc-900 p-2 rounded-full shadow-sm text-primary">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-[#2D2D2D] dark:text-zinc-300">Free Shipping Over ₹999</span>
          </div>
          <div className="flex items-center justify-center gap-4 py-2 md:py-0">
            <div className="bg-white dark:bg-zinc-900 p-2 rounded-full shadow-sm text-secondary">
              <Sparkles className="w-4 h-4 animate-pulse-slow" />
            </div>
            <span className="text-sm font-medium text-[#2D2D2D] dark:text-zinc-300">Premium Gift Wrapping</span>
          </div>
          <div className="flex items-center justify-center gap-4 py-2 md:py-0">
            <div className="bg-white dark:bg-zinc-900 p-2 rounded-full shadow-sm text-accent">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-[#2D2D2D] dark:text-zinc-300">24/7 Expert Support</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Logo & Info column */}
          <div className="col-span-1 lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-sm">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-lg text-slate-800 dark:text-zinc-100">
                Pastel <span className="text-primary-dark">Pages</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-zinc-400 font-sans leading-relaxed">
              Where stories spin into life and cute designs prompt magical ideas. We gather handselected books, premium paper goods, art tools, and cozy accessories designed to brighten up your desk space.
            </p>
            
            {/* Social Grid */}
            <div className="flex items-center gap-3">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-center text-slate-500 hover:text-pink-500 hover:border-pink-300 dark:text-zinc-400 transition-colors cursor-pointer"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://pinterest.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-center text-slate-500 hover:text-red-500 hover:border-red-300 dark:text-zinc-400 transition-colors cursor-pointer"
                aria-label="Follow us on Pinterest"
              >
                {/* Custom P icon or Twitter as fallback */}
                <Sparkles className="w-4 h-4 text-secondary" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center justify-center text-slate-500 hover:text-indigo-400 hover:border-indigo-200 dark:text-zinc-400 transition-colors cursor-pointer"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick shop links col */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm tracking-widest text-slate-700 dark:text-zinc-300 uppercase">
              Shop Categories
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/shop?category=Books" className="text-sm text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors">
                  📚 Literary Books
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Stationery" className="text-sm text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors">
                  ✏️ Cozy Stationery
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Art%20Supplies" className="text-sm text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors">
                  🎨 Art Supplies
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Kawaii%20Collection" className="text-sm text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors">
                  🎀 Kawaii Boutique
                </Link>
              </li>
            </ul>
          </div>

          {/* Client help column */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm tracking-widest text-slate-700 dark:text-zinc-300 uppercase">
              Customer Sanctuary
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/dashboard?tab=orders" className="text-sm text-slate-500 dark:text-zinc-400 hover:text-primary transition-colors">
                  Track My Orders
                </Link>
              </li>
              <li>
                <span className="text-sm text-slate-500 dark:text-zinc-400 cursor-help hover:text-slate-700">
                  Secure Return Policy
                </span>
              </li>
              <li>
                <span className="text-sm text-slate-500 dark:text-zinc-400 cursor-help hover:text-slate-700">
                  FAQs & Support
                </span>
              </li>
              <li>
                <Link to="/admin" className="text-xs py-1 px-2.5 rounded bg-amber-50 dark:bg-zinc-900 text-amber-700 dark:text-amber-500 inline-block font-mono">
                  🔑 Staff Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter col */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm tracking-widest text-slate-700 dark:text-zinc-300 uppercase">
              Blooming Letters
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 font-sans leading-relaxed">
              Join the club! We email nice reviews, cute moodboards, exclusive coupons, and catalog arrivals.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.cozy.email@gmail.com"
                className="flex-1 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs px-3.5 py-2.5 rounded-xl text-slate-800"
              />
              <button 
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white p-2.5 rounded-xl transition-all cursor-pointer shadow-md shadow-primary/20 flex items-center justify-center flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="border-t border-editorial-border/60 dark:border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-zinc-500">
          <div className="flex items-center gap-1.5 mb-4 sm:mb-0">
            <span>© 2026 Pastel Pages. Inspired by Cozy Libraries. Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse-slow" />
            <span>& Creativity.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Razorpay SSL Secure
            </span>
            <span>All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
