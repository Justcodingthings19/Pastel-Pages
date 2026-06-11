import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsData } from '../data/products';
import { useStore } from '../store';
import { useToast } from './Toast';
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  ShoppingBag, 
  ArrowRight,
  BookOpen,
  ArrowUpRight,
  Command
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  matchedProducts?: typeof productsData;
  actions?: { label: string; action: () => void }[];
}

export const ChatBot: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useStore();
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Hello, dreamer! Welcome to Pastel Pages. 🌸 I am your cozy reading & planning guide. What magical item or book can I help you find today? \n\nYou can ask me things like 'cute pink journals under ₹500' or 'recommend some manga'!"
    }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const parseQuery = (text: string) => {
    const query = text.toLowerCase();
    let matches = [...productsData];

    // Category parsing
    if (query.includes("notebook") || query.includes("journal") || query.includes("diary")) {
      matches = matches.filter(p => p.category.toLowerCase().includes("stationery") || p.category.toLowerCase().includes("kawaii"));
    } else if (query.includes("pen") || query.includes("pencil")) {
      matches = matches.filter(p => p.name.toLowerCase().includes("pen") || p.subcategory.toLowerCase().includes("pens"));
    } else if (query.includes("book") || query.includes("manga") || query.includes("novel") || query.includes("habits") || query.includes("math")) {
      matches = matches.filter(p => p.category.toLowerCase() === "books" || p.subcategory.toLowerCase() === "manga");
    } else if (query.includes("art") || query.includes("paint") || query.includes("watercolor") || query.includes("marker")) {
      matches = matches.filter(p => p.category.toLowerCase().includes("art") || p.category.toLowerCase().includes("kawaii"));
    } else if (query.includes("toy") || query.includes("block") || query.includes("kid") || query.includes("forest")) {
      matches = matches.filter(p => p.category.toLowerCase().includes("kids"));
    } else if (query.includes("accessory") || query.includes("light") || query.includes("stand") || query.includes("bookmark")) {
      matches = matches.filter(p => p.category.toLowerCase().includes("reading"));
    } else if (query.includes("box") || query.includes("subscription") || query.includes("gift")) {
      matches = matches.filter(p => p.category.toLowerCase().includes("gift"));
    }

    // Color parsing
    if (query.includes("pink") || query.includes("rose")) {
      matches = matches.filter(p => 
        p.name.toLowerCase().includes("pink") || 
        p.name.toLowerCase().includes("velvet") || 
        p.description.toLowerCase().includes("pink") ||
        p.description.toLowerCase().includes("bunny") || 
        p.name.toLowerCase().includes("washi")
      );
    } else if (query.includes("blue") || query.includes("sky")) {
      matches = matches.filter(p => p.name.toLowerCase().includes("blue") || p.description.toLowerCase().includes("blue"));
    } else if (query.includes("lavender") || query.includes("purple") || query.includes("pastel")) {
      matches = matches.filter(p => p.name.toLowerCase().includes("pastel") || p.description.toLowerCase().includes("pastel") || p.name.toLowerCase().includes("velvet"));
    }

    // Price parsing: e.g. "under 500", "below 1000"
    const parsedPriceMatch = query.match(/under\D*(\d+)/) || query.match(/below\D*(\d+)/);
    if (parsedPriceMatch && parsedPriceMatch[1]) {
      const limit = parseInt(parsedPriceMatch[1]);
      matches = matches.filter(p => p.price <= limit);
    }

    return matches;
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal;
    setInputVal("");

    setMessages(prev => [...prev, { sender: 'user', text: userText }]);

    // Smart reply parsing latency simulations
    setTimeout(() => {
      const query = userText.toLowerCase();
      let replyText = "";
      let matchedItems: typeof productsData = [];

      // Pre-packed prompt responses
      if (query.includes("coupon") || query.includes("discount") || query.includes("code")) {
        replyText = "How delightful! 🏷️ You can use the code **PASTEL15** at checkout to instantly save 15% on your sweet items! Spends above ₹800? Unlock ₹150 off with **STORIESBEGIN**.";
      } else if (query.includes("pink") && query.includes("notebook") || query.includes("journal") && query.includes("under")) {
        matchedItems = parseQuery(userText);
        if (matchedItems.length > 0) {
          replyText = `I searched our garden and found ${matchedItems.length} cute matches matching your query: ✨`;
        } else {
          replyText = "I couldn't find exact matches under that criteria, but our **Cozy Linen Bullet Journal** (₹799) or **Pastel Velvet Gel Pens** (₹399) would look absolutely dreamy together! 🌸";
        }
      } else {
        matchedItems = parseQuery(userText);
        if (matchedItems.length > 0 && query.length > 3) {
          replyText = `Oh, absolutely! I matched these creative essentials for you: 🎨`;
        } else if (query.includes("hello") || query.includes("hi")) {
          replyText = "Hello sweet designer! How can Pastel Pages inspire you today? Book curations, aesthetic planners, or kawaii stickers?";
        } else {
          replyText = "I love searching for items! I didn't catch the exact keyword, but here are some of our cozy best-sellers to lift your mood: 💫";
          matchedItems = productsData.filter(p => p.isBestSeller).slice(0, 3);
        }
      }

      setMessages(prev => [...prev, {
        sender: 'bot',
        text: replyText,
        matchedProducts: matchedItems.length > 0 ? matchedItems : undefined
      }]);
    }, 600);
  };

  const handleSuggestion = (text: string) => {
    setInputVal(text);
    // Directly submit
    setTimeout(() => {
      setInputVal("");
      setMessages(prev => [...prev, { sender: 'user', text }]);
      setTimeout(() => {
        let matched = parseQuery(text);
        let resp = `Here are the matching items under ₹500: 🎉`;
        if (text.includes("manga")) {
          matched = productsData.filter(p => p.subcategory.toLowerCase() === "manga" || p.category.toLowerCase() === "books");
          resp = "Ah, comics & graphic arts! Check out our featured manga edition: 📖";
        } else if (text.includes("gift")) {
          matched = productsData.filter(p => p.category.toLowerCase().includes("gift"));
          resp = "Of course! Subscription bundles are fantastic. These are curations prepared by our local readers: 🎁";
        }
        setMessages(prev => [...prev, {
          sender: 'bot',
          text: resp,
          matchedProducts: matched.length > 0 ? matched : undefined
        }]);
      }, 500);
    }, 100);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      
      {/* Absolute Trigger button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all cursor-pointer z-40 border border-white/20"
            aria-label="Ask Customer Guide"
            id="chatbot-trigger-btn"
          >
            <div className="relative">
              <MessageCircle className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-sky-300 rounded-full animate-pulse" />
            </div>
            <span className="text-xs font-display font-semibold select-none">Aesthetic Guide</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Bot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-80 sm:w-96 bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-zinc-800 flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 px-5 py-4 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-primary-dark shadow-sm">
                  <BookOpen className="w-4 h-4 animate-float" />
                </div>
                <div>
                  <h3 className="text-xs font-display font-bold text-slate-800 dark:text-zinc-100 uppercase tracking-wider flex items-center gap-1">
                    Pastel Assistant <Sparkles className="w-3 h-3 text-secondary" />
                  </h3>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" /> Ready to recommend
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 px-2.5 rounded-lg bg-white/60 dark:bg-zinc-800 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Conversation Scroll area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-zinc-950/20"
            >
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${m.sender === 'user' ? 'bg-primary text-white font-medium' : 'bg-white dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 shadow-sm border border-slate-100 dark:border-zinc-800'}`}>
                    <p className="whitespace-pre-line font-sans">{m.text}</p>

                    {/* Matched product list card in bot reply */}
                    {m.matchedProducts && (
                      <div className="mt-3 space-y-2 border-t border-dashed border-slate-100 dark:border-zinc-700 pt-2.5">
                        {m.matchedProducts.map((p) => (
                          <div 
                            key={p.id}
                            className="bg-slate-50 dark:bg-zinc-900 rounded-xl p-2 flex items-center gap-2 shadow-inner hover:bg-slate-100 transition-colors"
                          >
                            <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-slate-800 dark:text-zinc-200 truncate text-[11px] leading-tight">
                                {p.name}
                              </h4>
                              <p className="font-display font-medium text-xs text-primary-dark">
                                ₹{p.price}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                addToCart(p, 1);
                                showToast(`Added ${p.name} to cart!`, 'cart');
                              }}
                              className="p-1.5 bg-primary/20 hover:bg-primary text-primary-dark hover:text-white rounded-lg transition-colors cursor-pointer flex items-center justify-center flex-shrink-0"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Ready suggestions prompts */}
              {messages.length === 1 && (
                <div className="pt-2 space-y-2.5">
                  <span className="text-[10px] text-slate-400 font-display font-semibold uppercase tracking-wider block">
                    Tap a query:
                  </span>
                  <div className="flex flex-col gap-1.5 align-start">
                    <button 
                      onClick={() => handleSuggestion("pink notebook under ₹500")}
                      className="text-left text-[11px] text-slate-600 hover:text-primary hover:border-primary/40 bg-white border border-slate-200 dark:border-zinc-800 p-2 rounded-xl transition-all cursor-pointer font-medium flex items-center justify-between"
                    >
                      <span>🌸 Show pink notebooks under ₹500</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-300" />
                    </button>
                    <button 
                      onClick={() => handleSuggestion("recommend some manga")}
                      className="text-left text-[11px] text-slate-600 hover:text-primary hover:border-primary/40 bg-white border border-slate-200 dark:border-zinc-800 p-2 rounded-xl transition-all cursor-pointer font-medium flex items-center justify-between"
                    >
                      <span>📖 Recommend a comfortable Manga</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-300" />
                    </button>
                    <button 
                      onClick={() => handleSuggestion("mystery subscription box")}
                      className="text-left text-[11px] text-slate-600 hover:text-primary hover:border-primary/40 bg-white border border-slate-200 dark:border-zinc-800 p-2 rounded-xl transition-all cursor-pointer font-medium flex items-center justify-between"
                    >
                      <span>🎁 Show me reading subscription boxes</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-300" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form footer */}
            <form onSubmit={handleSend} className="p-3 bg-white dark:bg-zinc-900 border-t border-slate-100 dark:border-zinc-800 flex gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask me: 'washi tapes'..."
                className="flex-1 bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-primary text-slate-800 dark:text-zinc-200"
              />
              <button
                type="submit"
                className="p-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark cursor-pointer transition-colors"
                aria-label="Send query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
