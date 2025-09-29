export interface Product {
  id: string;
  brand: string;
  name: string;
  description: string;
  price: number;
  salePrice: number | null;
  currency: string;
  rating: number;
  reviewCount: number;
  images: string[];
  variants: Variant[];
  category: string;
  subcategory: string;
  inStock: boolean;
  stockCount: number;
  badges: string[];
  benefits: string[];
  concerns: string[];
}

export interface Variant {
  id: string;
  name: string;
  type: string;
  swatch?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  price: number;
  addedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  points: number;
  tier: 'Insider' | 'VIB' | 'Rouge';
}