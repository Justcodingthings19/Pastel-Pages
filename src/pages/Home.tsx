import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store';
import { useToast } from '../components/Toast';
import { productsData, productCategories } from '../data/products';
import { Product } from '../types';
import { QuickView } from '../components/QuickView';
import { 
  ArrowRight, 
  ShoppingBag, 
  Heart, 
  Star, 
  Eye, 
  Sparkles, 
  Clock, 
  ChevronRight, 
  Gem,
  CheckCircle2,
  Bookmark
} from 'lucide-react';
import { motion } from 'motion/react';

// Pre-define outstanding slider images representing luxury cosy boutique feel
const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=1200",
    title: "A Cozy Library In Your Hands",
    subtitle: "Find your magical reading nook with handselected books and ambient lamps."
  },
  {
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=1200",
    title: "Dreamy Pastel Papergoods",
    subtitle: "Washi tapes, elegant linen journals, and smooth-flowing inks from Japan."
  },
  {
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1200",
    title: "Unleash Your Inner Artist",
    subtitle: "Professional solid watercolor cakes and versatile dual alcohol brush colors."
  }
];

// Complete visual aesthetic galleries data targeting 10 lifestyle areas with 8 images each
const galleriesData = [
  {
    id: "cozy-reading",
    title: "Cozy Reading Corners",
    desc: "Plush cushions, warm ambient lighting, and mug pairings",
    images: [
      { url: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600", caption: "Autumn fireside reading session", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600", caption: "Daybed nook near sunny window", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600", caption: "Pastel linen and wool comfort blankets", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600", caption: "Late night book stacks", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600", caption: "Fresh morning tea with pages", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1505682634904-d7c8d95cca50?auto=format&fit=crop&q=80&w=600", caption: "Classic window cubby nook", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600", caption: "Dried flowers flatlay journaling", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600", caption: "Warm string lighting on shelf", ratio: "h-68" }
    ]
  },
  {
    id: "library-aesthetics",
    title: "Library Aesthetics",
    desc: "Floor-to-ceiling wooden ladders and shelves reflecting scholarly peace",
    images: [
      { url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600", caption: "Classic dark cedar library shelves", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600", caption: "Academic stacked reference rows", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600", caption: "Vaulted ceilings of peace", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=600", caption: "Arched cathedral library room", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600", caption: "Handwritten ancient parchment bindings", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600", caption: "Whisper-quiet study desks", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600", caption: "Leather bound catalog drawers", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600", caption: "Warm vintage reading lamps", ratio: "h-68" }
    ]
  },
  {
    id: "book-cafes",
    title: "Book Cafes",
    desc: "Rustic bar stools, specialty beans, and open pages",
    images: [
      { url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600", caption: "Freshly brewed espresso next to a thriller", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600", caption: "Matcha cappuccino on writing desk", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=600", caption: "Quiet local cafe layout", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600", caption: "Exposed brick wall study desk", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&q=80&w=600", caption: "Stained wood reading room table", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600", caption: "Scholars meeting counter", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600", caption: "Hand-labeled coffee recipes list", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600", caption: "Croissant and study workbook planner", ratio: "h-56" }
    ]
  },
  {
    id: "study-desk",
    title: "Study Desk Setups",
    desc: "Pristine minimalist layouts highlighting absolute study focus",
    images: [
      { url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600", caption: "Bright daylight wood study desk", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600", caption: "Weekly timeline tracker layout", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=600", caption: "Timber desk under cozy foliage", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600", caption: "Calm beige desk drawers and accessories", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600", caption: "Brass pen organizers & notebooks", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=600", caption: "Nordic styled mechanical keyboard area", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=600", caption: "Matte pencil jars", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600", caption: "Late-night absolute silence station", ratio: "h-60" }
    ]
  },
  {
    id: "journaling-insp",
    title: "Journaling Inspiration",
    desc: "Aesthetic layouts of opened bullet journals, scrapbooks, and flatlays",
    images: [
      { url: "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=600", caption: "Bullet journal layouts and stickers", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=600", caption: "Dried botanical twigs journaling", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600", caption: "Watercolor swatch testing page", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600", caption: "Washi tape collections on paper", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600", caption: "Linen-embedded gold quote journal", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600", caption: "Calligraphy brush ink swatch palette", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600", caption: "Handwritten daily gratitude diary", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600", caption: "Stacked vintage handbound scrapbooks", ratio: "h-68" }
    ]
  },
  {
    id: "art-spaces",
    title: "Art Workspaces",
    desc: "Easels, watercolor palettes, dual-markers, and paper blends",
    images: [
      { url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600", caption: "Professional palette watercolor swatches", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=600", caption: "Rainbow markers and splash tubes", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&q=80&w=600", caption: "Artist visual sketching studio", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600", caption: "Creative oil drying shelves", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=600", caption: "Handmade paintbrushes jar", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1551029506-0807df4e2031?auto=format&fit=crop&q=80&w=600", caption: "Fine tips pigment graphic lining", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600", caption: "Studio easel overlooking clear windows", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600", caption: "Pencil portrait shading study", ratio: "h-64" }
    ]
  },
  {
    id: "kids-learning",
    title: "Kids Learning Rooms",
    desc: "Montessori stacking logs and colorful shape boards",
    images: [
      { url: "https://images.unsplash.com/photo-1515488042361-404e92539b20?auto=format&fit=crop&q=80&w=600", caption: "Sensory Montessori shapes set", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600", caption: "Natural wooden geometric block structures", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=600", caption: "Cozy reading corner for active children", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600", caption: "Aesthetic pastel kids library desk", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=72" },
      { url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600", caption: "Aesthetic cardboard learning trees", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600", caption: "Activity table with chalk drawing sets", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600", caption: "Soft pastel learning canvas boards", ratio: "h-64" }
    ]
  },
  {
    id: "gift-box",
    title: "Gift Box Photography",
    desc: "Premium wrapped Kraft hampers, holiday ribbons, and warm quotes",
    images: [
      { url: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600", caption: "Satin wrapped pastel boxes bundle", ratio: "h-72" },
      { url: "https://images.unsplash.com/photo-1513201099305-a972c67b0998?auto=format&fit=crop&q=80&w=600", caption: "Pine twigs book box unboxing", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=600", caption: "Aesthetic botanical sealing card", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600", caption: "Handwoven envelope with stamp details", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600", caption: "Linen gift twine and dried botanicals", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=1200", caption: "Cozy custom corporate book hampers", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600", caption: "Scholarly box layout containing pen trays", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600", caption: "Pastel pink satin packaging lines", ratio: "h-52" }
    ]
  },
  {
    id: "kawaii-flatlays",
    title: "Kawaii Flat Lays",
    desc: "Sailor theme pastel notebook spreads, anime stickers, and cute bear organizers",
    images: [
      { url: "https://images.unsplash.com/photo-1595121271032-1596a575a7c5?auto=format&fit=crop&q=80&w=600", caption: "Lavender animal clips & memo paper sets", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1627389955611-70c92a5d2e2f?auto=format&fit=crop&q=80&w=600", caption: "Fluffy white kitten paws pencil case flatlay", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600", caption: "Soft unicorn pastel notebook spreads", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=600", caption: "Kawaii pastel bunny room flatlay", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1627389955611-70c92a5d2e2f?auto=format&fit=crop&q=80&w=600", caption: "Sakura theme highlighter swatches", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1595121271032-1596a575a7c5?auto=format&fit=crop&q=80&w=600", caption: "Bear shaped pencil holder sets", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=600", caption: "Pastel colored Japanese washi paper lists", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600", caption: "Sweet strawberry themed sticky notes", ratio: "h-72" }
    ]
  },
  {
    id: "student-prod",
    title: "Student Productivity Setups",
    desc: "Pomodoro timers, laptop sleeves, wire binders, and index notes",
    images: [
      { url: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600", caption: "Structured pomodoro book scheduler sheet", ratio: "h-68" },
      { url: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600", caption: "Wire binder tracker and flow planners", ratio: "h-80" },
      { url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600", caption: "College campus linen bag layout", ratio: "h-52" },
      { url: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=600", caption: "Organized desktop wire boards", ratio: "h-64" },
      { url: "https://images.unsplash.com/photo-1531346878377-a5ec20888e57?auto=format&fit=crop&q=80&w=600", caption: "Focus workspace layouts on clean desk", ratio: "h-76" },
      { url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600", caption: "Macbook study with gold scale planners", ratio: "h-60" },
      { url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600", caption: "Calm evening writing desk station", ratio: "h-56" },
      { url: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600", caption: "Index folders organizing daily sheets", ratio: "h-72" }
    ]
  }
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const { showToast } = useToast();
  
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Gallery states
  const [activeGalleryId, setActiveGalleryId] = useState("cozy-reading");

  // Timer for countdown
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  useEffect(() => {
    // Autoplay hero slides
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    
    // Countdown timer ticks
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // Loop back
        }
      });
    }, 1000);

    return () => {
      clearInterval(slideInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`Added ${product.name} to card!`, 'cart');
  };

  const handleWishlistClick = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    const inWish = wishlist.some(item => item.id === product.id);
    if (inWish) {
      showToast(`Removed ${product.name} from your stars.`, 'info');
    } else {
      showToast(`Saved ${product.name} to wishlist!`, 'wishlist');
    }
  };

  const openQuickView = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProduct(product);
  };

  return (
    <div className="space-y-20 pb-20 overflow-x-hidden">
      
      {/* LUXURY SLIDING HERO */}
      <section className="relative h-[550px] sm:h-[650px] w-full bg-slate-100 dark:bg-zinc-950 overflow-hidden flex items-center justify-center">
        {heroSlides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${activeSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* Ambient image background */}
            <div className="absolute inset-0 bg-slate-950/45 z-10" />
            <img 
              src={slide.image} 
              alt="" 
              className="w-full h-full object-cover scale-105 animate-pulse-slow" 
            />
          </div>
        ))}

        {/* Content Box */}
        <div className="relative max-w-5xl mx-auto text-center px-4 z-20 space-y-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2"
          >
            <span className="h-[1px] w-12 bg-white/40" />
            <span className="text-[11px] font-display font-extrabold uppercase tracking-widest text-[#FFF] relative px-3 py-1 bg-white/10 rounded-full backdrop-blur-md border border-white/20">
              🌸 {heroSlides[activeSlide].title}
            </span>
            <span className="h-[1px] w-12 bg-white/40" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-tight max-w-4xl mx-auto"
          >
            Discover Books, Creativity & Everyday Inspiration
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-sans font-light italic"
          >
            "Where Stories Begin and Creativity Blooms."
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-4 pt-4 flex-wrap"
          >
            <button 
              onClick={() => navigate("/shop")}
              className="px-8 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-display font-semibold text-sm shadow-lg shadow-black/10 cursor-pointer hover:scale-105 transition-all flex items-center gap-2"
            >
              Shop Now <ArrowRight className="w-4 h-4 text-primary" />
            </button>
            <button 
              onClick={() => {
                document.getElementById('categories-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-display font-semibold text-sm border border-white/40 backdrop-blur-md cursor-pointer hover:scale-105 transition-all"
            >
              Explore Collections
            </button>
          </motion.div>
        </div>

        {/* Slide Indicators dot panel */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-3.5 h-1.5 rounded-full transition-all cursor-pointer ${activeSlide === idx ? 'bg-white w-6' : 'bg-white/40'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>


      {/* FEATURED CATEGORIES SECTION */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 dark:bg-zinc-900 text-primary-dark rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[10px] font-display font-extrabold uppercase tracking-widest">Our Library Fields</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-800 dark:text-zinc-100 tracking-tight">
            Explore Handselected Collections
          </h2>
          <p className="max-w-xl mx-auto text-sm text-slate-500 dark:text-zinc-400">
            Take a wander through our quiet shelves. From magical mangas to bullet grids and learning toys.
          </p>
        </div>

        {/* 8 Category Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {productCategories.map((cat, idx) => (
            <Link 
              key={idx}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative h-48 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-editorial-border dark:border-zinc-800"
              id={`cat-card-${idx}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10 group-hover:via-slate-950/30 transition-all" />
              <img 
                src={cat.image} 
                alt="" 
                className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" 
              />
              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col items-start text-white">
                <span className="text-2xl mb-1 filter drop-shadow">
                  {cat.name === "Books" ? "📚" :
                   cat.name === "Stationery" ? "✏️" :
                   cat.name === "Art Supplies" ? "🎨" :
                   cat.name === "Kawaii Collection" ? "🎀" :
                   cat.name === "Reading Accessories" ? "📖" :
                   cat.name === "Student Essentials" ? "🎓" :
                   cat.name === "Gifts & Subscription Boxes" ? "🎁" : "🧸"}
                </span>
                <h3 className="font-display font-bold text-sm tracking-tight group-hover:text-secondary transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[10px] font-sans font-light opacity-80 flex items-center gap-0.5 mt-0.5">
                  Browse products <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-50 dark:bg-zinc-900 text-secondary rounded-full">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse" />
              <span className="text-[10px] font-display font-extrabold uppercase tracking-widest">Cozy Favourites</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-800 dark:text-zinc-100 tracking-tight mt-2">
              Our Beloved Best Sellers
            </h2>
          </div>
          <Link 
            to="/shop" 
            className="flex items-center gap-1.5 text-xs font-display font-extrabold text-[#A78BFA] hover:gap-2 transition-all cursor-pointer bg-white dark:bg-zinc-900 border border-editorial-border dark:border-zinc-800 px-5.5 py-2.5 rounded-2xl shadow-sm"
          >
            View Entire Shop <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsData.slice(0, 4).map((p) => {
            const inWish = wishlist.some(item => item.id === p.id);
            return (
              <div 
                key={p.id}
                onClick={() => navigate(`/product/${p.id}`)}
                className="group bg-white dark:bg-zinc-900 rounded-3xl border border-editorial-border dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Cover */}
                <div className="aspect-square w-full bg-slate-50 dark:bg-zinc-950 relative overflow-hidden">
                  <img 
                    src={p.images[0]} 
                    alt={p.name} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                  />
                  
                  {/* Badge */}
                  {p.isBestSeller && (
                    <span className="absolute top-3.5 left-3.5 bg-white/90 dark:bg-zinc-900/90 text-primary-dark hover:text-white text-[9px] font-display font-extrabold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1 uppercase tracking-wider backdrop-blur-sm">
                      ✨ Best Seller
                    </span>
                  )}

                  {/* Actions Overlays */}
                  <div className="absolute top-3.5 right-3.5 flex flex-col gap-2 z-10 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={(e) => handleWishlistClick(p, e)}
                      className={`p-2 rounded-xl border cursor-pointer transition-all bg-white dark:bg-zinc-800 border-editorial-border dark:border-zinc-700 shadow-sm ${inWish ? 'text-red-400' : 'text-slate-400 hover:text-red-400'}`}
                    >
                      <Heart className={`w-4 h-4 ${inWish ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => openQuickView(p, e)}
                      className="p-2 rounded-xl border cursor-pointer transition-all bg-white dark:bg-zinc-800 border-editorial-border dark:border-zinc-700 shadow-sm text-slate-400 hover:text-primary"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Details Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-display font-bold uppercase tracking-wider">
                      {p.subcategory}
                    </span>
                    <h3 className="font-display font-bold text-slate-800 dark:text-zinc-100 text-sm mt-1 mb-1.5 leading-snug group-hover:text-primary transition-colors line-clamp-1">
                      {p.name}
                    </h3>

                    {/* Stock tracker bar */}
                    <div className="flex items-center gap-1.5 mt-2 mb-3.5">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star 
                            key={idx} 
                            className={`w-3.5 h-3.5 ${idx < Math.floor(p.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-zinc-800'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 font-sans font-medium">({p.reviewCount} reviews)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-editorial-border/60 dark:border-zinc-800/80 pt-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-extrabold text-slate-800 dark:text-zinc-100 text-base">₹{p.price}</span>
                      {p.originalPrice && (
                        <span className="text-xs line-through text-slate-400 dark:text-zinc-500">₹{p.originalPrice}</span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(p, e)}
                      disabled={p.stock <= 0}
                      className="p-2.5 rounded-xl bg-editorial-bg dark:bg-zinc-800 border border-editorial-border dark:border-zinc-700 hover:bg-primary hover:text-white transition-all cursor-pointer shadow-sm text-slate-700 dark:text-zinc-300 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>


      {/* LIMITED TIME OFFERS */}
      <section className="bg-gradient-to-tr from-purple-100/50 via-pink-50/30 to-blue-100/50 dark:from-zinc-950 dark:to-zinc-900 border-y border-slate-100/75 dark:border-zinc-900 py-16 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Promo Info Left */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-yellow-100/70 border border-yellow-200 text-yellow-800 rounded-full font-mono text-[10px] uppercase font-bold tracking-wider animate-bounce">
                <Clock className="w-3.5 h-3.5" /> Tick Tock! Mega Deal Ends Soon
              </div>
              
              <h2 className="font-display font-black text-3xl sm:text-5xl text-slate-800 dark:text-zinc-100 tracking-tight leading-none">
                Exam Essentials & Study Box Sale!
              </h2>
              
              <p className="text-sm text-slate-500 dark:text-zinc-400 font-sans leading-relaxed">
                Empower your brain space with beautiful tracking tools. Grab handselected, heavy linen bullet journals, fine pen kits, and flash card boxes. Spends above ₹1200 gets a gratis magnetic botanical bookmarks set automatically!
              </p>

              {/* Real Countdown ticker */}
              <div className="flex gap-3">
                <div className="bg-white dark:bg-zinc-900 border border-editorial-border dark:border-zinc-800 rounded-2xl px-4 py-3 text-center w-20 shadow-sm ring-1 ring-black/5">
                  <span className="block font-display font-black text-xl text-primary-dark">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[10px] text-slate-400 font-display uppercase tracking-widest">Hrs</span>
                </div>
                <div className="bg-white dark:bg-zinc-950 border border-editorial-border dark:border-zinc-800 rounded-2xl px-4 py-3 text-center w-20 shadow-sm ring-1 ring-black/5">
                  <span className="block font-display font-black text-xl text-primary-dark">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[10px] text-slate-400 font-display uppercase tracking-widest">Min</span>
                </div>
                <div className="bg-white dark:bg-zinc-950 border border-editorial-border dark:border-zinc-800 rounded-2xl px-4 py-3 text-center w-20 shadow-sm ring-1 ring-black/5 flex-grow-0">
                  <span className="block font-display font-black text-xl text-primary-dark text-secondary">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[10px] text-slate-400 font-display uppercase tracking-widest">Sec</span>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => navigate("/shop?category=Student%20Essentials")}
                  className="px-6 py-3.5 rounded-2xl bg-primary hover:bg-primary-dark text-white font-display font-semibold text-sm shadow-md cursor-pointer transition-all hover:scale-105"
                >
                  Shop Study Essentials Now
                </button>
              </div>
            </div>

            {/* Promo card lists Right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Promo box 1 */}
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-md border border-editorial-border dark:border-zinc-800/60 relative overflow-hidden space-y-4 hover:shadow-lg transition-all group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-secondary/10 to-secondary/30 rounded-bl-full z-0 pointer-events-none" />
                <span className="inline-block p-3 rounded-2xl bg-pink-50 text-secondary">
                  ✏️
                </span>
                <div>
                  <span className="text-[10px] text-secondary font-display font-extrabold tracking-wider uppercase bg-pink-50 dark:bg-zinc-800 px-2.5 py-1 rounded">Promotion</span>
                  <h3 className="font-display font-bold text-slate-800 dark:text-zinc-100 text-base mt-2">Buy 2 Get 1 Free Stationery!</h3>
                  <p className="text-xs text-slate-400 dark:text-zinc-400 mt-1">Include any writing accessories, pencil cases or washi rolls.</p>
                </div>
                <Link to="/shop?category=Stationery" className="text-xs font-display font-extrabold text-primary-dark flex items-center gap-1 pt-1.5 group-hover:gap-2 transition-all">
                  Claim This Deal <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Promo box 2 */}
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-md border border-editorial-border dark:border-zinc-800/60 relative overflow-hidden space-y-4 hover:shadow-lg transition-all group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-primary/10 to-primary/30 rounded-bl-full z-0 pointer-events-none" />
                <span className="inline-block p-3 rounded-2xl bg-purple-50 text-primary-dark">
                  🎁
                </span>
                <div>
                  <span className="text-[10px] text-primary font-display font-extrabold tracking-wider uppercase bg-purple-50 dark:bg-zinc-800 px-2.5 py-1 rounded">Curations</span>
                  <h3 className="font-display font-bold text-slate-800 dark:text-zinc-100 text-base mt-2">Mystery Book Boxes</h3>
                  <p className="text-xs text-slate-400 dark:text-zinc-400 mt-1">Get custom loose tea sets and ceramic handmades. Save 20% today.</p>
                </div>
                <Link to="/shop?category=Gifts%20%26%20Subscription%20Boxes" className="text-xs font-display font-extrabold text-primary-dark flex items-center gap-1 pt-1.5 group-hover:gap-2 transition-all">
                  Browse Boxes <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* TRENDING NOW & INSTAGRAM INSPIRED FLAT LAYS MASONRY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-16">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#A78BFA]/10 text-[#A78BFA] rounded-full">
            <span className="w-1.5 h-1.5 bg-[#A78BFA] rounded-full animate-pulse" />
            <span className="text-[10px] font-display font-extrabold uppercase tracking-widest font-sans">Pinterest Aesthetic Rooms</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-800 dark:text-zinc-100 tracking-tight font-sans">
            Trending Space Chronicles
          </h2>
          <p className="max-w-xl mx-auto text-sm text-slate-500 dark:text-zinc-400 font-light italic">
            "Get lost in our Cozy spaces, library nooks, and student desk sets."
          </p>
        </div>

        {/* Gallery Selector Tab list for 10 distinct configurations */}
        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto border-b border-editorial-border dark:border-zinc-800 pb-6">
          {[
            { id: "cozy-reading", name: "Cozy Reading Corners", emoji: "☕" },
            { id: "library-aesthetics", name: "Library Aesthetics", emoji: "📚" },
            { id: "book-cafes", name: "Book Cafes", emoji: "🥐" },
            { id: "study-desk", name: "Study Desk Setups", emoji: "💻" },
            { id: "journaling-insp", name: "Journaling Inspiration", emoji: "📓" },
            { id: "art-spaces", name: "Art Workspaces", emoji: "🎨" },
            { id: "kids-learning", name: "Kids Learning Rooms", emoji: "🧸" },
            { id: "gift-box", name: "Gift Box Photography", emoji: "🎁" },
            { id: "kawaii-flatlays", name: "Kawaii Flat Lays", emoji: "🎀" },
            { id: "student-prod", name: "Student Productivity", emoji: "🎓" }
          ].map((tab) => {
            const isActive = activeGalleryId === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveGalleryId(tab.id)}
                className={`flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider px-4 py-2.5 rounded-2xl border transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-[#A78BFA] border-[#A78BFA] text-white shadow-md shadow-purple-500/10' 
                    : 'bg-[#F5F1E9]/50 border-editorial-border text-slate-600 hover:bg-[#F5F1E9]'
                }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active gallery header description */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-widest font-sans font-bold text-slate-400">
            Currently Browsing: <span className="text-[#A78BFA]">{galleriesData.find(g => g.id === activeGalleryId)?.title}</span>
          </p>
          <p className="text-xs text-slate-500 mt-1 dark:text-zinc-400">
            {galleriesData.find(g => g.id === activeGalleryId)?.desc}
          </p>
        </div>

        {/* Pinterest style true Masonry Layout columns */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleriesData.find(g => g.id === activeGalleryId)?.images.map((img, idx) => (
            <div 
              key={idx}
              className="break-inside-avoid rounded-3xl overflow-hidden shadow-sm relative group bg-[#F5F1E9] border border-editorial-border hover:shadow-lg transition-all duration-300"
            >
              <img 
                src={img.url} 
                alt={img.caption} 
                className="w-full object-cover rounded-3xl hover:scale-[1.03] duration-500 transition-transform" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div className="text-white space-y-1">
                  <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#A78BFA] block font-sans">
                    ✨ Curation Accent
                  </span>
                  <p className="text-xs font-sans italic leading-relaxed text-slate-100">
                    "{img.caption}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK VIEW TRIGGER PANEL */}
      <QuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} />

    </div>
  );
};
