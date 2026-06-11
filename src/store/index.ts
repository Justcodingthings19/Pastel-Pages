import { create } from 'zustand';
import { Product, CartItem, Order, Coupon, Address, User } from '../types';
import { productsData } from '../data/products';

interface StoreState {
  cart: CartItem[];
  wishlist: Product[];
  user: User | null;
  orders: Order[];
  addresses: Address[];
  coupons: Coupon[];
  activeCoupon: Coupon | null;
  recentlyViewed: Product[];
  darkMode: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  loginUser: (user: User) => void;
  logoutUser: () => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  addRecentlyViewed: (product: Product) => void;
  toggleDarkMode: () => void;
  addAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

const initialCoupons: Coupon[] = [
  { code: "PASTEL15", discount: 0.15, type: 'percentage', description: "15% off on your magical order" },
  { code: "STORIESBEGIN", discount: 150, type: 'fixed', minAmount: 800, description: "₹150 off on spends above ₹800" },
  { code: "KAWAII20", discount: 0.20, type: 'percentage', description: "Get the sweet 20% off on cute items" }
];

const initialAddresses: Address[] = [
  {
    id: "addr-1",
    name: "Lekhya Pampana",
    street: "Flat 402, Lavender Meadows, Sector 3A",
    city: "Hyderabad",
    state: "Telangana",
    zipCode: "500081",
    phone: "9876543210",
    isDefault: true
  }
];

const initialOrders: Order[] = [
  {
    id: "PP-2026-6401",
    date: "2026-06-05",
    items: [
      {
        productId: "prod-st-2",
        name: "Cozy Linen Bullet Journal (160 GSM)",
        price: 799,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600"
      },
      {
        productId: "prod-st-1",
        name: "Pastel Velvet Gel Pen Set (12 colors)",
        price: 399,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600"
      }
    ],
    subtotal: 1198,
    tax: 60,
    shipping: 40,
    total: 1298,
    status: 'Delivered',
    trackingNumber: "TRK987654321",
    shippingAddress: "Flat 402, Lavender Meadows, Sector 3A, Hyderabad, Telangana - 500081",
    paymentMethod: "UPI (Razorpay)"
  },
  {
    id: "PP-2026-9214",
    date: "2026-06-10",
    items: [
      {
        productId: "prod-bk-3",
        name: "The Garden of Words (Manga)",
        price: 499,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=600"
      }
    ],
    subtotal: 499,
    tax: 25,
    shipping: 40,
    total: 564,
    status: 'Shipped',
    trackingNumber: "TRK123456789",
    shippingAddress: "Flat 402, Lavender Meadows, Sector 3A, Hyderabad, Telangana - 500081",
    paymentMethod: "Credit Card (Razorpay)"
  }
];

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [productsData[0], productsData[4]], // Preload 2 items in wishlist for visual fullness
  user: {
    uid: "user-1",
    email: "pampanalekhya19@gmail.com",
    displayName: "Lekhya Pampana",
    photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  },
  orders: initialOrders,
  addresses: initialAddresses,
  coupons: initialCoupons,
  activeCoupon: null,
  recentlyViewed: [productsData[2], productsData[3]],
  darkMode: false,
  searchQuery: "",

  setSearchQuery: (query: string) => set({ searchQuery: query }),

  addToCart: (product: Product, quantity: number = 1) => {
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { product, quantity }] };
    });
  },

  removeFromCart: (productId: string) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    }));
  },

  updateCartQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => set({ cart: [], activeCoupon: null }),

  toggleWishlist: (product: Product) => {
    set((state) => {
      const exists = state.wishlist.some((item) => item.id === product.id);
      if (exists) {
        return { wishlist: state.wishlist.filter((item) => item.id !== product.id) };
      }
      return { wishlist: [...state.wishlist, product] };
    });
  },

  loginUser: (user: User) => set({ user }),
  logoutUser: () => set({ user: null, orders: [], wishlist: [], cart: [] }),

  addOrder: (order: Order) => {
    set((state) => ({
      orders: [order, ...state.orders],
    }));
  },

  updateOrderStatus: (orderId: string, status: Order['status']) => {
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  },

  applyCoupon: (code: string) => {
    const coupon = get().coupons.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (!coupon) {
      return { success: false, message: "Invalid coupon code." };
    }
    // calculate if min amount met
    const cartAmount = get().cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    if (coupon.minAmount && cartAmount < coupon.minAmount) {
      return { success: false, message: `Minimum amount of ₹${coupon.minAmount} required.` };
    }
    set({ activeCoupon: coupon });
    return { success: true, message: `Coupon applied: ${coupon.description}` };
  },

  removeCoupon: () => set({ activeCoupon: null }),

  addRecentlyViewed: (product: Product) => {
    set((state) => {
      const filtered = state.recentlyViewed.filter((p) => p.id !== product.id);
      return { recentlyViewed: [product, ...filtered].slice(0, 5) };
    });
  },

  toggleDarkMode: () => {
    set((state) => {
      const next = !state.darkMode;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { darkMode: next };
    });
  },

  addAddress: (address: Address) => {
    set((state) => {
      const updated = address.isDefault
        ? state.addresses.map((a) => ({ ...a, isDefault: false }))
        : state.addresses;
      return { addresses: [...updated, address] };
    });
  },

  removeAddress: (id: string) => set((state) => ({
    addresses: state.addresses.filter((a) => a.id !== id)
  })),

  setDefaultAddress: (id: string) => set((state) => ({
    addresses: state.addresses.map((a) => ({
      ...a,
      isDefault: a.id === id
    }))
  }))
}));
