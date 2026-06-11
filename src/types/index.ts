export interface Product {
  id: string;
  name: string;
  tagline?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  category: string;
  subcategory: string;
  description: string;
  details: string[];
  features?: string[];
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  isLimitedEdition?: boolean;
  brand?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  image?: string;
}

export interface Order {
  id: string;
  date: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'Ordered' | 'Packed' | 'Shipped' | 'Out For Delivery' | 'Delivered';
  trackingNumber: string;
  shippingAddress: string;
  paymentMethod: string;
  couponCode?: string;
}

export interface Coupon {
  code: string;
  discount: number; // 0.15 = 15%
  type: 'percentage' | 'fixed';
  minAmount?: number;
  description: string;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  token?: string;
}
