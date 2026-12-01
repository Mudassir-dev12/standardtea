export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  tagline: string;
  description: string;
  weight: string;
  price: number;
  oldPrice?: number;
  discountBadge?: string;
  rating: number;
  reviewsCount: number;
  gradient: string;
  accentColor: string;
  image: string;
  variants: string[];
  inStock: boolean;
}

export interface Collection {
  id: string;
  name: string;
  bgWord: string;
  description: string;
  icon: "leaf" | "sprout" | "sparkles" | "flower" | "sun" | "crown";
  image: string;
  productSlug: string;
  accent: string;
  bgColor?: string;
}

export interface CartItem {
  product: Product;
  variant: string;
  quantity: number;
}
